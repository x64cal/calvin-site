import { site } from "@/lib/site";

// Hospital-style ID badge. Edit the lines below as your role changes.
export default function Badge() {
  const initials = site.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <div className="badge" aria-label={`ID badge for ${site.name}`}>
      <div className="badge-clip" aria-hidden="true" />
      <div className="badge-top">
        <span>Staff</span>
        <span>NOC</span>
      </div>
      <div className="badge-photo" aria-hidden="true">
        {initials}
      </div>
      <p className="badge-name">{site.name}</p>
      <p className="badge-role">Certified Nursing Assistant</p>
      <dl className="badge-meta">
        <div>
          <dt>Unit</dt>
          <dd>Long-term care</dd>
        </div>
        <div>
          <dt>Next</dt>
          <dd>EMT, Spring 2027</dd>
        </div>
      </dl>
      <div className="badge-code" aria-hidden="true" />
    </div>
  );
}
