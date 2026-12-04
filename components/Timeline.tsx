import { Entry, formatDate } from "@/lib/content";

const label: Record<string, string> = {
  done: "Done",
  "in progress": "In progress",
  planned: "Planned",
};

// Milestones show oldest at the bottom, newest and upcoming at the top.
export default function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="timeline">
      {entries.map((m) => (
        <li key={m.slug} data-status={m.status || "done"}>
          <span className="marker" aria-hidden="true" />
          <div className="when">
            <time dateTime={m.date}>{formatDate(m.date)}</time>
            <span className="state">{label[m.status || "done"]}</span>
          </div>
          <h3>{m.title}</h3>
          {m.summary ? <p>{m.summary}</p> : null}
        </li>
      ))}
    </ol>
  );
}
