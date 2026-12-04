import { notFound } from "next/navigation";
import { getEntries, getEntry } from "@/lib/content";
import Article from "@/components/Article";

export function generateStaticParams() {
  return getEntries("blog").map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: getEntry("blog", params.slug)?.title ?? "Note" };
}

export default function NotePage({ params }: { params: { slug: string } }) {
  const entry = getEntry("blog", params.slug);
  if (!entry) notFound();
  return <Article entry={entry} backHref="/blog/" backLabel="All notes" />;
}
