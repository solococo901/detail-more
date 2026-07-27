import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectRecordPage from "@/components/ProjectRecordPage";
import { getProjectBySlug, getProjectsByStatus } from "@/data/projects";

export function generateStaticParams() {
  return getProjectsByStatus("active")
    .filter((project) => project.slug !== "el-pino-realm")
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return project
    ? { title: `${project.name} | CityHouseMore`, description: `Phạm vi CityHouseMore thực hiện tại dự án ${project.name}.` }
    : {};
}

export default async function ActiveProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.status !== "active" || project.slug === "el-pino-realm") notFound();
  return <ProjectRecordPage project={project} />;
}
