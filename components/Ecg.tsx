// A live cardiac-monitor trace. One beat is drawn at a fixed size and tiled
// into a strip; two identical strips scroll left forever for a seamless loop.

function stripPath(beats: number, beatWidth: number, base: number) {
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
  return { d: d.join(" "), width: x };
}

export default function Ecg() {
  const { d, width } = stripPath(10, 190, 80);
  const strip = (
    <svg
      className="ecg-strip"
      viewBox={`0 0 ${width} 120`}
      width={width}
      height={120}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
  return (
    <div className="ecg" aria-hidden="true">
      <div className="ecg-track">
        {strip}
        {strip}
      </div>
    </div>
  );
}
