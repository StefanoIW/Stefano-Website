import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/project-detail-page";
import { getPortfolioData } from "@/lib/github";
import { getAllProjectDetails, getProjectBySlug } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const data = await getPortfolioData();

  return getAllProjectDetails(data).map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPortfolioData();
  const project = getProjectBySlug(data, slug);

  if (!project) {
    return {
      title: "Project Not Found | Stefano Indra Wibowo",
    };
  }

  return {
    title: `${project.name} | Stefano Indra Wibowo`,
    description: project.description.id,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const data = await getPortfolioData();
  const project = getProjectBySlug(data, slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}
