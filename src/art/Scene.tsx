import { useEffect, useRef } from 'react';

/** The world scroll: cloud-mountains on the left, flowering tree on the right, birds between. */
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
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--celadon-2)" stopOpacity=".36" />
          <stop offset="1" stopColor="var(--celadon-2)" stopOpacity=".03" />
        </linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--celadon)" stopOpacity=".5" />
          <stop offset="1" stopColor="var(--celadon)" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="bark" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="var(--ink)" stopOpacity=".68" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity=".28" />
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="var(--ochre)" stopOpacity=".36" />
          <stop offset="1" stopColor="var(--ochre)" stopOpacity="0" />
        </radialGradient>
        <filter id="brush" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".024" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="15" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="mist" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="19" />
        </filter>
      </defs>

      <circle cx="1210" cy="170" r="120" fill="url(#sun)" />
      <circle cx="1210" cy="170" r="38" fill="var(--ochre)" opacity=".2" />

      <g filter="url(#brush)" className="par-far">
        <path
          fill="url(#far)"
          d="M-40 620 C 130 530 260 450 420 434 C 580 418 680 486 830 470 C 980 454 1100 396 1240 412 C 1380 428 1500 470 1660 450 L 1660 1020 L -40 1020 Z"
        />
      </g>

      <g filter="url(#brush)" className="par">
        <path
          fill="url(#mid)"
          d="M-40 800 C 80 772 150 660 240 560 C 310 482 368 372 456 336 C 536 302 592 396 650 476 C 696 538 742 560 796 508 C 856 450 926 422 1000 472 C 1082 528 1140 630 1220 692 C 1320 766 1480 780 1660 758 L 1660 1020 L -40 1020 Z"
        />
        <path
          fill="none"
          stroke="var(--paper)"
          strokeOpacity=".48"
          strokeWidth="2"
          d="M 246 566 C 282 522 336 514 372 544 C 400 504 448 500 480 530 C 450 558 396 574 340 572 C 292 570 258 588 246 566 Z M 1022 482 C 1056 446 1104 444 1132 472 C 1156 440 1198 440 1222 468 C 1188 492 1130 506 1072 500 C 1042 496 1026 492 1022 482 Z"
        />
      </g>

      <g filter="url(#brush)" className="par">
        <g fill="none" stroke="url(#bark)" strokeLinecap="round">
          <path d="M 1660 1010 C 1520 930 1420 830 1360 700 C 1310 592 1290 500 1300 420" strokeWidth="26" />
          <path d="M 1330 560 C 1270 500 1220 440 1180 370" strokeWidth="13" />
          <path d="M 1310 470 C 1370 420 1420 380 1490 350" strokeWidth="11" />
        </g>
        <g fill="var(--celadon)" opacity=".4">
          <path d="M 1174 366 C 1150 336 1158 300 1186 284 C 1210 302 1216 340 1194 364 C 1188 371 1180 372 1174 366 Z" />
          <path d="M 1240 436 C 1216 410 1222 376 1248 360 C 1272 378 1278 412 1256 434 C 1250 441 1246 442 1240 436 Z" />
          <path d="M 1486 346 C 1462 320 1470 286 1498 272 C 1520 292 1524 326 1502 346 C 1496 353 1492 352 1486 346 Z" />
        </g>
        <g fill="var(--blossom, #c8877a)" opacity=".8">
          <circle cx="1182" cy="358" r="10" />
          <circle cx="1164" cy="342" r="8" />
          <circle cx="1200" cy="338" r="7" />
          <circle cx="1488" cy="338" r="9" />
          <circle cx="1508" cy="326" r="7" />
          <circle cx="1472" cy="322" r="6" />
          <circle cx="1302" cy="410" r="8" />
          <circle cx="1288" cy="396" r="6" />
        </g>
      </g>

      <g fill="var(--paper)" filter="url(#mist)" opacity=".52">
        <ellipse cx="500" cy="600" rx="350" ry="20" className="drift a1" />
        <ellipse cx="1020" cy="690" rx="320" ry="18" className="drift a2" />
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
