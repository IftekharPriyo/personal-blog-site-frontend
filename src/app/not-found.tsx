import Link from "next/link";
import { NotebookPage } from "@/components/shared/notebook-page";

export default function NotFound() {
  return (
    <NotebookPage>
      <h1 className="page-title">This page isn’t in the notebook</h1>
      <p className="mt-5 max-w-[56ch]">
        The link may be old, or the address may have a typo.
      </p>
      <Link
        href="/blog"
        className="text-link mt-4 inline-flex min-h-11 items-center"
      >
        Browse all articles
      </Link>
    </NotebookPage>
  );
}
