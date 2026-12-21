import type { SimpleIcon } from "simple-icons";
import {
  siApollographql,
  siDocker,
  siExpress,
  siGit,
  siGithubactions,
  siGooglecloud,
  siGrafana,
  siGraphql,
  siGnubash,
  siJavascript,
  siLinux,
  siMysql,
  siNeon,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPrisma,
  siPrometheus,
  siPython,
  siReact,
  siRust,
  siSplunk,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siWireshark,
} from "simple-icons";

interface StackItem {
  name: string;
  icon?: SimpleIcon;
  iconSrc?: string;
}

const techStack: Array<{ name: string; items: StackItem[] }> = [
  {
    name: "Languages",
    items: [
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "Python", icon: siPython },
      { name: "Rust", icon: siRust },
      { name: "Bash", icon: siGnubash },
    ],
  },
  {
    name: "Frontend",
    items: [
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "React Native", icon: siReact },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Apollo Client", icon: siApollographql },
      { name: "SEO", icon: siGooglecloud },
    ],
  },
  {
    name: "Backend",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "NestJS", icon: siNestjs },
      { name: "GraphQL", icon: siGraphql },
      { name: "Apollo Server", icon: siApollographql },
      { name: "REST APIs", icon: siNodedotjs },
      { name: "gRPC", iconSrc: "/tech-icons/grpc.svg" },
    ],
  },
  {
    name: "Databases",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "MySQL", icon: siMysql },
      { name: "Prisma ORM", icon: siPrisma },
      { name: "Neon", icon: siNeon },
    ],
  },
  {
    name: "Cloud & DevOps",
    items: [
      { name: "AWS", iconSrc: "/tech-icons/aws.svg" },
      { name: "Google Cloud Platform", icon: siGooglecloud },
      { name: "Terraform", icon: siTerraform },
      { name: "GitHub Actions", icon: siGithubactions },
      { name: "Prometheus", icon: siPrometheus },
      { name: "Grafana", icon: siGrafana },
    ],
  },
  {
    name: "Security",
    items: [
      { name: "Wireshark", icon: siWireshark },
      { name: "Splunk", icon: siSplunk },
    ],
  },
  {
    name: "Additional",
    items: [
      { name: "Git", icon: siGit },
      { name: "Docker", icon: siDocker },
      { name: "Linux", icon: siLinux },
      { name: "LLM Integration", icon: siOllama },
      { name: "DevSecOps learning", iconSrc: "/tech-icons/aws.svg" },
    ],
  },
];

/** Every icon is drawn in the pen color, so brand colors don't compete. */
function StackIcon({ item }: { item: StackItem }) {
  if (item.icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0">
        <path fill="currentColor" d={item.icon.path} />
      </svg>
    );
  }

  return (
    <span
      aria-hidden="true"
      className="block size-5 bg-current"
      style={{ mask: `url(${item.iconSrc}) center / contain no-repeat` }}
    />
  );
}

export function TechStack() {
  return (
    <ul className="notebook-ruled">
      {techStack.map((group) => (
        <li key={group.name} className="notebook-entry">
          <h3 className="notebook-margin font-sans font-semibold">
            {group.name}
          </h3>
          <ul className="notebook-main flex flex-wrap gap-x-7 gap-y-2.5 lg:col-span-2">
            {group.items.map((item) => (
              <li key={item.name} className="flex items-center gap-2.5">
                <span className="text-primary">
                  <StackIcon item={item} />
                </span>
                {item.name}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
