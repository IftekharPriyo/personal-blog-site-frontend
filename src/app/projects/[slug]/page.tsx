import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleShare } from "@/components/blog/article-share";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import { NotebookPage } from "@/components/shared/notebook-page";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function isExternalHref(href: string) {
  return /^[a-z][a-z0-9+.-]*:/i.test(href);
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const projectUrl = `${siteConfig.url}/projects/${project.slug}`;
  const projectImageUrl = `${siteConfig.url}${project.logo}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: projectUrl },
    openGraph: {
      title: `${project.title} | ${siteConfig.author.name}`,
      description: project.summary,
      type: "article",
      url: projectUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: projectImageUrl,
          alt: `${project.title} project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.author.name}`,
      description: project.summary,
      images: [projectImageUrl],
    },
  };
}

/** Project text marks file and command names with backticks. */
function withInlineCode(text: string) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="whitespace-nowrap rounded-sm bg-muted px-1 text-[0.88em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const projectUrl = `${siteConfig.url}/projects/${project.slug}`;

  const sections = [
    { title: "What it is", text: project.description },
    { title: "Why I built it", text: project.whyItExists },
    { title: "How it’s put together", text: project.architecture },
  ];
  const actionClassName = cn(
    buttonVariants({ variant: "default" }),
    "h-11 px-5 text-base",
  );

  return (
    <NotebookPage>
      <article className="notebook-sheet notebook-ruled">
        <div className="notebook-margin mb-6">
          <ProjectStatusBadge status={project.status} />
          <span>{project.year}</span>
          <span>{project.productType}</span>
        </div>

        <div className="notebook-main min-w-0">
          <header>
            <h1 className="page-title">{project.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.liveLink ? (
                isExternalHref(project.liveLink.href) ? (
                  <a
                    href={project.liveLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className={actionClassName}
                  >
                    {project.liveLink.label}
                  </a>
                ) : (
                  <Link
                    href={project.liveLink.href}
                    className={actionClassName}
                  >
                    {project.liveLink.label}
                  </Link>
                )
              ) : null}
              {project.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link inline-flex min-h-11 items-center"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </header>

          {sections.map((section) => (
            <section key={section.title} className="mt-14">
              <h2 className="text-[1.75rem] leading-tight">{section.title}</h2>
              <p className="mt-3">{withInlineCode(section.text)}</p>
            </section>
          ))}

          <section className="mt-14">
            <h2 className="text-[1.75rem] leading-tight">Highlights</h2>
            <ul className="mt-4 list-disc space-y-3 pl-6 marker:text-primary">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </section>

          <section className="mt-14">
            <h2 className="text-[1.75rem] leading-tight">Built with</h2>
            <p className="mt-3">{project.stack.join(", ")}</p>
          </section>

          <footer className="mt-16 space-y-4 border-t border-border pt-6">
            <ArticleShare
              description={project.summary}
              heading="Share this project"
              title={project.title}
              url={projectUrl}
            />
            <Link
              href="/projects"
              className="text-link inline-flex min-h-11 items-center"
            >
              See all projects
            </Link>
          </footer>
        </div>

        <div className="hidden lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.logo} alt="" className="size-40 rounded-[22%]" />
        </div>
      </article>
    </NotebookPage>
  );
}
