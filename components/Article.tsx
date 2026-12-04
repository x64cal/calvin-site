import Link from "next/link";
import { Entry, formatDate, toHtml } from "@/lib/content";

export default async function Article({ entry, backHref, backLabel }: { entry: Entry; backHref: string; backLabel: string }) {
  const body = await toHtml(entry.body);
  return (
    <article className="article">
      <Link className="back" href={backHref}>
        {backLabel}
      </Link>
      <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}>{entry.title}</h1>
      <p className="meta">
        <time dateTime={entry.date}>{formatDate(entry.date, true)}</time>
        {entry.link ? (
          <>
            {", "}
            <a href={entry.link}>project link</a>
          </>
        ) : null}
      </p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: body }} />
    </article>
  );
}
