import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { PROJECTS } from "@/data/projects";
import { getAdjacentProjects, getProjectBySlug } from "@/lib/project-filter";

export const dynamicParams = false;

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project case study was not found.",
    };
  }

  return {
    title: project.title,
    description: project.summary.en,
    openGraph: {
      title: `${project.title} | Rifa Zam Zami`,
      description: project.summary.en,
      images: [
        {
          url: project.image,
          width: 1440,
          height: 900,
          alt: project.imageAlt.en,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const adjacent = getAdjacentProjects(slug);

  if (!project || !adjacent) {
    notFound();
  }

  return (
    <ProjectCaseStudy
      project={project}
      prev={adjacent.prev}
      next={adjacent.next}
    />
  );
}
