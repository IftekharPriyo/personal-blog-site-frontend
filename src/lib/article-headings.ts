import type { ArticleHeading } from "@/types/post";

interface HtmlNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HtmlNode[];
}

// Some articles use a top-level heading in the text. The page shows it as an h2.
const LEVELS: Record<string, ArticleHeading["level"]> = { h1: 2, h2: 2, h3: 3 };

function getText(node: HtmlNode): string {
  if (node.type === "text") return node.value ?? "";
  return node.children?.map(getText).join("") ?? "";
}

function toSlug(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

/**
 * A rehype plugin that gives every heading an id to link to, and adds it to
 * `headings` for the table of contents.
 */
export function rehypeArticleHeadings({
  headings,
}: {
  headings: ArticleHeading[];
}) {
  return (tree: HtmlNode) => {
    const usedIds = new Set<string>();

    const visit = (node: HtmlNode) => {
      const level = LEVELS[node.tagName ?? ""];
      const text = level ? getText(node).trim() : "";

      if (level && text) {
        const slug = toSlug(text);
        let id = slug;
        for (let count = 2; usedIds.has(id); count += 1) id = `${slug}-${count}`;

        usedIds.add(id);
        node.properties = { ...node.properties, id };
        headings.push({ id, text, level });
        return;
      }

      node.children?.forEach(visit);
    };

    visit(tree);
  };
}
