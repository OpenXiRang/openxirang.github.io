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
    <svg className="logo-mark" viewBox="0 0 1024 1024" role="img" aria-label="OpenXiRang">
      <path fill="currentColor" d="M118 688C156 600 214 476 282 372C330 292 372 212 434 188C496 164 532 272 570 366C598 434 628 458 664 414C704 366 752 344 804 392C858 442 896 536 920 616L882 654C856 582 818 512 782 486C748 462 716 474 688 516C660 558 634 572 606 544C580 518 558 454 532 404C504 350 482 318 456 326C424 336 394 440 358 540C316 644 248 706 170 736L144 704Z" />
      <path fill="currentColor" d="M252 830C246 804 272 788 298 798C310 782 338 780 352 794C366 778 396 778 408 794C424 780 452 784 460 802C480 792 506 798 512 816C542 810 568 824 568 844C514 858 414 864 324 858C276 854 252 846 252 830Z" />
      <g fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round">
        <path d="M660 880C702 856 748 838 794 828" />
        <path d="M736 846C756 822 772 800 782 776" />
        <path d="M782 830C810 816 838 810 864 812" />
      </g>
      <path fill="currentColor" d="M784 772C758 750 760 712 788 696C814 712 824 748 802 772C796 780 788 780 784 772Z" />
      <g fill="currentColor" transform="translate(886 782) scale(0.52)">
        <ellipse cx="34" rx="34" ry="23" transform="rotate(8)" />
        <ellipse cx="34" rx="34" ry="23" transform="rotate(80)" />
        <ellipse cx="34" rx="34" ry="23" transform="rotate(152)" />
        <ellipse cx="34" rx="34" ry="23" transform="rotate(224)" />
        <ellipse cx="34" rx="34" ry="23" transform="rotate(296)" />
        <circle r="22" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round">
        <path d="M690 240q12-13 22 0q10-13 22 0" />
        <path d="M762 198q10-11 18 0q8-11 18 0" />
      </g>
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
          <span className="brand-latin">{t.hero.zh}</span>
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
