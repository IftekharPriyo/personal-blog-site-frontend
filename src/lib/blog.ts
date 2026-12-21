import "server-only";

import { cache } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/blog/mdx-components";
import { getBackendUrl } from "@/lib/auth";
import type { BlogPagination, BlogPost, BlogPostMeta } from "@/types/post";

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

  const response = await fetch(`${getBackendUrl()}/api/posts?${params}`, {
    cache: "no-store",
  });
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

export const getFeaturedPost = cache(async () => {
  const page = await fetchPostsPage({ page: 1, limit: 1, featured: true });
  return page.posts[0] ?? null;
});

export const getLatestPosts = cache(async (limit = 3) => {
  const page = await fetchPostsPage({ page: 1, limit: limit + 1 });
  const posts = page.posts;
  const featuredPost = await getFeaturedPost();
  const postsWithoutFeatured = featuredPost
    ? posts.filter((post) => post.slug !== featuredPost.slug)
    : posts;
  const candidates = postsWithoutFeatured.length > 0 ? postsWithoutFeatured : posts;

  return candidates.slice(0, limit);
});

export const getAllTags = cache(async () => {
  const response = await fetch(`${getBackendUrl()}/api/posts/topics`, {
    cache: "no-store",
  });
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
      { cache: "no-store" },
    );
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Unable to load the published post");

    const data = (await response.json()) as { post: ApiPost };
    if (typeof data.post.content !== "string") return null;

    const mdx = await compileMDX({
      source: data.post.content,
      components: mdxComponents,
      options: {
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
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

    return { ...toPostMeta(data.post), content: mdx.content };
  },
);
