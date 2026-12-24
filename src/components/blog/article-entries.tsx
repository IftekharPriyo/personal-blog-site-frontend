import Link from "next/link";
import { notebookNotes } from "@/config/notebook";
import { formatDate } from "@/lib/format-date";
import type { BlogPostMeta } from "@/types/post";

interface ArticleEntriesProps {
  posts: BlogPostMeta[];
  headingLevel: "h2" | "h3";
}

export function ArticleEntries({
  posts,
  headingLevel: Heading,
}: ArticleEntriesProps) {
  return (
    <ul className="notebook-ruled">
      {posts.map((post) => {
        const note = notebookNotes[post.slug];

        return (
          <li key={post.slug} className="notebook-entry">
            <p className="notebook-margin">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingTime}</span>
            </p>
            <div className="notebook-main">
              <Heading className="text-2xl leading-snug">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </Heading>
              <p className="mt-2 line-clamp-3 max-w-[58ch]">{post.excerpt}</p>
            </div>
            {note ? <p className="notebook-side handwritten">{note}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}
