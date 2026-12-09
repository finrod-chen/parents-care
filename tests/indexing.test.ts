import { describe, expect, it } from 'vitest';
import { all, hasLocalContent, noindexUrls } from '../src/lib/data';
import { SITE_URL } from '../src/lib/site';

describe('薄內容頁面的索引規則', () => {
  const excluded = noindexUrls();
  it('沒有在地導覽（guide）的縣市頁一律在 noindex 清單（也就是不進 sitemap）', () => {
    for (const e of all().filter((x) => !hasLocalContent(x))) {
      expect(excluded.has(`${SITE_URL}/${e.topic}/${e.county}/`), `${e.topic}/${e.county}`).toBe(true);
    }
  });
  it('有在地導覽的縣市頁不會被排除', () => {
    for (const e of all().filter(hasLocalContent)) {
      expect(excluded.has(`${SITE_URL}/${e.topic}/${e.county}/`), `${e.topic}/${e.county}`).toBe(false);
    }
  });
  it('曝光最高、已補在地導覽的 7 頁都可索引（不在 noindex 清單）', () => {
    for (const p of ['senior-card/yunlin', 'senior-card/taoyuan', 'senior-card/tainan', 'senior-card/miaoli', 'chongyang-bonus/miaoli', 'chongyang-bonus/tainan', 'chongyang-bonus/penghu'])
      expect(excluded.has(`${SITE_URL}/${p}/`), p).toBe(false);
  });
  it('重陽禮金、敬老卡及假牙補助各有 22 個可索引的縣市導覽', () => {
    for (const topic of ['chongyang-bonus', 'senior-card', 'denture-subsidy']) {
      const entries = all().filter((e) => e.topic === topic && hasLocalContent(e));
      expect(entries, topic).toHaveLength(22);
      for (const { county } of entries) {
        expect(excluded.has(`${SITE_URL}/${topic}/${county}/`)).toBe(false);
      }
    }
  });
  it('總覽頁與關於、資料來源頁不在 noindex 清單', () => {
    for (const p of ['/denture-subsidy/', '/chongyang-bonus/', '/senior-card/', '/about/', '/sources/', '/county/taipei/'])
      expect(excluded.has(`${SITE_URL}${p}`), p).toBe(false);
  });
});
