/**
 * 指南文章清單。slug 上線後不可更改。
 * published／modified 是人工查證日：改動文章內容時要一併更新 modified。
 */
export type Guide = { slug: string; title: string; description: string; published: string; modified: string };

export const GUIDES: Guide[] = [
  {
    slug: 'long-term-care-application',
    title: '爸媽需要長照：申請流程與等級核定怎麼走',
    description: '誰能申請長照 2.0、向哪裡申請、評估後怎麼核定等級與額度，以及核定之後的照顧計畫與複評。依《長期照顧服務申請及給付辦法》整理。',
    published: '2026-12-04',
    modified: '2026-12-04',
  },
  {
    slug: 'long-term-care-quota',
    title: '長照額度怎麼用：每月額度、自付比率與用不完會怎樣',
    description: '長照需要等級 2 到 8 級的每月額度、三種身分別的自付比率、超過額度的費用，以及額度的保留與歸零規則。',
    published: '2026-12-04',
    modified: '2026-12-04',
  },
  {
    slug: 'foreign-caregiver-and-long-term-care',
    title: '請外籍看護還能用長照嗎：額度 30% 與就業安定費說明',
    description: '聘僱外籍家庭看護後，長照額度只剩 30%、不能用在哪些服務，以及就業安定費多少、哪些身分免繳，並附費用比較的自填表。',
    published: '2026-12-04',
    modified: '2026-12-04',
  },
  {
    slug: 'elderly-allowance-self-check',
    title: '中低收入老人生活津貼：資格自我檢查五步驟',
    description: '年齡、居住、收入、存款、不動產與不可同領的津貼，逐項檢查爸媽符不符合，以及金額分兩級的算法。',
    published: '2026-12-04',
    modified: '2026-12-04',
  },
];

export const guideOf = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`找不到指南：${slug}`);
  return g;
};
