import { getEntries } from "@/lib/content";
import Timeline from "@/components/Timeline";

export const metadata = { title: "Milestones" };

export default function Milestones() {
  return (
    <>
      <h1>Milestones</h1>
      <p className="page-intro">Certifications, jobs, and school, from what's next down to where it started.</p>
      <Timeline entries={getEntries("milestones")} />
    </>
  );
}
