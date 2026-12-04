"use client";

import { useEffect, useRef, useState } from "react";

// Patient-monitor vitals card. The heart rate drifts around a normal resting
// average, and the ECG trace scrolls at a cadence that matches it: each beat
// that passes the left edge nudges the number, so the trace and the readout
// stay in sync.

const BASE = 34;        // baseline y in the trace viewBox
const BW = 65;          // horizontal width of one beat
const STRIP = BW * 5;   // visible strip; the path is drawn twice this wide
const MEAN = 72;
const MIN = 64;
const MAX = 80;

// One continuous ECG path, two strips wide, so it can scroll seamlessly.
function buildPath(): string {
  let d = `M0 ${BASE}`;
  for (let i = 0; i < 10; i++) {
    const x = i * BW;
    d += ` H${x + 28} L${x + 31} ${BASE + 4} L${x + 35} ${BASE - 24} L${x + 39} ${BASE + 9} L${x + 43} ${BASE} H${x + BW}`;
  }
  return d;
}

export default function Badge() {
  const [hr, setHr] = useState(MEAN);
  const gRef = useRef<SVGGElement | null>(null);
  const path = buildPath();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let last = performance.now();
    let tx = 0;            // current scroll offset
    let sinceBeat = 0;     // distance since the last beat crossed the edge
    let bpm = MEAN;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const v = (BW * bpm) / 60; // units per second
      const step = v * dt;
      tx -= step;
      sinceBeat += step;
      if (tx <= -STRIP) tx += STRIP;
      if (gRef.current) gRef.current.setAttribute("transform", `translate(${tx} 0)`);

      // Each time a full beat has scrolled past, take a new reading.
      if (sinceBeat >= BW) {
        sinceBeat -= BW;
        bpm = Math.max(MIN, Math.min(MAX, bpm + Math.round((Math.random() - 0.5) * 5)));
        setHr(bpm);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <aside className="vcard" aria-label="Live status card for Calvin Spear">
      <div className="vcard-top">
        <span>ST. JOSEPH · NOC</span>
        <b>● LIVE</b>
      </div>
      <div className="vcard-num">
        <div className="lab">Heart rate</div>
        <div className="n">
          {hr}
          <small> bpm</small>
        </div>
      </div>
      <div className="vcard-trace" aria-hidden="true">
        <svg viewBox={`0 0 ${STRIP} 62`} preserveAspectRatio="none">
          <g ref={gRef}>
            <path d={path} />
          </g>
        </svg>
      </div>
      <dl className="vcard-meta">
        <div>
          <dt>Unit</dt>
          <dd>Long-term care</dd>
        </div>
        <div>
          <dt>Next</dt>
          <dd>EMT, Spring 2027</dd>
        </div>
      </dl>
    </aside>
  );
}
