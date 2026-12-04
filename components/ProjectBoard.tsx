import Link from "next/link";
import { Entry, formatDate } from "@/lib/content";

// Projects shown like an ER tracking board: one row per "room".
// Set `type: clinical` or `type: tech` and a `status` in each project's front matter.

const statusLabel: Record<string, string> = {
  active: "Active",
  shipped: "Shipped",
  paused: "On hold",
  idea: "Idea",
};

export default function ProjectBoard({ entries, title = "Project board" }: { entries: Entry[]; title?: string }) {
  if (entries.length === 0) {
    return <p className="page-intro">No projects yet. Add a markdown file to /content/projects to put one on the board.</p>;
  }
  const active = entries.filter((e) => (e.status || "active") === "active").length;
  return (
    <div className="board">
      <div className="board-head">
        <span>{title}</span>
        <span>
          {entries.length} on board, {active} active
        </span>
      </div>
      <div className="board-cols" aria-hidden="true">
        <span>Rm</span>
        <span>Project</span>
        <span>Type</span>
        <span>Status</span>
        <span>Since</span>
      </div>
      <ol className="board-rows">
        {entries.map((e, i) => {
          const status = e.status || "active";
          const type = e.type || "tech";
          return (
            <li key={e.slug}>
              <Link className="board-row" href={`/projects/${e.slug}/`}>
                <span className="board-rm">{String(i + 1).padStart(2, "0")}</span>
                <span className="board-main">
                  <strong>{e.title}</strong>
                  {e.summary ? <span className="board-sum">{e.summary}</span> : null}
                </span>
                <span className={`board-type t-${type}`}>{type === "clinical" ? "Clinical" : "Tech"}</span>
                <span className={`board-status s-${status}`}>
                  <span className="pip" aria-hidden="true" />
                  {statusLabel[status] || status}
                </span>
                <span className="board-since">
                  <time dateTime={e.date}>{formatDate(e.date)}</time>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
