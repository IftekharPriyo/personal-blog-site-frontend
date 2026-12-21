import type { Metadata } from "next";
import Link from "next/link";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import { NotebookPage } from "@/components/shared/notebook-page";
import { siteConfig } from "@/config/site";
import { getProjects } from "@/lib/projects";

const projectsUrl = `${siteConfig.url}/projects`;
const projectsDescription =
  "Projects and products by Iftekhar Priyo, including full-stack apps, cloud utilities, and security learning experiments.";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsDescription,
  alternates: { canonical: projectsUrl },
  openGraph: {
    title: `Projects | ${siteConfig.author.name}`,
    description: projectsDescription,
    type: "website",
    url: projectsUrl,
    siteName: siteConfig.name,
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <NotebookPage>
      <header>
        <h1 className="page-title">Things I’m building</h1>
        <p className="mt-5 max-w-[56ch]">
          A small collection of products, experiments, and engineering systems I
          am shaping while learning cloud, DevOps, software architecture, and
          security.
        </p>
      </header>

      <ul className="notebook-ruled mt-12">
        {projects.map((project) => (
          <li key={project.slug} className="notebook-entry">
            <div className="notebook-margin">
              <ProjectStatusBadge status={project.status} />
              <span>{project.year}</span>
            </div>
            <div className="notebook-main">
              <h2 className="text-2xl leading-snug">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p className="mt-2 max-w-[58ch]">{project.summary}</p>
              <p className="mt-2 text-[0.9375rem] text-muted-foreground">
                {project.productType}, built with{" "}
                {project.stack.slice(0, 4).join(", ")}
              </p>
            </div>
            <div className="notebook-side">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.logo} alt="" className="size-20 rounded-[22%] lg:size-24" />
            </div>
          </li>
        ))}
      </ul>
    </NotebookPage>
  );
}
