import type { Dict } from '../i18n';
import catalog from '../data/catalog.generated';

type View = 'world' | 'atlas';

export default function World({ t, onGo }: { t: Dict; onGo: (v: View) => void }) {
  return (
    <div>
      <section className="hero">
        <h1>
          {t.hero.title}
          <span className="zh-name">{t.hero.zh}</span>
        </h1>
        <p className="lead">{t.hero.lead}</p>
        <div className="actions">
          <a className="brush-link" href="https://github.com/OpenXiRang">
            {t.hero.org}
          </a>
          <button className="brush-link" onClick={() => onGo('atlas')}>
            {t.nav.atlas}
          </button>
        </div>
      </section>

      <section className="sec">
        <h2>
          <i className="seal-dot" />
          {t.pillars.title}
        </h2>
        <p className="lead">{t.pillars.lead}</p>
        <div className="grid-2">
          <div className="stele">
            <h3>{t.pillars.xr}</h3>
            <p style={{ color: 'var(--ink-soft)', fontWeight: 300 }}>{t.pillars.xrNote}</p>
            <pre style={{ marginTop: '1em' }}>
              <code>{`name: uart\nkind: ip\nlayer: L4\nparams:\n  fifoDepth: { default: 8 }\n\n$ ran solve uart\n✔ solve 通过（1 实例，0 违规）`}</code>
            </pre>
            <a className="brush-link" href="https://openxirang.github.io/xirang/">
              {t.pillars.enterXr}
            </a>
          </div>
          <div className="stele">
            <h3>{t.pillars.smu}</h3>
            <p style={{ color: 'var(--ink-soft)', fontWeight: 300 }}>{t.pillars.smuNote}</p>
            <pre style={{ marginTop: '1em' }}>
              <code>{`$ smu convert uart.svd -b tock-registers\npub mod uart {\n  register_bitfields! [u32,\n    pub CTRL [\n      EN OFFSET(0) NUMBITS(1) [],\n      IRQ OFFSET(2) NUMBITS(1) [],\n    ],\n  ];\n}`}</code>
            </pre>
            <a className="brush-link" href="https://openxirang.github.io/shoumu/">
              {t.pillars.enterSmu}
            </a>
          </div>
        </div>
        <p className="arg-flags" style={{ marginTop: '1.2em', textAlign: 'center' }}>
          {t.pillars.link}
        </p>
      </section>

      <section className="sec">
        <h2>
          <i className="seal-dot" />
          {t.atlas.title}
        </h2>
        <p className="lead">{t.atlas.lead}</p>
        <div className="stele">
          <dl className="kv">
            <dt>{t.atlas.active}</dt>
            <dd>{catalog.active}</dd>
            <dt>{t.atlas.repos}</dt>
            <dd>{catalog.repos}</dd>
            <dt>{t.atlas.legacy}</dt>
            <dd>{catalog.legacy}</dd>
          </dl>
          <div style={{ marginTop: '16px' }}>
            <button className="brush-link" onClick={() => onGo('atlas')}>
              {t.nav.atlas}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
