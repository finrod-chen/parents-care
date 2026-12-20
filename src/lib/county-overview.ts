/**
 * 縣市總覽頁（/county/{slug}/）專屬的內容：把三個主題的已查證資料重新組合成「一張表」、
 * 跨縣市比較句與總覽頁自己的 FAQ，避免總覽頁只是三個主題縣市頁的摘要重複。
 * 這裡只重組既有資料（guide.contacts、guide.documents、items.deadline_date、compare），不新增任何數字。
 */
import { all, type Entry } from './data';
import { countyName, type CountySlug } from './counties';
import type { Faq } from './schema';

type Verified = Extract<Entry, { status: 'verified' }>;

export type OverviewRow = {
  topic: Verified['topic'];
  /** 承辦窗口（單位＋電話），最多 2 個；沒有在地導覽窗口時為空陣列 */
  contacts: { unit: string; phone: string | null }[];
  /** 該主題最晚的領取／申請期限（ISO）；官方沒寫明確日期則為 null */
  deadline: string | null;
  /** 應備文件的第一項與總項數；沒有則為 null */
  documents: { first: string; count: number } | null;
};

export function overviewRow(e: Verified): OverviewRow {
  const contacts = (e.guide?.contacts ?? []).slice(0, 2).map((c) => ({ unit: c.unit, phone: c.phone }));
  const dates = e.items.map((i) => i.deadline_date).filter((d): d is string => !!d).sort();
  const docs = e.guide?.documents ?? [];
  return {
    topic: e.topic,
    contacts,
    deadline: dates.length ? dates[dates.length - 1]! : null,
    documents: docs.length ? { first: docs[0]!, count: docs.length } : null,
  };
}

const twd = (n: number) => `${n.toLocaleString('en-US')} 元`;

/** 依金額由高到低排名（同額並列）；回傳名次、並列數與比較母數 */
function rankOf(values: { county: string; v: number }[], county: string) {
  const mine = values.find((x) => x.county === county);
  if (!mine) return null;
  const rank = values.filter((x) => x.v > mine.v).length + 1;
  const tied = values.filter((x) => x.v === mine.v).length;
  const top = [...values].sort((a, b) => b.v - a.v)[0]!;
  return { rank, tied, total: values.length, value: mine.v, top };
}

/**
 * 假牙補助跨縣市比較句（只用 compare 欄位的官方數字；null 不比較，'none' 表示確認沒有該類方案）。
 * 其他主題沒有可比較的結構化數字，不產生比較句。
 */
export function dentureComparison(county: CountySlug): string[] {
  const entries = all().filter((e): e is Verified => e.topic === 'denture-subsidy' && e.status === 'verified');
  const mine = entries.find((e) => e.county === county);
  if (!mine?.compare) return [];
  const name = countyName(county);
  const out: string[] = [];
  const kinds = [
    { key: 'general_full_twd', label: '一般長者' },
    { key: 'welfare_full_twd', label: '低收／中低收等福利身分長者' },
  ] as const;
  for (const { key, label } of kinds) {
    const v = mine.compare[key];
    if (v === null) continue;
    if (v === 'none') {
      out.push(`${name}目前沒有${label}的全口假牙補助方案。`);
      continue;
    }
    const values = entries.flatMap((e) => {
      const x = e.compare?.[key];
      return typeof x === 'number' ? [{ county: e.county, v: x }] : [];
    });
    const r = rankOf(values, county);
    if (!r) continue;
    const place = r.rank === 1 ? '最高' : `第 ${r.rank} 高`;
    const pos = r.tied > 1 ? `與另外 ${r.tied - 1} 個縣市並列${place}` : r.rank === 1 ? '是最高的' : `排${place}`;
    const top = r.rank === 1 ? '' : `（最高是${countyName(r.top.county)} ${twd(r.top.v)}）`;
    out.push(`${name}${label}上下顎全口假牙最高補助 ${twd(r.value)}，在有公布金額的 ${r.total} 個縣市中${pos}${top}。`);
  }
  return out;
}

const topicShort: Record<Verified['topic'], string> = {
  'chongyang-bonus': '重陽敬老金',
  'denture-subsidy': '老人假牙補助',
  'senior-card': '敬老卡',
};

/** 總覽頁自己的 FAQ：由上面的表格資料組成，不重複主題頁的問答 */
export function overviewFaq(county: CountySlug, entries: Verified[]): Faq[] {
  const name = countyName(county);
  const rows = entries.map(overviewRow);
  const faq: Faq[] = [];

  const withContacts = rows.filter((r) => r.contacts.length);
  if (withContacts.length) {
    const parts = withContacts.map((r) => `${topicShort[r.topic]}找${r.contacts.map((c) => c.unit + (c.phone ? `，電話 ${c.phone}` : '')).join('，或')}`);
    const missing = rows.filter((r) => !r.contacts.length).map((r) => topicShort[r.topic]);
    faq.push({
      q: `${name}的長輩申請這幾項福利，要找哪些單位？`,
      a: `${parts.join('；')}。${missing.length ? `${missing.join('、')}的承辦窗口請看該項目的完整說明頁。` : ''}`,
    });
  }

  const dated = rows.filter((r) => r.deadline);
  const undated = rows.filter((r) => !r.deadline).map((r) => topicShort[r.topic]);
  if (dated.length) {
    faq.push({
      q: `${name}哪幾項福利有申請或領取期限？`,
      a: `${dated.map((r) => `${topicShort[r.topic]}最晚到 ${r.deadline}`).join('；')}。${undated.length ? `${undated.join('、')}的官方公告沒有寫明確截止日，依公告為準。` : ''}`,
    });
  }

  const cmp = dentureComparison(county);
  if (cmp.length) {
    faq.push({ q: `${name}的假牙補助跟其他縣市比起來多嗎？`, a: cmp.join('') });
  }
  return faq;
}
