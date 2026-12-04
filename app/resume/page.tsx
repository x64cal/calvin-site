import fs from "fs";
import path from "path";
import { site, certifications, experience, education, skills } from "@/lib/site";

export const metadata = { title: "Resume" };

export default function Resume() {
  const hasPdf = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  return (
    <>
      <h1>Resume</h1>
      <p className="page-intro">
        {site.role} in {site.location}. Open to ER tech and patient care tech roles.
      </p>
      {hasPdf ? (
        <div className="actions" style={{ marginTop: 0, marginBottom: 48 }}>
          <a className="btn primary" href={`${process.env.NEXT_PUBLIC_BASE_PATH}${site.resumePdf}`}>
            Download PDF
          </a>
        </div>
      ) : null}

      <div className="resume-grid">
        <section>
          <h2 style={{ marginBottom: 12 }}>Experience</h2>
          {experience.map((j) => (
            <div className="job" key={j.title + j.org}>
              <div className="job-top">
                <h3>{j.title}</h3>
                <span>{j.dates}</span>
              </div>
              <span style={{ color: "var(--muted)" }}>{j.org}</span>
              <ul>
                {j.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2 style={{ marginBottom: 12 }}>Certifications</h2>
          {certifications.map((c) => (
            <div className="cert" key={c.name}>
              <div>
                <h3>{c.name}</h3>
                <span>{c.issuer}</span>
              </div>
              <span>{c.date}</span>
            </div>
          ))}
        </section>

        <section>
          <h2 style={{ marginBottom: 12 }}>Education</h2>
          {education.map((e) => (
            <div className="cert" key={e.school}>
              <div>
                <h3>{e.school}</h3>
                <span>{e.detail}</span>
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2 style={{ marginBottom: 20 }}>Skills</h2>
          <div className="skill-cols">
            <div>
              <h3 style={{ marginBottom: 10 }}>Clinical</h3>
              <div className="tags">
                {skills.clinical.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ marginBottom: 10 }}>Tech</h3>
              <div className="tags">
                {skills.tech.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ marginBottom: 10 }}>Reverse engineering</h3>
              <div className="tags">
                {skills.reversing.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
