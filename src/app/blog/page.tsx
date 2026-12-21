import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleEntries } from "@/components/blog/article-entries";
import { BlogPagination } from "@/components/blog/blog-pagination";
import { BlogTopicList } from "@/components/blog/blog-topic-list";
import { NotebookPage } from "@/components/shared/notebook-page";
import { siteConfig } from "@/config/site";
import { getAllTags, getPostsPage } from "@/lib/blog";

const blogUrl = `${siteConfig.url}/blog`;
const blogDescription =
  "Technical notes by Iftekhar Priyo about software engineering, cloud, DevOps, and cybersecurity.";
const archivePageSize = 6;

type BlogPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

function parsePage(searchParams: { page?: string | string[] }) {
  const rawPage = Array.isArray(searchParams.page)
    ? searchParams.page[0]
    : searchParams.page;

  if (!rawPage) return 1;

  const page = Number(rawPage);
  return Number.isInteger(page) && page > 0 ? page : null;
}

function getBlogPageUrl(page: number) {
  return page === 1 ? blogUrl : `${blogUrl}?page=${page}`;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const page = parsePage(await searchParams) ?? 1;
  const title =
    page === 1
      ? "Software Engineering, Cloud & Security Blog"
      : `Software Engineering, Cloud & Security Blog - Page ${page}`;
  const url = getBlogPageUrl(page);

  return {
    title,
    description: blogDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.author.name}`,
      description: blogDescription,
      type: "website",
      url,
      siteName: siteConfig.name,
    },
  };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const page = parsePage(await searchParams);

  if (!page) {
    notFound();
  }

  const [{ posts, pagination }, topics] = await Promise.all([
    getPostsPage({ page, limit: archivePageSize }),
    getAllTags(),
  ]);

  if (pagination.totalItems > 0 && posts.length === 0) {
    notFound();
  }

  return (
    <NotebookPage>
      <header>
        <h1 className="page-title">All notes</h1>
        <p className="mt-5 max-w-[56ch]">
          Practical notes from software engineering, cloud, DevOps, and security
          work, newest first.
        </p>
        <BlogTopicList topics={topics} />
      </header>
      <div className="mt-12">
        {posts.length > 0 ? (
          <>
            <ArticleEntries posts={posts} headingLevel="h2" />
            <BlogPagination pagination={pagination} />
          </>
        ) : (
          <p>No articles yet. The first one is on its way.</p>
        )}
      </div>
    </NotebookPage>
  );
}
