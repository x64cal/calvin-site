// A normal sinus rhythm strip that draws itself once on page load,
// then trails off into a flat line toward the edge.
function buildPath(beats: number, beatWidth: number, tail: number, base: number) {
  let x = 0;
  const d: string[] = [`M0 ${base}`];
  for (let i = 0; i < beats; i++) {
    const p = (dx: number, dy: number) => d.push(`L${x + dx} ${base + dy}`);
    p(40, 0);
    p(46, -6); p(52, -9); p(58, -6); p(64, 0); // P wave
    p(76, 0);
    p(80, 8);   // Q
    p(87, -64); // R
    p(94, 22);  // S
    p(100, 0);
    p(116, 0);
    p(124, -10); p(134, -16); p(144, -10); p(152, 0); // T wave
    p(beatWidth, 0);
    x += beatWidth;
  }
  d.push(`L${x + tail} ${base}`);
  return { d: d.join(" "), width: x + tail };
}

export default function Ecg() {
  const { d, width } = buildPath(5, 190, 420, 80);
  return (
    <svg className="ecg" viewBox={`0 0 ${width} 120`} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} pathLength={1} />
    </svg>
  );
}
