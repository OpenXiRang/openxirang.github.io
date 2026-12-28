import { useState } from 'react';
import Scene from './art/Scene';
import { dict, type Lang } from './i18n';
import { useLang, useTheme } from './theme';
import World from './views/World';
import Atlas from './views/Atlas';
import './styles/base.css';
import './styles/scroll.css';
import './styles/scene.css';
import './styles/app.css';
import './styles/content.css';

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
  const [view, setView] = useState<ViewId>('world');
  const theme = useTheme();
  const [lang, setLang] = useLang();
  const t = dict[lang as Lang];

  return (
    <div className="app">
      <Scene />
      <header className="masthead">
        <a className="brand" href="https://openxirang.github.io/">
          <Logo />
          <span className="brand-name">{t.hero.title}</span>
          <span className="brand-latin">- {t.hero.zh}</span>
        </a>
        <span className="brand-tag">{t.hero.tag}</span>
        <div className="celestial" role="group" aria-label="appearance">
          <button
            className="seal-btn"
            aria-label="theme"
            aria-pressed={theme.mode === 'dark'}
            title={theme.mode}
            onClick={() => theme.toggle()}
          >
            {t.theme[theme.mode]}
          </button>
          <button
            className="seal-btn"
            aria-label="language"
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
          >
            {lang === 'en' ? '中' : 'EN'}
          </button>
        </div>
      </header>

      <nav className="ridge-nav" aria-label="views">
        {VIEWS.map((v) => (
          <button
            key={v}
            className="tag"
            data-active={view === v}
            title={t.navTitle[v]}
            onClick={() => setView(v)}
          >
            {t.nav[v]}
            <i className="dot" />
          </button>
        ))}
      </nav>

      <main className="stage">
        <section className="view" key={view}>
          {view === 'world' && <World t={t} onGo={setView} />}
          {view === 'atlas' && <Atlas t={t} />}
        </section>
        <footer className="foot">
          <a href="https://github.com/OpenXiRang">{t.foot.org}</a>
          <a href="https://openxirang.github.io/xirang/">{t.foot.xr}</a>
          <a href="https://openxirang.github.io/shoumu/">{t.foot.smu}</a>
          <a href="https://github.com/OpenXiRang/xrspec">{t.foot.spec}</a>
          <span className="foot-license">{t.foot.license}</span>
        </footer>
      </main>
    </div>
  );
}
