function polarPoint(cx, cy, radius, angle) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: cx + radius * Math.sin(radians),
    y: cy - radius * Math.cos(radians),
  };
}
function segmentPath(index, count, outerRadius, innerRadius) {
  const angle = 360 / count;
  const start = index * angle;
  const end = start + angle;
  const a = polarPoint(160, 160, outerRadius, start);
  const b = polarPoint(160, 160, outerRadius, end);
  const c = polarPoint(160, 160, innerRadius, end);
  const d = polarPoint(160, 160, innerRadius, start);
  return `M ${a.x} ${a.y} A ${outerRadius} ${outerRadius} 0 0 1 ${b.x} ${b.y} L ${c.x} ${c.y} A ${innerRadius} ${innerRadius} 0 0 0 ${d.x} ${d.y} Z`;
}
const segmentColors = [
  "#a50b12",
  "#d95519",
  "#b51712",
  "#e4781e",
  "#951016",
  "#c43818",
  "#a51216",
  "#df631b",
];

export default function PrizeWheel({
  prizes,
  rotation,
  isSpinning,
  onSegmentClick,
}) {
  const segmentAngle = 360 / prizes.length;
  return (
    <div className={`wheel-stage ${isSpinning ? "wheel-stage--spinning" : ""}`}>
      <div className="wheel-lights" aria-hidden="true" />
      <div className="wheel-pointer" aria-label="نشانگر برنده">
        <span />
      </div>
      <div
        className="wheel-rotor"
        style={{ transform: `rotate(${rotation}deg)` }}
      >
        <svg
          className="prize-wheel"
          viewBox="0 0 320 320"
          role="group"
          aria-label="گردونه جوایز"
        >
          <defs>
            <filter
              id="segmentShine"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
              <feSpecularLighting
                in="blur"
                surfaceScale="4"
                specularConstant="0.6"
                specularExponent="18"
                lightingColor="#fff8c9"
                result="specular"
              >
                <fePointLight x="80" y="40" z="120" />
              </feSpecularLighting>
              <feComposite
                in="specular"
                in2="SourceAlpha"
                operator="in"
                result="light"
              />
              <feComposite
                in="SourceGraphic"
                in2="light"
                operator="arithmetic"
                k1="0"
                k2="1"
                k3="0.3"
                k4="0"
              />
            </filter>
          </defs>
          <circle cx="160" cy="160" r="157" fill="#f4b941" />
          <circle
            cx="160"
            cy="160"
            r="150"
            fill="#652009"
            stroke="#ffe49a"
            strokeWidth="2"
          />
          {prizes.map((prize, index) => {
            const centerAngle = index * segmentAngle + segmentAngle / 2;
            const p = polarPoint(160, 160, 94, centerAngle);
            const labelRotation = centerAngle - 90;
            return (
              <g
                key={prize.id}
                className="wheel-segment"
                onClick={() => !isSpinning && onSegmentClick(prize)}
              >
                <path
                  d={segmentPath(index, prizes.length, 146, 35)}
                  fill={segmentColors[index % segmentColors.length]}
                  stroke="#f7c859"
                  strokeWidth="1.7"
                  filter="url(#segmentShine)"
                />
                <text
                  x={p.x}
                  y={p.y}
                  transform={`rotate(${labelRotation} ${p.x} ${p.y})`}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="segment-label"
                >
                  {prize.title}
                </text>
              </g>
            );
          })}
          <circle
            cx="160"
            cy="160"
            r="38"
            fill="#7c110e"
            stroke="#ffda6f"
            strokeWidth="5"
          />
          <circle
            cx="160"
            cy="160"
            r="27"
            fill="#e8ab37"
            stroke="#fff1b2"
            strokeWidth="2"
          />
          <text x="160" y="157" textAnchor="middle" className="hub-text">
            Montix
          </text>
          <text x="160" y="170" textAnchor="middle" className="hub-subtext">
            PRIZE
          </text>
        </svg>
      </div>
    </div>
  );
}
