import type { Metadata } from "next";
import { ProjectsArchive } from "@/components/projects-archive";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Complete catalog of 10 real shipped web apps, UMKM information systems, native Android applications, and developer tools built by Rifa Zam Zami.",
};

export default function ProjectsPage() {
  return <ProjectsArchive />;
}
