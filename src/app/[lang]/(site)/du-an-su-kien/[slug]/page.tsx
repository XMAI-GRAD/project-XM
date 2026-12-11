import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjects, projectSlugs } from "@/content";
import { ProjectDetail } from "@/features/projects/project-detail";
import { getLocale, pageMetadata } from "@/i18n/server";

// The page awaits `params` outside <Suspense>, so a client navigation here blocks on
// the server (as v1's point pages did). Fine for prerendered pages, and an unknown
// slug stays a real 404: notFound() under Suspense would answer 200 once streaming.
export const instant = false;

/** Every project and event, generated at build. */
export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

/** The project named in the URL, if it is one. */
const projectOf = (slug: string) =>
  projectSlugs.has(slug) ? getProject(slug) : undefined;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/du-an-su-kien/[slug]">): Promise<Metadata> {
  const project = projectOf((await params).slug);
  if (!project) notFound();
  return pageMetadata(
    await getLocale(),
    `/du-an-su-kien/${project.slug}`,
    project.title,
  );
}

/** A project or event; an unknown slug is a 404. */
export default async function Page({
  params,
}: PageProps<"/[lang]/du-an-su-kien/[slug]">) {
  const project = projectOf((await params).slug);
  if (!project) notFound();
  return <ProjectDetail lang={await getLocale()} project={project} />;
}
