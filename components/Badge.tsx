import { site } from "@/lib/site";

// Patient-monitor vitals card. Stands in for a hospital ID badge: same job
// (who I am, at a glance) in the language of the gear at the bedside.
export default function Badge() {
  return (
    <aside className="vcard" aria-label={`Status card for ${site.name}`}>
      <div className="vcard-top">
        <span>ST. JOSEPH · NOC</span>
        <b>● LIVE</b>
      </div>
      <div className="vcard-num">
        <div className="lab">Heart rate</div>
        <div className="n">
          72<small> bpm</small>
        </div>
      </div>
      <div className="vcard-trace" aria-hidden="true">
        <svg viewBox="0 0 268 62" preserveAspectRatio="none">
          <path d="M0 34 H60 l6 0 l5 -20 l6 38 l5 -18 H150 l6 0 l5 -20 l6 38 l5 -18 H268" />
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
