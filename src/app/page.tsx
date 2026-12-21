import type { Metadata } from "next";
import Link from "next/link";
import { ArticleEntries } from "@/components/blog/article-entries";
import { WhatIDoSketch } from "@/components/home/what-i-do-sketch";
import { SectionScroll } from "@/components/layout/section-scroll";
import { NotebookPage } from "@/components/shared/notebook-page";
import { siteConfig } from "@/config/site";
import { getPostsPage } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

const HOME_ARTICLE_LIMIT = 3;

export default async function Home() {
  const { posts } = await getPostsPage({ page: 1, limit: HOME_ARTICLE_LIMIT });

  return (
    <NotebookPage>
      <SectionScroll />
      <header data-scroll-section className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.08]">
            Tech doesn’t have to be{" "}
            <mark className="highlight">complicated.</mark>
          </h1>
          <p className="mt-7 max-w-[52ch]">
            I’m {siteConfig.author.name}, a software engineer studying
            cybersecurity. This is my notebook. I write about security practices
            and what I learn while building real projects, so it takes you
            minutes instead of days.
          </p>
        </div>
        <WhatIDoSketch />
      </header>

      <section data-scroll-section className="mt-20 sm:mt-24" aria-labelledby="articles">
        <h2 id="articles" className="notebook-heading mb-6">
          Latest notes
        </h2>
        {posts.length > 0 ? (
          <ArticleEntries posts={posts} headingLevel="h3" />
        ) : (
          <p>No articles yet. The first one is on its way.</p>
        )}
        <Link
          href="/blog"
          className="text-link mt-3 inline-flex min-h-11 items-center"
        >
          Browse all articles
        </Link>
      </section>
    </NotebookPage>
  );
}
