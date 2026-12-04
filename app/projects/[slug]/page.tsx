import { notFound } from "next/navigation";
import { getEntries, getEntry } from "@/lib/content";
import Article from "@/components/Article";

export function generateStaticParams() {
  return getEntries("projects").map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  return { title: getEntry("projects", params.slug)?.title ?? "Project" };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const entry = getEntry("projects", params.slug);
  if (!entry) notFound();
  return <Article entry={entry} backHref="/projects/" backLabel="All projects" />;
}
