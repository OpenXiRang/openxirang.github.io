export default function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg width="0" height="0">
        <filter id="silk" colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.99" />
            <feFuncG type="linear" slope="1.02" />
            <feFuncB type="linear" slope="1.075" />
          </feComponentTransfer>
        </filter>
      </svg>
      <div className="painting">
        <i className="drift" />
      </div>
    </div>
  );
}
