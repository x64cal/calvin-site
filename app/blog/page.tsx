import { getEntries } from "@/lib/content";
import EntryList from "@/components/EntryList";

export const metadata = { title: "Notes" };

export default function Blog() {
  return (
    <>
      <h1>Notes</h1>
      <p className="page-intro">Short write-ups on what I'm learning on the floor, in class, and at the keyboard.</p>
      <EntryList entries={getEntries("blog")} base="/blog" />
    </>
  );
}
