import Link from "next/link";
import { Entry, formatDate } from "@/lib/content";

export default function EntryList({ entries, base }: { entries: Entry[]; base: string }) {
  if (entries.length === 0) {
    return <p className="page-intro">Nothing here yet. Add a markdown file to /content{base} to publish one.</p>;
  }
  return (
    <ul className="entries">
      {entries.map((e) => (
        <li key={e.slug}>
          <Link className="entry" href={`${base}/${e.slug}/`}>
            <time dateTime={e.date}>{formatDate(e.date)}</time>
            <div>
              <h3>{e.title}</h3>
              {e.summary ? <p>{e.summary}</p> : null}
              {e.tags && e.tags.length ? (
                <div className="tags">
                  {e.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
