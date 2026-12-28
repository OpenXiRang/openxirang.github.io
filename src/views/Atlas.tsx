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

export default function Atlas({ t }: { t: Dict }) {
  const [stratum, setStratum] = useState<string>('ALL');
  const [q, setQ] = useState('');
  const key = q.trim().toLowerCase();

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
        <input
          className="brush-input"
          value={q}
          placeholder={t.atlas.search}
          onChange={(e) => setQ(e.target.value)}
          aria-label={t.atlas.search}
        />
      </section>

      <section className="sec">
        <div className="chip-row" role="tablist" aria-label="strata">
          <button className="chip" data-active={stratum === 'ALL'} onClick={() => setStratum('ALL')}>
            {t.atlas.all}
          </button>
          {STRATA.map((s) => (
            <button
              key={s}
              className="chip"
              data-active={stratum === s}
              onClick={() => setStratum(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="stele" style={{ marginTop: '14px' }}>
          <h3>
            {t.atlas.rows(rows.length)} · {catalog.active} {t.atlas.active} · {catalog.repos}{' '}
            {t.atlas.repos}
          </h3>
          <div className="scroll-table">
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
                    <td className="arg-flags">{r.repo}</td>
                    <td>{r.stratum}</td>
                    <td>{r.spec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
