"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  Boxes,
  ChevronDown,
  Cloud,
  Download,
  FileText,
  GraduationCap,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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
import { SocialLinks } from "@/components/about/social-links";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "about", label: "About", icon: Sparkles },
  { id: "career", label: "Career", icon: BriefcaseBusiness },
  { id: "education", label: "Education & Certs", icon: GraduationCap },
  { id: "stack", label: "Tech Stack", icon: Layers3 },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "currently", label: "Currently", icon: Cloud },
] as const;

const careerTimeline = [
  {
    title: "Senior Frontend Developer",
    meta: "Fleet Simplify / Kenya / Remote / Part-time / Aug 2026 - Nov 2026",
    description:
      "Built new features for internal dashboards and management systems that help teams organise and track day-to-day operations, turning managerial needs into clear dashboard views while working remotely with the team in Kenya.",
  },
  {
    title: "Software Engineer",
    meta: "Younode, Inc. / Sapporo, Japan / Remote / Oct 2021 - Mar 2026",
    description:
      "Developed and maintained production frontend and backend features for music, content-management, chatbot, and administrative platforms serving Japanese and international clients.",
  },
  {
    title: "Software Engineer Intern",
    meta: "Younode, Inc. / Sapporo, Japan / Remote / Mar 2021 - Sep 2021",
    description:
      "Contributed to the Pulp music social-networking product while building production engineering, Git workflow, testing, bug-fixing, and remote collaboration skills.",
  },
];

const educationTimeline = [
  {
    title: "Master of Cybersecurity",
    meta: "Universiti Teknologi Malaysia / Johor Bahru, Malaysia / Oct 2026 - Present",
    description:
      "Deepening my knowledge of cybersecurity, cryptography, cloud security, and security-minded engineering.",
    current: true,
  },
  {
    title: "BSc in Computer Science and Engineering",
    meta: "North South University / Dhaka, Bangladesh / 2017 - 2022",
    description:
      "Built the computer science foundation behind my professional software engineering work.",
  },
];

const certifications = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    meta: "Amazon Web Services",
    description:
      "Covers designing secure, resilient, high-performing, and cost-optimized architectures on AWS.",
    credential: {
      validationNumber: "b4fdfe115dfb47039b4944219fb0c298",
      url: "https://aws.amazon.com/verification",
      linkLabel: "Verify with AWS",
    },
  },
  {
    title: "Introduction to Critical Infrastructure Protection (ICIP)",
    meta: "OPSWAT Academy / Issued Nov 2026 / Expires Nov 2027",
    description:
      "Introductory training in protecting critical infrastructure from cyber threats.",
    credential: {
      url: "https://learn.opswatacademy.com/certificate/VHTg-CpqGg",
      linkLabel: "View certificate",
    },
  },
];

const techStack = [
  {
    name: "Languages",
    icon: Layers3,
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
    icon: Layers3,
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
    icon: Boxes,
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
    icon: Cloud,
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "MySQL", icon: siMysql },
      { name: "Prisma ORM", icon: siPrisma },
      { name: "Neon", icon: siNeon },
    ],
  },
  {
    name: "Cloud & DevOps",
    icon: Cloud,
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
    icon: ShieldCheck,
    items: [
      { name: "Wireshark", icon: siWireshark },
      { name: "Splunk", icon: siSplunk },
    ],
  },
  {
    name: "Additional",
    icon: Sparkles,
    items: [
      { name: "Git", icon: siGit },
      { name: "Docker", icon: siDocker },
      { name: "Linux", icon: siLinux },
      { name: "LLM Integration", icon: siOllama },
      { name: "DevSecOps learning", iconSrc: "/tech-icons/aws.svg" },
    ],
  },
];

function BrandIcon({ icon }: { icon: SimpleIcon }) {
  // Black logos disappear on the dark theme, so they use the text color instead.
  const isBlack = ["000000", "0A0A0A"].includes(icon.hex);

  return (
    <svg
      viewBox="0 0 24 24"
      role="img"
      aria-hidden="true"
      className="size-6 text-foreground"
      style={isBlack ? undefined : { color: `#${icon.hex}` }}
    >
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}

function TechIcon({
  item,
}: {
  item: { name: string; icon?: SimpleIcon; iconSrc?: string };
}) {
  if (item.iconSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={item.iconSrc} alt="" className="size-6 object-contain" />
    );
  }

  if (item.icon) {
    return <BrandIcon icon={item.icon} />;
  }

  return <Sparkles className="size-6 text-primary" aria-hidden="true" />;
}

function Timeline({
  items,
}: {
  items: Array<{
    title: string;
    meta: string;
    description: string;
    current?: boolean;
    credential?: { url: string; linkLabel: string; validationNumber?: string };
  }>;
}) {
  return (
    <div className="mt-7 space-y-0">
      {items.map((item, index) => (
        <div
          key={item.title}
          className="relative grid gap-1 pb-8 pl-8 last:pb-0"
        >
          {index < items.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute left-[0.34rem] top-4 h-full border-l border-dashed border-border"
            />
          ) : null}
          <span
            aria-hidden="true"
            className={cn(
              "absolute left-0 top-2 size-3 rounded-full",
              item.current
                ? "project-status-live-dot bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85),0_0_14px_rgba(52,211,153,0.35)]"
                : "border border-primary bg-background shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_14%,transparent)]",
            )}
          />
          <h3 className="text-lg font-semibold text-foreground sm:text-xl">
            {item.title}
          </h3>
          <p className="text-xs leading-5 text-primary sm:text-sm">
            {item.meta}
          </p>
          <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {item.description}
          </p>
          {item.credential ? (
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {item.credential.validationNumber ? (
                <>
                  Validation number:{" "}
                  <span className="break-all font-mono text-foreground">
                    {item.credential.validationNumber}
                  </span>
                  <br />
                </>
              ) : null}
              <a
                href={item.credential.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4 transition-colors hover:text-foreground"
              >
                {item.credential.linkLabel}
              </a>
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function TechStackGrid() {
  const [openCategory, setOpenCategory] = useState(techStack[0].name);

  return (
    <div className="mt-7 space-y-3">
      {techStack.map(({ name, icon: Icon, items }) => {
        const isOpen = openCategory === name;

        return (
          <div
            key={name}
            className="overflow-hidden rounded-lg border border-border/70 bg-card/55"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenCategory(isOpen ? "" : name)}
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="font-semibold text-foreground">{name}</span>
              </span>
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform",
                  isOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>

            {isOpen ? (
              <div className="grid gap-3 border-t border-border/70 p-4 sm:grid-cols-2">
                {items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3 rounded-md bg-secondary/45 px-3.5 py-3 text-sm text-muted-foreground sm:text-base"
                  >
                    <TechIcon item={item} />
                    {item.name}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function ResumeDownload() {
  return (
    <div className="rounded-xl border border-border/75 bg-card/60 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-semibold text-foreground">Resume</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Download a copy of my latest resume.
            </p>
          </div>
        </div>
        <a
          href="/resume.pdf"
          download="Md_Iftekhar_Ali_Resume.pdf"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Download className="size-4" aria-hidden="true" />
          Download
        </a>
      </div>
    </div>
  );
}

export function AboutProfileTabs() {
  const [activeSectionId, setActiveSectionId] =
    useState<(typeof navItems)[number]["id"]>("about");

  return (
    <section className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-8">
      <div className="order-2 min-w-0 max-w-3xl lg:order-1">
        <div key={activeSectionId} className="animate-section-change">
          {activeSectionId === "about" ? (
            <div>
              <p className="text-sm font-medium uppercase text-primary">
                About
              </p>
              <div className="mt-5 space-y-5 text-base leading-7 text-muted-foreground sm:space-y-6 sm:text-lg sm:leading-8">
                <p className="font-heading text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                  If something took me days to understand, I want to help you
                  understand it in minutes.
                </p>
                <p>
                  I am a software engineer with five years of professional
                  experience building production web, mobile, and API-driven
                  applications for teams in Japan and Kenya. I have taken
                  features from first idea to live product, then stayed to
                  maintain, improve, and support them.
                </p>
                <p>
                  Now I am going deeper into how systems are secured. I am
                  pursuing a Master of Cybersecurity at Universiti Teknologi
                  Malaysia while building hands-on experience in secure cloud
                  infrastructure, cryptography, and system design. I am also an
                  AWS Certified Solutions Architect – Associate.
                </p>
                <p>
                  <span className="text-primary">DevLog</span>{" "}
                  is where I share what I learn along the way. I turn lessons
                  from real projects into clear, practical articles for students
                  and early-career developers, without the parts that make tech
                  feel overwhelming.
                </p>
                <p className="text-foreground">
                  Have a project, an opportunity, or just a question? I would
                  love to hear from you.
                </p>
              </div>
              <div className="mt-8 grid gap-6">
                <div>
                  <p className="text-sm font-medium uppercase text-primary">
                    Connect with me
                  </p>
                  <div className="mt-4">
                    <SocialLinks />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {activeSectionId === "career" ? (
            <div>
              <p className="text-sm font-medium uppercase text-primary">
                Career
              </p>
              <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
                Professional experience path.
              </h2>
              <Timeline items={careerTimeline} />
            </div>
          ) : null}

          {activeSectionId === "education" ? (
            <div>
              <p className="text-sm font-medium uppercase text-primary">
                Education
              </p>
              <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
                Institutional education background.
              </h2>
              <Timeline items={educationTimeline} />
              <h2 className="mt-10 text-xl font-semibold sm:text-2xl">
                Certifications
              </h2>
              <Timeline items={certifications} />
            </div>
          ) : null}

          {activeSectionId === "stack" ? (
            <div>
              <p className="text-sm font-medium uppercase text-primary">
                Tech Stack
              </p>
              <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
                Tools I use to build software and cloud systems.
              </h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                My current focus sits around web engineering, backend
                architecture, cloud infrastructure, system design, and
                cybersecurity.
              </p>
              <TechStackGrid />
            </div>
          ) : null}

          {activeSectionId === "resume" ? (
            <div>
              <p className="text-sm font-medium uppercase text-primary">
                Resume
              </p>
              <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
                A quick snapshot of my work.
              </h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                If you want the concise version of my experience, projects, and
                technical background, you can download my resume here.
              </p>
              <div className="mt-7">
                <ResumeDownload />
              </div>
            </div>
          ) : null}

          {activeSectionId === "currently" ? (
            <div>
              <p className="text-sm font-medium uppercase text-primary">
                Currently
              </p>
              <h2 className="mt-3 text-xl font-semibold sm:text-2xl">
                Where my attention is going.
              </h2>
              <div className="mt-5 space-y-5 text-base leading-7 text-muted-foreground sm:space-y-6 sm:text-lg sm:leading-8">
                <p>
                  I am pursuing a Master of Cybersecurity at Universiti
                  Teknologi Malaysia in Johor Bahru, where I am deepening my
                  knowledge of cybersecurity, cryptography, and cloud security.
                </p>
                <p>
                  Alongside my studies, I am expanding my expertise in cloud
                  engineering, security practices, and system design through
                  hands-on projects.
                </p>
                <p>
                  I am also building open-source software, developer tools, and
                  practical products for the developer community and broader
                  society — especially tools that make learning, building, and
                  everyday problem-solving a little easier.
                </p>
                <p>
                  I am open to remote part-time, contract, freelance, or
                  suitable full-time software and cloud-related opportunities.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <nav
        aria-label="About sections"
        className="order-1 min-w-0 rounded-xl border border-border bg-secondary/70 p-2 lg:sticky lg:top-24 lg:order-2"
      >
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:grid [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeSectionId;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveSectionId(item.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:bg-card/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:w-full lg:shrink lg:min-w-0",
                  isActive &&
                    "bg-card text-foreground shadow-[0_1px_2px_rgba(24,21,18,0.08)]",
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
    </section>
  );
}
