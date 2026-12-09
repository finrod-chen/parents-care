import { useState } from 'preact/hooks';
import { respiteBudget, wholeNumber } from '../lib/costs';
import { twd, type LtcData } from '../lib/ltc';

type Options = Pick<LtcData, 'care_levels' | 'copay_classes'>;

export default function RespiteCalculator({ data }: { data: Options }) {
  const [level, setLevel] = useState(4);
  const [classId, setClassId] = useState(3);
  const [units, setUnits] = useState('2');
  const monthlyUnits = wholeNumber(units);
  const pct = data.copay_classes.find((item) => item.id === classId)!.pct;
  const result = respiteBudget(level, pct, monthlyUnits ?? 0);

  return (
    <div class="mt-4">
      <div class="grid gap-3 sm:grid-cols-3">
        <label class="flex min-w-0 flex-col gap-1 text-sm">長照需要等級
          <select class="field w-full text-body" value={level} onChange={(event) => setLevel(Number(event.currentTarget.value))}>
            {data.care_levels.map(({ level }) => <option key={level} value={level}>第 {level} 級</option>)}
          </select>
        </label>
        <label class="flex min-w-0 flex-col gap-1 text-sm">部分負擔身分別
          <select class="field w-full text-body" value={classId} onChange={(event) => setClassId(Number(event.currentTarget.value))}>
            {data.copay_classes.map((item) => <option key={item.id} value={item.id}>{item.name}（{item.pct}%）</option>)}
          </select>
        </label>
        <label class="flex min-w-0 flex-col gap-1 text-sm">每月使用組數（每組 2 小時）
          <input class="field w-full text-body" type="number" min="0" step="1" inputMode="numeric" value={units} onInput={(event) => setUnits(event.currentTarget.value)} />
        </label>
      </div>
      <div class="mt-4 rounded-xl bg-accent-subtle p-4" aria-live="polite">
        <dl class="grid gap-3 sm:grid-cols-3">
          <div><dt class="text-sm">每組自付</dt><dd class="font-semibold">{twd(result.copayPerUnit)}</dd></div>
          <div><dt class="text-sm">每月自付（額度足夠時）</dt><dd class="font-semibold">{monthlyUnits === null ? '請輸入整數組數' : twd(result.monthlyCopay)}</dd></div>
          <div><dt class="text-sm">年度額度與可用組數</dt><dd class="font-semibold">{twd(result.quota)}，約 {result.unitsPerYear} 組</dd></div>
        </dl>
        {result.exceedsAnnualUnits && <p class="mt-3 text-sm">若連續 12 個月以此頻率使用，會超出年度額度。額度用完後，需向服務單位確認自費價格。</p>}
      </div>
    </div>
  );
}
