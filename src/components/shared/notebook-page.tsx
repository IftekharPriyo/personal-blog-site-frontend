import type { ReactNode } from "react";
import { Container } from "@/components/shared/container";

interface NotebookPageProps {
  children: ReactNode;
}

/** The frame every public page uses: page width, spacing and reading size. */
export function NotebookPage({ children }: NotebookPageProps) {
  return <Container className="notebook py-12 sm:py-18">{children}</Container>;
}
