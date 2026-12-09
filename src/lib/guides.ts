/**
 * 指南文章清單。slug 上線後不可更改。
 * published／modified 是人工查證日：改動文章內容時要一併更新 modified。
 */
import type { IllustId } from './illustrations';

export const GUIDE_CATEGORIES = {
  overview: '福利總覽',
  care: '長照與看護',
  support: '照顧者支持',
  card: '敬老卡',
  allowance: '生活津貼',
  denture: '假牙補助',
  chongyang: '重陽敬老金',
} as const;

export type Guide = { slug: string; category: keyof typeof GUIDE_CATEGORIES; title: string; description: string; published: string; modified: string; illust: IllustId };

export const GUIDES: Guide[] = [
  {
    slug: 'caregiver-after-a-hard-day',
    category: 'support',
    title: '忙完照顧的事，怎麼讓今天慢慢收尾？',
    description: '明天的事情還很多，今晚先記下一件明早要處理的事，替照顧日常留一個可以停下來的時刻。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'grandma-crossword',
  },
  {
    slug: 'caregiver-when-parents-refuse-help',
    category: 'support',
    title: '爸媽說「我自己來」，怎麼把關心說出口？',
    description: '從爸媽在意的事情聊起，保留他們能做的選擇，先談一項願意接受的協助。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'grandparents-smile',
  },
  {
    slug: 'caregiver-missing-the-way-things-were',
    category: 'support',
    title: '照顧爸媽時，突然好想念以前的日子',
    description: '當熟悉的習慣和相處方式變了，難過也有地方可以放。從一個仍能一起做的小習慣開始。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'couple-flower',
  },
  {
    slug: 'caregiver-guilt-after-losing-patience',
    category: 'support',
    title: '對爸媽沒耐心之後，怎麼照顧自己的愧疚？',
    description: '照顧久了難免有說話太急的時候。從一句簡短的道歉開始，梳理當時的需要，找出下次有人接手的辦法。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'worried-daughter',
  },
  {
    slug: 'caregiver-rest-without-guilt',
    category: 'support',
    title: '照顧爸媽好累，可以先休息一下嗎？',
    description: '從一段有人接手的空檔開始，替自己留一點可以放下照顧工作的時間。附開口求助的說法與喘息服務入口。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'grandma-crossword',
  },
  {
    slug: 'caregiver-family-sharing',
    category: 'support',
    title: '照顧爸媽都落在我身上，怎麼請家人分工？',
    description: '把「你們也來幫忙」改成家人接得住的任務，從回診、採買和輪班排起，附可以直接使用的開口範例。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'family-keirou',
  },
  {
    slug: 'hospital-discharge-long-term-care',
    category: 'care',
    title: '爸媽出院後怎麼接長照？出院前到返家後的準備',
    description: '出院前先向病房詢問出院準備服務，確認是否可轉介長照。整理返家照顧需求、1966 聯絡方式、評估前要準備的資訊與服務到位前的安排。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'worried-daughter',
  },
  {
    slug: 'long-term-care-respite',
    category: 'care',
    title: '長照喘息服務怎麼申請？資格、1966 專線與自付費用',
    description: '查長照喘息服務申請資格、1966 專線、各等級年度額度與部分負擔。附居家喘息 2 小時的一般戶及其他身分別自付範例。',
    published: '2026-12-09',
    modified: '2026-12-09',
    illust: 'family-keirou',
  },
  {
    slug: 'senior-card-replacement',
    category: 'card',
    title: '敬老卡遺失或壞了怎麼辦？通報、補卡與餘額',
    description: '敬老卡找不到或刷不過時，先確認通報與補卡窗口。用雲林、嘉義縣說明補換費用、舊卡和自行儲值金怎麼處理。',
    published: '2026-12-08',
    modified: '2026-12-08',
    illust: 'give-seat',
  },
  {
    slug: 'denture-subsidy-quote',
    category: 'denture',
    title: '老人假牙補助怎麼看估價單？單顎、雙顎與自付額',
    description: '用臺中和基隆的方案說明假牙補助上限怎麼看。對照單顎、雙顎和部分活動假牙，問清核定金額與自付差額。',
    published: '2026-12-08',
    modified: '2026-12-08',
    illust: 'denture',
  },
  {
    slug: 'elderly-allowance-overlap',
    category: 'allowance',
    title: '中低收入老人生活津貼可以和其他年金同領嗎？',
    description: '爸媽已領老農津貼、國民年金基本保證年金或身障生活補助費時，查哪些給付要擇一，以及換領前要確認哪些月份。',
    published: '2026-12-08',
    modified: '2026-12-08',
    illust: 'grandparents-smile',
  },
  {
    slug: 'senior-card-first-ride',
    category: 'card',
    title: '敬老卡第一次搭車怎麼用？點數、半價與轉乘',
    description: '陪爸媽第一次用敬老卡搭車，先確認指定路線、社福點數和儲值金。用雲林、桃園、澎湖、宜蘭的制度說明搭車前怎麼查。',
    published: '2026-12-08',
    modified: '2026-12-08',
    illust: 'give-seat',
  },
  {
    slug: 'senior-benefits-start-here',
    category: 'overview',
    title: '65 歲老人福利怎麼查？分清敬老金、生活津貼、敬老卡與假牙補助',
    description: '爸媽滿 65 歲後，怎麼查各縣市福利？分清一次性的重陽敬老金、按月給付的生活津貼，以及搭車與裝假牙的補助。',
    published: '2026-12-08',
    modified: '2026-12-08',
    illust: 'grandparents-smile',
  },
  {
    slug: 'long-term-care-application',
    category: 'care',
    title: '長照怎麼申請？1966 專線、資格與評估流程',
    description: '第一次申請長照可撥 1966 或聯絡照管中心。查長照申請資格、評估要準備什麼，以及等級核定後怎麼安排照顧服務。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'worried-daughter',
  },
  {
    slug: 'long-term-care-quota',
    category: 'care',
    title: '長照額度怎麼用：每月額度、自付比率與用不完會怎樣',
    description: '長照需要等級 2 到 8 級的每月額度、三種身分別的自付比率、超過額度的費用，以及額度的保留與歸零規則。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'grandkid-massage',
  },
  {
    slug: 'foreign-caregiver-and-long-term-care',
    category: 'care',
    title: '請外籍看護還能用長照嗎：額度 30% 與就業安定費說明',
    description: '聘僱外籍家庭看護後，長照額度只剩 30%、不能用在哪些服務，以及就業安定費多少、哪些身分免繳，並附費用比較的自填表。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'family-keirou',
  },
  {
    slug: 'elderly-allowance-self-check',
    category: 'allowance',
    title: '中低收入老人生活津貼：資格自我檢查五步驟',
    description: '年齡、居住、收入、存款、不動產與不可同領的津貼，逐項檢查爸媽符不符合，以及金額分兩級的算法。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'grandparents-smile',
  },
  {
    slug: 'chongyang-bonus-missed',
    category: 'chongyang',
    title: '重陽禮金沒領到怎麼辦：各縣市補領期限與逾期規定整理',
    description: '爸媽忘了申請或沒收到重陽敬老禮金？依各縣市已查證的公告，整理哪些縣市還能補領、補領到哪天，以及哪些縣市明載逾期視同放棄。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'couple-flower',
  },
  {
    slug: 'denture-subsidy-before-you-apply',
    category: 'denture',
    title: '老人假牙補助申請前要知道的事：先核准、5 年限制與名額',
    description: '各縣市老人假牙補助最常見的規定：要先核准才能做、同一部位有年限、經費用罄就停。從 22 縣市資料統計出共同模式與差別。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'denture',
  },
  {
    slug: 'senior-card-compare',
    category: 'card',
    title: '敬老卡怎麼比：每月點數、免費搭乘與半價的 22 縣市差別',
    description: '各縣市敬老卡有的是每月補助點數、有的是公車免費、有的是半價。整理每月點數的高低順序，以及點數制與非點數制的差別。',
    published: '2026-12-04',
    modified: '2026-12-04',
    illust: 'give-seat',
  },
];

export const CAREGIVER_GUIDES = GUIDES.filter((guide) => guide.category === 'support');

export const guideOf = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`找不到指南：${slug}`);
  return g;
};
