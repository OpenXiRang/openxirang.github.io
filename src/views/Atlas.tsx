import { useMemo, useState } from 'react';
import type { Dict } from '../i18n';
import catalog from '../data/catalog.generated';

const STRATA = [
  'L0a',
  'L0b',
  'L1',
  'L2',
  'L3a',
  'L3b',
  'L4',
  'L5',
  'L6',
  'X-Target',
  'X-Verify',
  'X-Ops',
] as const;

type Row = (typeof catalog.rows)[number];

export function initialLayer() {
  const layer = new URLSearchParams(location.search).get('layer');
  return STRATA.find(s => s === layer);
}

export default function Atlas({ t }: { t: Dict }) {
  const [stratum, selectLayer] = useState<string>(initialLayer() ?? 'ALL');
  const [q, setQ] = useState('');
  const key = q.trim().toLowerCase();

  function setStratum(layer: string) {
    selectLayer(layer);
    const url = new URL(location.href);
    if (layer === 'ALL') url.searchParams.delete('layer');
    else url.searchParams.set('layer', layer);
    history.replaceState(null, '', url);
  }

  const rows: Row[] = useMemo(() => {
    let out = catalog.rows.filter((r) => !r.legacy);
    if (stratum !== 'ALL') out = out.filter((r) => r.stratum === stratum);
    if (key) out = out.filter((r) => r.name.includes(key) || r.repo.includes(key));
    return out;
  }, [stratum, key]);

  return (
    <div>
      <section className="hero">
        <h1>{t.atlas.title}</h1>
        <p className="lead">{t.atlas.lead}</p>
        <label className="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="10" cy="10" r="7.2" /><path d="m15 15 6 6" />
          </svg>
          <input type="search" className="brush-input" value={q}
            placeholder={t.atlas.search} aria-label={t.atlas.search}
            onChange={(e) => setQ(e.target.value)} />
        </label>
      </section>

      <section className="sec">
        <div className="chip-row" role="group" aria-label={t.atlas.stratum}>
          <button className="chip" aria-pressed={stratum === 'ALL'} onClick={() => setStratum('ALL')}>
            {t.atlas.all}
          </button>
          {STRATA.map((s) => (
            <button
              key={s}
              className="chip"
              aria-pressed={stratum === s}
              onClick={() => setStratum(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="stele" style={{ marginTop: '14px' }}>
          <h3 id="catalog-title" aria-live="polite" aria-atomic="true">
            <span>{t.atlas.rows(rows.length)}</span>
            <span>{catalog.active} {t.atlas.active}</span>
            <span>{catalog.repos} {t.atlas.repos}</span>
          </h3>
          <div className="scroll-table" role="region" aria-labelledby="catalog-title" key={stratum + ':' + key} tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th>{t.atlas.name}</th>
                  <th>{t.atlas.repo}</th>
                  <th>{t.atlas.stratum}</th>
                  <th>{t.atlas.spec}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <td className="cmd-name">{r.name}</td>
                    <td className="arg-flags">
                      <a className="repo" href={'https://github.com/OpenXiRang/' + r.repo}>{r.repo}</a>
                    </td>
                    <td>{r.stratum}</td>
                    <td>{r.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!rows.length && (
            <button className="brush-link" onClick={() => { setQ(''); setStratum('ALL'); }}>
              {t.atlas.reset}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
