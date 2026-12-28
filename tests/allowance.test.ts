import { describe, expect, it } from 'vitest';
import { checkAllowance, type CheckInput } from '../src/lib/allowance';
import { loadNational } from '../src/lib/national';
import { COUNTIES } from '../src/lib/counties';

const { allowance: d } = loadNational();
const base: CheckInput = {
  county: 'new-taipei', age: 70, residesAtRegistered: true, overseasOk: true, notInCare: true, notInPrison: true,
  listedLowIncome: false, household: 1, totalIncome: 20000, deposits: 100000, realEstate: 'ok',
};

describe('資料', () => {
  it('22 縣市都有最低生活費', () => {
    for (const c of COUNTIES) expect(() => checkAllowance(d, { ...base, county: c.slug })).not.toThrow();
  });
  it('各區 116 年最低生活費（衛福部一覽表）', () => {
    const m = Object.fromEntries(d.min_living_cost.map((x) => [x.area, x.twd]));
    expect(m).toMatchObject({ 臺北市: 21399, 新北市: 18500, 桃園市: 18045, 臺中市: 17252, 臺南市: 16298, 高雄市: 17890, 臺灣省: 16298, 福建省: 15510 });
  });
  it('金額自 2026-07-01 起為 10,286／5,142；加發生活補助是扣除，頁面文字不再出現舊金額', () => {
    expect(d.amounts).toMatchObject({ tier1_twd: 10286, tier2_twd: 5142, effective_from: '2026-07-01' });
    expect(d.amounts.bonus_note).toContain('扣除');
    expect(JSON.stringify([d.faq, d.public_notes])).not.toMatch(/8,329|4,164|8,829|4,664/);
  });
  it('消費支出 26,640（113 年）', () => expect(d.income.consumption_per_capita_monthly_twd).toBe(26640));
});

describe('checkAllowance', () => {
  it('新北單身、每月 20,000 元：低於 1.5 倍最低生活費 → 第一級 10,286', () => {
    const r = checkAllowance(d, base);
    expect(r.verdict).toBe('likely');
    expect(r.tier).toBe(1);
    expect(r.amount).toBe(10286);
  });
  it('新北單身、每月 35,000 元：介於 1.5 倍與上限之間 → 第二級 5,142', () => {
    const r = checkAllowance(d, { ...base, totalIncome: 35000 });
    expect(r.tier).toBe(2);
    expect(r.amount).toBe(5142);
  });
  it('新北上限是消費支出 1.5 倍 39,960（低於 2.5 倍 46,250）', () => {
    const r = checkAllowance(d, base);
    expect(r.effectiveCap).toBe(39960);
    expect(checkAllowance(d, { ...base, totalIncome: 39960 }).verdict).toBe('likely');
    expect(checkAllowance(d, { ...base, totalIncome: 39961 }).verdict).toBe('unlikely');
  });
  it('福建省上限是 2.5 倍最低生活費 38,775（低於 39,960）', () => {
    const r = checkAllowance(d, { ...base, county: 'kinmen' });
    expect(r.effectiveCap).toBe(38775);
  });
  it('多人家庭按人頭平均', () => {
    expect(checkAllowance(d, { ...base, household: 2, totalIncome: 79920 }).verdict).toBe('likely');
    expect(checkAllowance(d, { ...base, household: 2, totalIncome: 79921 }).verdict).toBe('unlikely');
  });
  it('存款上限：單身 250 萬，每增 1 人加 25 萬', () => {
    expect(checkAllowance(d, { ...base, deposits: 2500000 }).verdict).toBe('likely');
    expect(checkAllowance(d, { ...base, deposits: 2500001 }).verdict).toBe('unlikely');
    expect(checkAllowance(d, { ...base, household: 3, totalIncome: 30000, deposits: 3000000 }).depositsLimit).toBe(3000000);
  });
  it('未滿 65 歲不符', () => expect(checkAllowance(d, { ...base, age: 64 }).verdict).toBe('unlikely'));
  it('列冊低收／中低收入戶免審查收入與財產', () => {
    const r = checkAllowance(d, { ...base, listedLowIncome: true, totalIncome: 999999, deposits: 99999999, realEstate: 'over' });
    expect(r.verdict).toBe('likely');
    expect(r.amount).toBe(10286);
  });
  it('缺資料不下結論；不動產未確認不阻擋但會標示', () => {
    expect(checkAllowance(d, { ...base, totalIncome: null }).verdict).toBe('incomplete');
    const r = checkAllowance(d, { ...base, realEstate: 'unknown' });
    expect(r.verdict).toBe('likely');
    expect(r.items.find((x) => x.id === 'realestate')?.status).toBe('unknown');
  });
});

describe('臺北市 116 年第一級分界尚未公告', () => {
  it('收入符合時不判斷級別與金額，只標示待公告', () => {
    const r = checkAllowance(d, { ...base, county: 'taipei' });
    expect(r.verdict).toBe('likely');
    expect(r.tierPending).toBe(true);
    expect(r.tier).toBeNull();
    expect(r.amount).toBeNull();
  });
  it('列冊低收／中低收入戶仍直接適用第一級', () => {
    const r = checkAllowance(d, { ...base, county: 'taipei', listedLowIncome: true });
    expect(r.amount).toBe(10286);
    expect(r.tierPending).toBe(false);
  });
  it('超過收入上限仍是不符合，不標示待公告', () => {
    const r = checkAllowance(d, { ...base, county: 'taipei', totalIncome: 39961 });
    expect(r.verdict).toBe('unlikely');
    expect(r.tierPending).toBe(false);
  });
  it('其他縣市仍用法定公式（未達 1.5 倍）', () => {
    const cut = 18500 * 1.5;
    expect(checkAllowance(d, { ...base, county: 'new-taipei', totalIncome: cut - 1 }).tier).toBe(1);
    expect(checkAllowance(d, { ...base, county: 'new-taipei', totalIncome: cut }).tier).toBe(2);
  });
  it('消費支出已有一手來源', () => expect(d.income.consumption_source_status).toBe('primary'));
});
