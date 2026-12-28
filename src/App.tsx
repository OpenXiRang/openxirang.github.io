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
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M118 688C156 600 214 476 282 372C330 292 372 212 434 188C496 164 532 272 570 366C598 434 628 458 664 414C704 366 752 344 804 392C858 442 896 536 920 616L882 654C856 582 818 512 782 486C748 462 716 474 688 516C660 558 634 572 606 544C580 518 558 454 532 404C504 350 482 318 456 326C424 336 394 440 358 540C316 644 248 706 170 736L144 704ZM162 556C162 528 186 512 212 522C224 504 252 502 266 518C282 502 310 504 322 522C342 538 342 570 322 584C292 598 226 600 184 592C166 588 162 572 162 556ZM830 512C830 488 852 474 874 484C886 468 912 468 922 484C940 498 940 526 922 540C898 552 856 554 828 546C816 542 816 522 830 512ZM252 830C246 804 272 788 298 798C310 782 338 780 352 794C366 778 396 778 408 794C424 780 452 784 460 802C480 792 506 798 512 816C542 810 568 824 568 844C514 858 414 864 324 858C276 854 252 846 252 830Z"
      />
      <g fill="none" stroke="currentColor" strokeWidth="13" strokeLinecap="round">
        <path d="M660 880C702 856 748 838 794 828" />
        <path d="M736 846C756 822 772 800 782 776" />
        <path d="M782 830C810 816 838 810 864 812" />
      </g>
      <path fill="currentColor" d="M784 772C758 750 760 712 788 696C814 712 824 748 802 772C796 780 788 780 784 772Z" />
      <path fill="currentColor" d="M870 808C850 786 856 752 884 740C906 758 908 792 884 810C878 815 874 813 870 808Z" />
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
