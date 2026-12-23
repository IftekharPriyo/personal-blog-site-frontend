import "server-only";

import { revalidatePath, revalidateTag } from "next/cache";
import { cache } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/blog/mdx-components";
import { rehypeArticleHeadings } from "@/lib/article-headings";
import { getBackendUrl } from "@/lib/auth";
import { clearCdnCache } from "@/lib/cdn";
import type { ArticleHeading, BlogPagination, BlogPost, BlogPostMeta } from "@/types/post";

interface ApiPost {
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  featured?: boolean;
  content?: string;
  publishedAt: string | null;
  updatedAt: string;
  readingTime: string;
  viewCount?: number;
  loveCount?: number;
  tags: Array<{ name: string }>;
}

export interface BlogPostsPage {
  posts: BlogPostMeta[];
  pagination: BlogPagination;
}

function toPostMeta(post: ApiPost): BlogPostMeta {
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt ?? "",
    date: post.publishedAt ?? post.updatedAt,
    updatedAt: post.updatedAt,
    readingTime: post.readingTime,
    tags: post.tags.map((tag) => tag.name),
    coverImage: post.coverImage,
    featured: post.featured ?? false,
    viewCount: post.viewCount ?? 0,
    loveCount: post.loveCount ?? 0,
  };
}

/** Tag on every cached request for public post data. Saving an article clears it. */
const POSTS_CACHE_TAG = "posts";

/**
 * Cached post data is also refreshed after this many seconds. When several
 * server instances run, saving an article only clears the cache on one of
 * them, so this sets how long the others can show the old version.
 */
const POSTS_REVALIDATE_SECONDS = 300;

const cachedPostsRequest = {
  next: { revalidate: POSTS_REVALIDATE_SECONDS, tags: [POSTS_CACHE_TAG] },
};

/**
 * Shows an admin change to readers right away, not after the cache expires.
 * Saved pages do not keep the tags of the data they fetched, so every page is
 * also cleared by path. Each one is rebuilt on its next visit. Then the CDN
 * in front of the site drops its copies too.
 */
export async function refreshPostPages() {
  revalidateTag(POSTS_CACHE_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  await clearCdnCache();
}

async function fetchPostsPage({
  page = 1,
  limit = 10,
  featured,
}: {
  page?: number;
  limit?: number;
  featured?: boolean;
} = {}): Promise<BlogPostsPage> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (typeof featured === "boolean") {
    params.set("featured", String(featured));
  }

  const response = await fetch(
    `${getBackendUrl()}/api/posts?${params}`,
    cachedPostsRequest,
  );
  if (!response.ok) throw new Error("Unable to load published posts");

  const data = (await response.json()) as {
    posts: ApiPost[];
    pagination: BlogPagination;
  };

  return {
    posts: data.posts.map(toPostMeta),
    pagination: data.pagination,
  };
}

// The backend rejects page sizes above 24.
const MAX_PAGE_SIZE = 24;

export const getPostsPage = cache(fetchPostsPage);

export const getAllPosts = cache(async (): Promise<BlogPostMeta[]> => {
  const firstPage = await fetchPostsPage({ page: 1, limit: MAX_PAGE_SIZE });
  const allPosts = [...firstPage.posts];

  for (let page = 2; page <= firstPage.pagination.totalPages; page += 1) {
    const nextPage = await fetchPostsPage({ page, limit: MAX_PAGE_SIZE });
    allPosts.push(...nextPage.posts);
  }

  return allPosts;
});

export const getAllTags = cache(async () => {
  const response = await fetch(
    `${getBackendUrl()}/api/posts/topics`,
    cachedPostsRequest,
  );
  if (!response.ok) throw new Error("Unable to load published topics");

  const data = (await response.json()) as {
    topics: Array<{ name: string; count: number }>;
  };

  return data.topics;
});

export const getPostBySlug = cache(
  async (slug: string): Promise<BlogPost | null> => {
    const response = await fetch(
      `${getBackendUrl()}/api/posts/${encodeURIComponent(slug)}`,
      cachedPostsRequest,
    );
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Unable to load the published post");

    const data = (await response.json()) as { post: ApiPost };
    if (typeof data.post.content !== "string") return null;

    const headings: ArticleHeading[] = [];
    const mdx = await compileMDX({
      source: data.post.content,
      components: mdxComponents,
      options: {
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            [rehypeArticleHeadings, { headings }],
            [
              rehypePrettyCode,
              {
                theme: { light: "github-light", dark: "github-dark-dimmed" },
                keepBackground: false,
              },
            ],
          ],
        },
      },
    });

    return { ...toPostMeta(data.post), content: mdx.content, headings };
  },
);
