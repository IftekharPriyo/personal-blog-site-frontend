import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArticleContents,
  ArticleContentsMenu,
} from "@/components/blog/article-contents";
import { ArticleShare } from "@/components/blog/article-share";
import { PostEngagement } from "@/components/blog/post-engagement";
import { JsonLd } from "@/components/shared/json-ld";
import { NotebookPage } from "@/components/shared/notebook-page";
import { notebookNotes } from "@/config/notebook";
import { siteConfig } from "@/config/site";
import { getPostBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/format-date";

/** A shorter article is easy to scan without a table of contents. */
const MIN_CONTENTS_HEADINGS = 3;

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

function getArticleUrl(slug: string) {
  return new URL(`/blog/${encodeURIComponent(slug)}`, siteConfig.url).toString();
}

function getCoverImageUrl(coverImage: string) {
  return new URL(coverImage, siteConfig.url).toString();
}

/** Build each article on its first visit, then serve it from the cache. */
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const articleUrl = getArticleUrl(post.slug);
  const coverImage = post.coverImage
    ? {
        url: getCoverImageUrl(post.coverImage),
        alt: `Cover image for ${post.title}`,
      }
    : null;

  return {
    title,
    description,
    authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
    alternates: { canonical: articleUrl },
    openGraph: {
      title,
      description,
      type: "article",
      url: articleUrl,
      siteName: siteConfig.name,
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [siteConfig.author.url],
      tags: post.tags,
      images: coverImage ? [coverImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: coverImage ? [coverImage.url] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleUrl = getArticleUrl(post.slug);
  const coverImageUrl = post.coverImage
    ? getCoverImageUrl(post.coverImage)
    : undefined;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        url: articleUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
        image: coverImageUrl ? [coverImageUrl] : undefined,
        datePublished: post.date,
        dateModified: post.updatedAt,
        inLanguage: "en",
        isAccessibleForFree: true,
        keywords: post.tags.join(", "),
        author: {
          "@type": "Person",
          "@id": `${siteConfig.url}/#person`,
          name: siteConfig.author.name,
          url: siteConfig.author.url,
        },
        publisher: { "@id": `${siteConfig.url}/#person` },
        isPartOf: {
          "@type": "Blog",
          "@id": `${siteConfig.url}/blog#blog`,
          name: siteConfig.name,
          url: `${siteConfig.url}/blog`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteConfig.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  const note = notebookNotes[post.slug];
  const hasContents = post.headings.length >= MIN_CONTENTS_HEADINGS;

  return (
    <NotebookPage>
      <JsonLd data={articleJsonLd} />
      <article className="notebook-sheet notebook-ruled">
        <div className="notebook-margin mb-6">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>{post.readingTime}</span>
          <span>
            By{" "}
            <Link href="/about" rel="author" className="text-link">
              {siteConfig.author.name}
            </Link>
          </span>
        </div>

        <div className="notebook-main min-w-0">
          <header>
            <h1 className="page-title">{post.title}</h1>
            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            {note ? (
              <p className="handwritten mt-5 lg:hidden">{note}</p>
            ) : null}
          </header>
          {post.coverImage ? (
            // Cover URLs are managed by the administrator and may use different hosts.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.coverImage}
              alt=""
              className="mt-10 h-auto w-full border border-border"
            />
          ) : null}
          {hasContents ? (
            <div className="mt-10 lg:hidden">
              <ArticleContentsMenu headings={post.headings} />
            </div>
          ) : null}
          <div className="mdx-content mt-12">{post.content}</div>

          <footer className="mt-16 space-y-6 border-t border-border pt-6">
            <PostEngagement
              initialLoveCount={post.loveCount}
              initialViewCount={post.viewCount}
              slug={post.slug}
            />
            <ArticleShare
              description={post.excerpt}
              title={post.title}
              url={articleUrl}
            />
            {post.tags.length > 0 ? (
              <p className="text-[0.9375rem] text-muted-foreground">
                Filed under {post.tags.join(", ")}
              </p>
            ) : null}
            <Link
              href="/blog"
              className="text-link inline-flex min-h-11 items-center"
            >
              Browse all articles
            </Link>
          </footer>
        </div>

        <div className="hidden lg:block">
          {note ? <p className="handwritten mb-10 pt-3">{note}</p> : null}
          {hasContents ? <ArticleContents headings={post.headings} /> : null}
        </div>
      </article>
    </NotebookPage>
  );
}
