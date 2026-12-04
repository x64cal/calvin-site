import { getEntries } from "@/lib/content";
import ProjectBoard from "@/components/ProjectBoard";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <h1>Projects</h1>
      <p className="page-intro">Things I've built, in tech and in healthcare.</p>
      <ProjectBoard entries={getEntries("projects")} title="All projects" />
    </>
  );
}
