import type { Metadata } from "next";
import Link from "next/link";
import { WhatIDoSketch } from "@/components/home/what-i-do-sketch";
import { Container } from "@/components/shared/container";
import { notebookNotes } from "@/config/notebook";
import { siteConfig } from "@/config/site";
import { getPostsPage } from "@/lib/blog";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

const HOME_ARTICLE_LIMIT = 6;
const dateFormatter = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export default async function Home() {
  const [{ posts }, projects] = await Promise.all([
    getPostsPage({ page: 1, limit: HOME_ARTICLE_LIMIT }),
    getProjects(),
  ]);

  return (
    <div data-design="notebook">
      <Container className="py-12 sm:py-18">
        <header className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <div>
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.08]">
              Tech <mark className="highlight">doesn’t have to</mark> be
              complicated.
            </h1>
            <p className="mt-7 max-w-[52ch]">
              I’m {siteConfig.author.name}, a software engineer studying
              cybersecurity. This is my notebook: what I learn while building
              real projects, written up so it takes you minutes instead of days.
            </p>
          </div>
          <WhatIDoSketch />
        </header>

        <section className="mt-20 sm:mt-24" aria-labelledby="articles">
          <h2 id="articles" className="notebook-heading">
            Latest notes
          </h2>
          {posts.length > 0 ? (
            <ul className="notebook-list">
              {posts.map((post) => {
                const note = notebookNotes[post.slug];

                return (
                  <li key={post.slug} className="notebook-entry">
                    <p className="notebook-margin">
                      <time dateTime={post.date}>
                        {dateFormatter.format(new Date(post.date))}
                      </time>
                      <span>{post.readingTime}</span>
                    </p>
                    <div className="notebook-main">
                      <h3 className="text-2xl font-bold leading-snug">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-3 max-w-[58ch]">
                        {post.excerpt}
                      </p>
                    </div>
                    {note ? <p className="notebook-note">{note}</p> : null}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>No articles yet. The first one is on its way.</p>
          )}
          <Link href="/blog" className="notebook-more">
            Browse all articles
          </Link>
        </section>

        <section className="mt-20 sm:mt-24" aria-labelledby="projects">
          <h2 id="projects" className="notebook-heading">
            Things I’m building
          </h2>
          <ul className="notebook-list">
            {projects.map((project) => (
              <li key={project.slug} className="notebook-entry">
                <p className="notebook-margin">
                  <span
                    className={
                      project.status === "Live"
                        ? "font-semibold text-live"
                        : undefined
                    }
                  >
                    {project.status}
                  </span>
                </p>
                <div className="notebook-main">
                  <h3 className="text-xl font-bold leading-snug">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1 max-w-[58ch]">{project.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}
