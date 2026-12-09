/* eslint-disable @next/next/no-img-element */
export function LogoMark() {
  return (
    <img
      className="official-logo"
      src="/aptpro-logo.png"
      alt="AptPro Business & IT Solutions"
      width={337}
      height={330}
    />
  );
}

export function IconGlyph({ name }: { name: string }) {
  return (
    <span className={`icon-glyph ${name}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}
export function SignalDivider({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className={`signal-divider ${tone}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

export function HeroNetwork() {
  const nodes = [
    [94, 130],
    [218, 74],
    [340, 132],
    [468, 70],
    [576, 178],
    [154, 304],
    [304, 274],
    [438, 328],
    [620, 286],
    [738, 134],
    [832, 236],
    [734, 406],
  ];
  const links = [
    [0, 1],
    [0, 5],
    [1, 2],
    [1, 6],
    [2, 3],
    [2, 6],
    [2, 7],
    [3, 4],
    [3, 9],
    [4, 8],
    [4, 9],
    [5, 6],
    [6, 7],
    [6, 8],
    [7, 8],
    [8, 10],
    [9, 10],
    [10, 11],
    [8, 11],
  ];
  return (
    <div className="hero-network" aria-hidden="true">
      <svg
        viewBox="0 0 920 480"
        preserveAspectRatio="xMidYMid slice"
        role="presentation"
      >
        <g className="network-lines">
          {links.map(([from, to], index) => (
            <path
              key={`${from}-${to}`}
              style={{ "--delay": `${index * 65}ms` } as React.CSSProperties}
              d={`M${nodes[from][0]} ${nodes[from][1]} L${nodes[to][0]} ${nodes[to][1]}`}
            />
          ))}
        </g>
        <g className="network-flow">
          <path d="M94 130 C240 50 370 192 576 178 S744 108 832 236" />
          <path d="M154 304 C300 230 476 360 620 286 S748 326 734 406" />
        </g>
        <g className="network-nodes">
          {nodes.map(([x, y], index) => (
            <circle
              key={`${x}-${y}`}
              style={
                { "--delay": `${420 + index * 75}ms` } as React.CSSProperties
              }
              cx={x}
              cy={y}
              r={index === 6 ? 5.5 : 3.5}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
