import type { Project } from "@/types/project";

interface ProjectStatusBadgeProps {
  status: Project["status"];
}

export function ProjectStatusBadge({ status }: ProjectStatusBadgeProps) {
  if (status !== "Live") return <span>{status}</span>;

  return (
    <span className="inline-flex items-center gap-2 font-semibold text-live">
      <span className="live-dot" aria-hidden="true" />
      Live
    </span>
  );
}
