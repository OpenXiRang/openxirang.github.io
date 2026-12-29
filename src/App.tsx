import { useLayoutEffect, useRef, useState } from 'react';
import { Sky } from './art/Brush';
import Scene from './art/Scene';
import { projects } from './projects';
import { dict } from './i18n';
import { useLang, useTheme } from './theme';
import World from './views/World';
import Atlas, { initialLayer } from './views/Atlas';
import './styles/base.css';
import './styles/scroll.css';
import './styles/scene.css';
import './styles/app.css';
import './styles/content.css';
import './styles/motion.css';

const VIEWS = ['world', 'atlas'] as const;
type ViewId = (typeof VIEWS)[number];

function Logo() {
  return (
    <svg className="logo-mark" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden="true">
      <path d="M47 727C246 619 301 170 442 139C540 118 558 491 724 597C548 561 486 337 439 334C376 330 305 729 47 727Z" />
      <path d="M125 785C342 747 331 541 515 571C580 581 611 623 613 656C556 603 452 633 459 689C470 788 842 653 943 697C645 730 608 902 299 855C495 841 561 801 583 789C343 823 357 733 362 697C333 736 256 799 125 785Z" />
      <path d="M698 492C629 345 648 198 800 104C837 278 786 368 698 492Z" />
      <path d="M764 589C789 448 869 401 990 377C970 509 887 602 764 589Z" />
    </svg>
  );
}

export default function App() {
  const [view, setView] = useState<ViewId>(() => initialLayer() ? 'atlas' : 'world');
  const theme = useTheme();
  const [lang, setLang] = useLang();
  const t = dict[lang];
  const front = view === 'world';

  const title = t.hero.title + ' - ' + (front ? t.hero.tag : t.nav[view]);
  useLayoutEffect(() => {
    document.title = title;
  }, [title]);

  const content = useRef<HTMLElement>(null);
  const followEntry = useRef(false);

  useLayoutEffect(() => {
    if (followEntry.current) content.current?.focus({ preventScroll: true });
    followEntry.current = false;
  }, [view]);

  function navigate(next: ViewId) {
    if (next === 'world' && initialLayer()) {
      const url = new URL(location.href);
      url.searchParams.delete('layer');
      history.replaceState(null, '', url);
    }
    followEntry.current = !!content.current?.contains(document.activeElement);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  return (
    <div className={front ? 'app front' : 'app inside'}>
      <header className="masthead">
        <button className="brand" onClick={() => navigate('world')}>
          <Logo />
          OpenXiRang
        </button>
        <nav className="ridge-nav" aria-label={lang === 'zh' ? '主导航' : 'Main'}>
          {VIEWS.map((v) => (
            <button
              key={v}
              className="tag"
              aria-current={view === v ? 'page' : undefined}
              onClick={() => navigate(v)}
            >
              {t.nav[v]}
              <svg viewBox="0 0 44 12" aria-hidden="true">
                <path d="M1 6C12 5 14 0 21 3S29 8 43 3C34 12 25 6 20 6S10 8 1 6Z" />
              </svg>
            </button>
          ))}
        </nav>
        <div className="celestial">
          <a href="https://github.com/OpenXiRang" aria-label="GitHub" title="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1a11 11 0 0 0-3.47 21.44c.55.1.75-.24.75-.53v-2.04c-3.06.67-3.7-1.29-3.7-1.29-.5-1.27-1.22-1.61-1.22-1.61-1-.69.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.98 1.68 2.57 1.2 3.2.92.1-.7.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.46 10.46 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.15-5.02 5.43.39.34.75 1.02.75 2.07v2.96c0 .3.2.64.76.53A11 11 0 0 0 12 1Z" />
            </svg>
          </a>
          <span className="hairline" />
          <button className="seal-btn" aria-label="language" title={lang === 'en' ? '中文' : 'English'} onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}>
            {lang === 'en' ? '中' : 'EN'}
          </button>
          <button className="seal-btn" aria-label="theme" aria-pressed={theme.mode === 'dark'}
            title={theme.mode === 'dark' ? t.theme.light : t.theme.dark} onClick={theme.toggle}>
            <Sky key={theme.mode} night={theme.mode === 'dark'} />
          </button>
        </div>
      </header>

      <main className="stage">
        {!front && <Scene />}
        <section className="view" key={view} ref={content} tabIndex={-1} aria-label={t.nav[view]}>
          {view === 'world' && <World t={t} onGo={navigate} />}
          {view === 'atlas' && <Atlas t={t} />}
        </section>
        <footer className="foot">
          <a href="https://github.com/OpenXiRang">{t.foot.org}</a>
          <a href={projects.xirang}>{t.foot.xr}</a>
          <a href={projects.shoumu}>{t.foot.smu}</a>
          <a href="https://github.com/OpenXiRang/xrspec">{t.foot.spec}</a>
          <span className="foot-license">{t.foot.license}</span>
        </footer>
      </main>
    </div>
  );
}
