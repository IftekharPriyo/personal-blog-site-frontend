"use client";

import { useEffect } from "react";
import { NotebookPage } from "@/components/shared/notebook-page";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}

export default function ErrorPage({ error, unstable_retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <NotebookPage>
      <h1 className="page-title">This page couldn’t load</h1>
      <p className="mt-5 max-w-[56ch]">
        The server that stores the articles didn’t answer. Wait a moment, then
        try again.
      </p>
      <Button
        type="button"
        className="mt-6 h-11 px-5 text-base"
        onClick={() => unstable_retry()}
      >
        Try again
      </Button>
    </NotebookPage>
  );
}
