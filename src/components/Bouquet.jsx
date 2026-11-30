// Flower artwork drawn in code: the same five-petal shape the 3D scene uses.
// The same seed always draws the same bouquet.
function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function petalPath(r) {
  let d = '';
  for (let i = 0; i <= 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const k = r * (0.62 + 0.38 * Math.cos(5 * a));
    d += `${i ? 'L' : 'M'}${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`;
  }
  return `${d}Z`;
}

export default function Bouquet({ seed, colors, count = 11, className = '' }) {
  const rand = rng(seed);
  const blooms = Array.from({ length: count }, (_, i) => {
    const angle = rand() * Math.PI * 2;
    const spread = Math.sqrt(rand());
    return {
      x: 200 + Math.cos(angle) * spread * 135,
      y: 150 + Math.sin(angle) * spread * 95,
      r: 16 + rand() * 30,
      turn: rand() * 72,
      color: colors[i % colors.length],
    };
  }).sort((a, b) => a.r - b.r);

  return (
    <svg className={`bouquet ${className}`} viewBox="0 0 400 360" aria-hidden="true">
      {blooms.map((b, i) => (
        <g key={`stem-${i}`}>
          <path className="stem" d={`M200 360 Q${(200 + b.x) / 2} ${b.y + 90} ${b.x} ${b.y}`} />
          <ellipse
            className="leaf"
            cx={(200 + b.x) / 2}
            cy={(360 + b.y) / 2 + 20}
            rx="20"
            ry="6"
            transform={`rotate(${b.x < 200 ? 35 : -35} ${(200 + b.x) / 2} ${(360 + b.y) / 2 + 20})`}
          />
        </g>
      ))}
      {blooms.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y}) rotate(${b.turn})`}>
          <circle r={b.r * 1.25} fill={b.color} opacity="0.09" />
          <path d={petalPath(b.r)} fill={b.color} opacity="0.82" />
          <circle r={b.r * 0.13} fill="#fff8ee" />
        </g>
      ))}
    </svg>
  );
}
