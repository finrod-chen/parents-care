import { useState } from 'preact/hooks';

interface Row {
  slug: string;
  name: string;
  items: { name: string; amount: string | null; restrictions: string | null }[];
  source: string | null;
}

const link = 'text-accent-strong underline underline-offset-2';

export default function SeniorCardLookup({ rows }: { rows: Row[] }) {
  const [slug, setSlug] = useState('');
  const row = rows.find((entry) => entry.slug === slug);

  return (
    <div class="mt-3">
      <label class="flex max-w-xs flex-col text-sm text-text-secondary">
        長輩的戶籍縣市
        <select class="field mt-1 text-body" value={slug} onChange={(event) => setSlug(event.currentTarget.value)}>
          <option value="">請選擇縣市</option>
          {rows.map((entry) => <option key={entry.slug} value={entry.slug}>{entry.name}</option>)}
        </select>
      </label>
      <div class="mt-4" aria-live="polite">
        {row && (
          <>
            {row.items.length > 0 ? (
              <ul class="space-y-3">
                {row.items.map((item) => (
                  <li key={item.name} class="rounded-xl border border-line bg-surface-muted p-3">
                    <p class="font-semibold">{item.name}</p>
                    <p class="mt-1">{item.amount ?? '使用優惠請見縣市公告。'}</p>
                    {item.restrictions && <p class="mt-1 text-sm text-text-secondary">{item.restrictions}</p>}
                  </li>
                ))}
              </ul>
            ) : <p>本站尚未核實{row.name}的使用範圍。</p>}
            <p class="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <a class={link} href={`/senior-card/${row.slug}/`}>查看{row.name}完整使用範圍與申請方式</a>
              {row.source && <a class={link} href={row.source}>查看{row.name}官方公告</a>}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
