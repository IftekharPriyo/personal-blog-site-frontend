import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/* Text styles for articles live under .mdx-content in globals.css. */

function MdxLink(props: ComponentPropsWithoutRef<"a">) {
  const href = props.href ?? "";

  if (href.startsWith("/")) {
    return <Link href={href} {...props} />;
  }

  if (href.startsWith("#")) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noreferrer" {...props} />;
}

function Callout({ children }: { children?: ReactNode }) {
  return <aside className="mdx-callout">{children}</aside>;
}

/** A short handwritten aside between paragraphs. */
function Note({ children }: { children?: ReactNode }) {
  return <aside className="mdx-note handwritten">{children}</aside>;
}

export const mdxComponents = {
  Callout,
  Note,
  a: MdxLink,
  // The page title is the only h1, so a top-level heading in the text is an h2.
  h1: (props: ComponentPropsWithoutRef<"h2">) => <h2 {...props} />,
  img: ({ alt = "", ...props }: ComponentPropsWithoutRef<"img">) => (
    // Article images are administrator-managed S3 URLs and may use different hosts.
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} alt={alt} loading="lazy" decoding="async" />
  ),
};
