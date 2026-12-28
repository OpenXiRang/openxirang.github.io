import { useEffect, useRef } from 'react';

/** The world scroll: cloud-mountains left, foliage grove right, birds between. */
export default function Scene() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        svg.style.setProperty('--par', `${y * 0.05}px`);
        svg.style.setProperty('--par-far', `${y * 0.02}px`);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className="scene"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="w-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--celadon-2)" stopOpacity=".34" />
          <stop offset="1" stopColor="var(--celadon-2)" stopOpacity=".03" />
        </linearGradient>
        <linearGradient id="w-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--celadon)" stopOpacity=".48" />
          <stop offset="1" stopColor="var(--celadon)" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="w-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--ink)" stopOpacity=".58" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity=".06" />
        </linearGradient>
        <radialGradient id="w-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="var(--ochre)" stopOpacity=".36" />
          <stop offset="1" stopColor="var(--ochre)" stopOpacity="0" />
        </radialGradient>
        <filter id="w-brush" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".024" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="15" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="w-mist" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="19" />
        </filter>
      </defs>

      <circle cx="1150" cy="170" r="120" fill="url(#w-sun)" />
      <circle cx="1150" cy="170" r="38" fill="var(--ochre)" opacity=".2" />

      <g filter="url(#w-brush)" className="par-far">
        <path
          fill="url(#w-far)"
          d="M-40 640 C 120 540 260 460 420 444 C 580 428 680 496 830 480 C 980 464 1100 400 1240 416 C 1380 432 1500 470 1660 452 L 1660 1020 L -40 1020 Z"
        />
      </g>

      <g filter="url(#w-brush)" className="par">
        <path
          fill="url(#w-mid)"
          d="M-40 820 C 70 788 150 700 240 610 C 310 540 372 440 460 408 C 540 378 596 470 654 546 C 700 606 746 628 800 578 C 860 522 930 494 1004 542 C 1050 572 1090 616 1140 640 C 1210 626 1280 616 1350 622 C 1450 630 1560 662 1660 650 L 1660 1020 L -40 1020 Z"
        />
      </g>

      <g filter="url(#w-brush)" className="par">
        <path
          fill="url(#w-near)"
          d="M-40 950 C 110 918 230 882 360 876 C 470 871 540 904 650 902 C 770 900 850 868 960 868 C 1080 868 1170 900 1280 898 C 1400 896 1520 874 1660 882 L 1660 1020 L -40 1020 Z"
        />
        <g fill="var(--blossom, #c8877a)" opacity=".7">
          <circle cx="1142" cy="632" r="10" />
          <circle cx="1168" cy="618" r="8" />
          <circle cx="1120" cy="616" r="7" />
          <circle cx="360" cy="868" r="9" />
          <circle cx="384" cy="856" r="7" />
          <circle cx="952" cy="860" r="9" />
        </g>
      </g>

      <g fill="var(--paper)" filter="url(#w-mist)" opacity=".5">
        <ellipse cx="480" cy="620" rx="350" ry="20" className="drift a1" />
        <ellipse cx="1060" cy="720" rx="330" ry="18" className="drift a2" />
        <ellipse cx="760" cy="510" rx="280" ry="15" className="drift a3" />
      </g>

      <g fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" opacity=".6">
        <path className="bird b1" d="M 620 300 q 10 -11 18 0 q 9 -11 18 0" />
        <path className="bird b2" d="M 700 252 q 9 -10 16 0 q 8 -10 16 0" />
        <path className="bird b3" d="M 812 330 q 8 -9 14 0 q 7 -9 14 0" />
      </g>
    </svg>
  );
}
