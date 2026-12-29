import { Mountains, Branch } from '../art/Vignette';
import { BrushArrow } from '../art/Brush';
import { projects } from '../projects';
import Scene from '../art/Scene';
import type { Dict } from '../i18n';
import catalog from '../data/catalog.generated';

type View = 'world' | 'atlas';

export default function World({ t, onGo }: { t: Dict; onGo: (v: View) => void }) {
  return (
    <>
      <section className="cover">
        <Scene />
        <div className="inscription">
          <h1>{t.hero.title}<span className="stamp" aria-hidden="true">藏</span></h1>
          <p className="subtitle">{t.hero.tag}</p>
          <div className="entries">
            <a href={projects.xirang}><BrushArrow direction="left" />{t.pillars.xr}</a>
            <a href={projects.shoumu}>{t.pillars.smu}<BrushArrow /></a>
          </div>
        </div>
      </section>
      <div className="folio">
        <section className="confluence">
          <h2>{t.pillars.title}</h2>
          <p>{t.hero.lead}</p>
          <div className="projects">
            <a href={projects.xirang}>
              <Mountains />
              <h3><BrushArrow direction="left" />{t.pillars.xr}</h3>
              {t.pillars.xrNote}
            </a>
            <a href={projects.shoumu}>
              <Branch />
              <h3>{t.pillars.smu}<BrushArrow /></h3>
              {t.pillars.smuNote}
            </a>
          </div>
        </section>
        <section className="spread">
          <div>
            <h2>{t.atlas.title}</h2>
            <p>{t.atlas.lead}</p>
            <button className="brush-link" onClick={() => onGo('atlas')}>{t.atlas.enter}</button>
          </div>
          <dl className="counts">
            <div><dt>{t.atlas.active}</dt><dd>{catalog.active}</dd></div>
            <div><dt>{t.atlas.repos}</dt><dd>{catalog.repos}</dd></div>
            <div><dt>{t.atlas.legacy}</dt><dd>{catalog.legacy}</dd></div>
          </dl>
        </section>
      </div>
    </>
  );
}
