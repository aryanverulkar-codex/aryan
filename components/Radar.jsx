// Five scores out of 5, drawn as a web. The scores are also written out in the list beside it.
const SIZE = 420, MID = SIZE / 2, R = 132;
const at = (i, r) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  return [MID + r * Math.cos(a), MID + r * Math.sin(a)];
};
const ring = (r) => Array.from({ length: 5 }, (_, i) => at(i, r).map((n) => n.toFixed(1)).join()).join(" ");

export default function Radar({ points, label }) {
  return (
    <svg className="radar" viewBox="-20 34 460 334" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => <polygon key={n} className="web" points={ring((R * n) / 5)} />)}
      {points.map((p, i) => { const [x, y] = at(i, R); return <line key={p.name} className="web" x1={MID} y1={MID} x2={x} y2={y} />; })}
      <polygon className="shape" points={points.map((p, i) => at(i, (R * p.score) / 5).map((n) => n.toFixed(1)).join()).join(" ")} />
      {points.map((p, i) => { const [x, y] = at(i, (R * p.score) / 5); return <circle key={p.name} cx={x} cy={y} r="5" />; })}
      {points.map((p, i) => {
        const [x, y] = at(i, R + 22);
        const anchor = Math.abs(x - MID) < 8 ? "middle" : x > MID ? "start" : "end";
        const words = p.name.split(" ");
        const cut = i === 0 ? words.length : Math.ceil(words.length / 2);
        return (
          <text key={p.name} x={anchor === "start" ? x - 8 : anchor === "end" ? x + 8 : x} y={y} textAnchor={anchor}>
            <tspan>{words.slice(0, cut).join(" ")}</tspan>
            {cut < words.length && <tspan x={anchor === "start" ? x - 8 : anchor === "end" ? x + 8 : x} dy="1.2em">{words.slice(cut).join(" ")}</tspan>}
          </text>
        );
      })}
    </svg>
  );
}
