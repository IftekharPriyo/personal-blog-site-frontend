export interface BlogPostMeta {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  updatedAt: string;
  readingTime: string;
  tags: string[];
  coverImage?: string | null;
  featured: boolean;
  viewCount: number;
  loveCount: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface BlogPagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost extends BlogPostMeta {
  headings: ArticleHeading[];
  content: React.ReactNode;
}
