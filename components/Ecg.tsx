// A real cardiac-monitor trace: the waveform sits still and a bright sweep
// cursor travels left to right, with a short blank "erase" gap just ahead of
// it, the way a hospital monitor rewrites each pass.

function wavePath(beats: number, beatWidth: number, base: number) {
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
  const { d, width } = wavePath(7, 190, 80);
  return (
    <div className="ecg" aria-hidden="true">
      <svg className="ecg-line" viewBox={`0 0 ${width} 120`} preserveAspectRatio="none">
        <path d={d} />
      </svg>
      <span className="ecg-sweep" />
    </div>
  );
}
