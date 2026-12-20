import { describe, expect, it } from 'vitest';
import { all } from '../src/lib/data';
import { COUNTY_SLUGS } from '../src/lib/counties';
import { dentureComparison, overviewFaq, overviewRow } from '../src/lib/county-overview';

const verified = (county: string) => all().flatMap((e) => (e.county === county && e.status === 'verified' ? [e] : []));

describe('縣市總覽頁的專屬內容', () => {
  it('每個縣市的一張表都有三個主題列', () => {
    for (const c of COUNTY_SLUGS) expect(verified(c).map(overviewRow), c).toHaveLength(3);
  });
  it('表格的期限只取資料裡的 deadline_date，不推算', () => {
    for (const c of COUNTY_SLUGS)
      for (const e of verified(c)) {
        const d = overviewRow(e).deadline;
        if (d) expect(e.items.some((i) => i.deadline_date === d), `${e.topic}/${c}`).toBe(true);
      }
  });
  it('假牙比較句只在 compare 有官方數字或確認沒有方案時出現', () => {
    expect(dentureComparison('taipei').join('')).toContain('是最高的');
    for (const c of COUNTY_SLUGS) {
      const e = verified(c).find((x) => x.topic === 'denture-subsidy');
      if (!e?.compare) expect(dentureComparison(c), c).toHaveLength(0);
    }
  });
  it('總覽頁 FAQ 不直接複製主題頁的問答', () => {
    for (const c of COUNTY_SLUGS) {
      const topicQs = new Set(verified(c).flatMap((e) => e.faq.map((f) => f.q)));
      for (const f of overviewFaq(c, verified(c))) expect(topicQs.has(f.q), `${c}：${f.q}`).toBe(false);
    }
  });
});
