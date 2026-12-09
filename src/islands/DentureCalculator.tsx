import { useState } from 'preact/hooks';
import { wholeNumber } from '../lib/costs';
import { twd } from '../lib/ltc';

type Cap = number | 'none' | null;
interface CountyOption {
  slug: string;
  name: string;
  year: number;
  general: { full: Cap; single: Cap };
  welfare: { full: Cap; single: Cap };
}

export default function DentureCalculator({ counties }: { counties: CountyOption[] }) {
  const [slug, setSlug] = useState('');
  const [plan, setPlan] = useState<'general' | 'welfare'>('general');
  const [jaw, setJaw] = useState<'full' | 'single'>('full');
  const [quote, setQuote] = useState('');
  const [approved, setApproved] = useState('');
  const county = counties.find((option) => option.slug === slug);
  const cap = county?.[plan][jaw] ?? null;
  const price = wholeNumber(quote);
  const approvedAmount = wholeNumber(approved);
  const subsidy = approved.trim() ? approvedAmount : typeof cap === 'number' ? cap : null;
  const difference = price !== null && subsidy !== null ? Math.max(0, price - subsidy) : null;

  return (
    <div class="mt-4">
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label class="flex min-w-0 flex-col gap-1 text-sm">戶籍縣市
          <select class="field w-full text-body" value={slug} onChange={(event) => { setSlug(event.currentTarget.value); setApproved(''); }}>
            <option value="">請選擇縣市</option>
            {counties.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
        </label>
        <label class="flex min-w-0 flex-col gap-1 text-sm">補助方案
          <select class="field w-full text-body" value={plan} onChange={(event) => { setPlan(event.currentTarget.value === 'welfare' ? 'welfare' : 'general'); setApproved(''); }}>
            <option value="general">一般長者方案</option>
            <option value="welfare">中低收入等福利身分方案</option>
          </select>
        </label>
        <label class="flex min-w-0 flex-col gap-1 text-sm">活動假牙範圍
          <select class="field w-full text-body" value={jaw} onChange={(event) => { setJaw(event.currentTarget.value === 'single' ? 'single' : 'full'); setApproved(''); }}>
            <option value="full">雙顎全口</option>
            <option value="single">單顎全口</option>
          </select>
        </label>
        <label class="flex min-w-0 flex-col gap-1 text-sm">診所報價（元）
          <input class="field w-full text-body" type="number" min="0" step="1" inputMode="numeric" value={quote} onInput={(event) => setQuote(event.currentTarget.value)} />
        </label>
        <label class="flex min-w-0 flex-col gap-1 text-sm">實際核定補助（元，選填）
          <input class="field w-full text-body" type="number" min="0" step="1" inputMode="numeric" value={approved} onInput={(event) => setApproved(event.currentTarget.value)} />
        </label>
      </div>
      <div class="mt-4 rounded-xl bg-accent-subtle p-4" aria-live="polite">
        <dl class="grid gap-3 sm:grid-cols-3">
          <div><dt class="text-sm">公告補助上限{county && `（${county.year} 年）`}</dt><dd class="font-semibold">{typeof cap === 'number' ? twd(cap) : cap === 'none' ? '無對應方案' : county ? '本站未收錄此金額' : '請先選縣市'}</dd></div>
          <div><dt class="text-sm">你輸入的實際核定額</dt><dd class="font-semibold">{approvedAmount === null ? '未填' : twd(approvedAmount)}</dd></div>
          <div><dt class="text-sm">預估自付差額</dt><dd class="font-semibold">{difference === null ? '請輸入報價及可用補助額' : twd(difference)}</dd></div>
        </dl>
        {difference !== null && <p class="mt-2 text-sm">{approvedAmount === null ? '以公告上限估算的最低差額，實際以核定為準。' : '以你輸入的核定額計算。'}</p>}
      </div>
      {county && <p class="mt-3 text-sm"><a class="text-accent-strong underline underline-offset-2" href={`/denture-subsidy/${county.slug}/`}>查{county.name}申請資格、期限與官方來源</a></p>}
    </div>
  );
}
