import { about } from "@/lib/site";

export const metadata = { title: "About" };

export default function About() {
  return (
    <article className="article">
      <h1 style={{ fontSize: "clamp(2.2rem, 6vw, 3.4rem)" }}>About</h1>
      <p className="about-lead">{about.lead}</p>
      <div className="prose">
        {about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}
