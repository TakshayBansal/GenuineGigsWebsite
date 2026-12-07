/** The product loop drawn as a circle: five stages around Gigi. Plain SVG so it stays sharp and readable by screen readers. */
const stages = ["Mail and files", "Customer schedules", "Plan", "Suppliers and buyers", "Confirmations and receipts"];

export function Loop() {
  const cx = 300, cy = 260, r = 190;
  const points = stages.map((_, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / stages.length;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });
  return <figure className="loop-figure">
    <svg viewBox="0 0 600 520" role="img" aria-labelledby="loop-title loop-desc">
      <title id="loop-title">How the product works as one loop</title>
      <desc id="loop-desc">Mail and files feed customer schedules, which drive the plan, which goes to suppliers and buyers, whose confirmations and receipts come back in as mail and files for the next plan. Gigi sits in the middle, reading all of it.</desc>
      <defs><marker id="loop-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className="loop-arrowhead" /></marker></defs>
      <circle cx={cx} cy={cy} r={r} className="loop-ring" />
      {points.map((point, i) => {
        const next = points[(i + 1) % points.length];
        const mx = (point.x + next.x) / 2, my = (point.y + next.y) / 2;
        const ox = cx + (mx - cx) * 1.13, oy = cy + (my - cy) * 1.13;   // bow the arrow outwards along the ring
        // Start and end just outside the two node circles, along the curve's tangents there.
        const away = (fromX: number, fromY: number, toX: number, toY: number, by: number) => { const d = Math.hypot(toX - fromX, toY - fromY); return [fromX + (toX - fromX) * by / d, fromY + (toY - fromY) * by / d]; };
        const [sx, sy] = away(point.x, point.y, ox, oy, 36);
        const [ex, ey] = away(next.x, next.y, ox, oy, 40);
        return <path key={`arc-${i}`} d={`M${sx.toFixed(1)} ${sy.toFixed(1)} Q${ox.toFixed(1)} ${oy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`} className="loop-arc" markerEnd="url(#loop-arrow)" />;
      })}
      <circle cx={cx} cy={cy} r={62} className="loop-core" />
      <text x={cx} y={cy - 4} textAnchor="middle" className="loop-core-title">Gigi</text>
      <text x={cx} y={cy + 18} textAnchor="middle" className="loop-core-sub">reads all of it</text>
      {points.map((point, i) => <g key={stages[i]}>
        <circle cx={point.x} cy={point.y} r={30} className="loop-node" />
        <text x={point.x} y={point.y + 5} textAnchor="middle" className="loop-node-number">{i + 1}</text>
        <text x={point.x} y={point.y + (point.y > cy ? 52 : -42)} textAnchor="middle" className="loop-label">{stages[i]}</text>
      </g>)}
    </svg>
  </figure>;
}
