import type { Metadata } from "next";
import { AboutSections } from "@/components/about/about-sections";
import { SocialLinks } from "@/components/about/social-links";
import { TechStack } from "@/components/about/tech-stack";
import { JsonLd } from "@/components/shared/json-ld";
import { NotebookPage } from "@/components/shared/notebook-page";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const aboutUrl = `${siteConfig.url}/about`;
const aboutDescription =
  "About Iftekhar Priyo, a software engineer documenting practical lessons in software engineering, cloud, DevOps, and cybersecurity.";

export const metadata: Metadata = {
  title: `About ${siteConfig.author.name}`,
  description: aboutDescription,
  alternates: { canonical: aboutUrl },
  openGraph: {
    title: `About ${siteConfig.author.name}`,
    description: aboutDescription,
    type: "website",
    url: aboutUrl,
    siteName: siteConfig.name,
  },
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${aboutUrl}#profile`,
  url: aboutUrl,
  name: `About ${siteConfig.author.name}`,
  description: aboutDescription,
  mainEntity: { "@id": `${siteConfig.url}/#person` },
};

interface TimelineItem {
  title: string;
  place: string;
  /** Parts that must not break across lines. */
  dates: string[];
  description: string;
  current?: boolean;
  credential?: { url: string; linkLabel: string; validationNumber?: string };
}

const career: TimelineItem[] = [
  {
    title: "Senior Frontend Developer",
    place: "Fleet Simplify, Kenya. Remote, part-time.",
    dates: ["Aug 2026 –", "Nov 2026"],
    description:
      "Built new features for internal dashboards and management systems that help teams organise and track day-to-day operations, turning managerial needs into clear dashboard views while working remotely with the team in Kenya.",
  },
  {
    title: "Software Engineer",
    place: "Younode, Inc., Sapporo, Japan. Remote.",
    dates: ["Sep 2021 –", "Mar 2026"],
    description:
      "Developed and maintained production frontend and backend features for music, content-management, chatbot, and administrative platforms serving Japanese and international clients.",
  },
  {
    title: "Software Engineer Intern",
    place: "Younode, Inc., Sapporo, Japan. Remote.",
    dates: ["Mar 2021 –", "Sep 2021"],
    description:
      "Contributed to the Pulp music social-networking product while building production engineering, Git workflow, testing, bug-fixing, and remote collaboration skills.",
  },
];

const education: TimelineItem[] = [
  {
    title: "Master of Cybersecurity",
    place: "Universiti Teknologi Malaysia, Johor Bahru, Malaysia",
    dates: ["Oct 2026 –"],
    description:
      "Deepening my knowledge of cybersecurity, cryptography, cloud security, and security-minded engineering.",
    current: true,
  },
  {
    title: "BSc in Computer Science and Engineering",
    place: "North South University, Dhaka, Bangladesh",
    dates: ["2017 – 2022"],
    description:
      "Built the computer science foundation behind my professional software engineering work.",
  },
];

const certifications: TimelineItem[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    place: "Amazon Web Services",
    dates: ["Issued Dec 2026"],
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
    place: "OPSWAT Academy",
    dates: ["Issued Nov 2026,", "expires Nov 2027"],
    description:
      "Introductory training in protecting critical infrastructure from cyber threats.",
    credential: {
      url: "https://learn.opswatacademy.com/certificate/VHTg-CpqGg",
      linkLabel: "View certificate",
    },
  },
];

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ul className="notebook-ruled mt-6">
      {items.map((item) => (
        <li key={item.title} className="notebook-entry">
          <div className="notebook-margin">
            <p className="flex flex-wrap gap-x-[0.5ch] whitespace-nowrap">
              {item.dates.map((date) => (
                <span key={date}>{date}</span>
              ))}
              {item.current ? (
                <span className="flex items-center gap-2 font-semibold text-live">
                  <span className="live-dot" aria-hidden="true" />
                  Present
                </span>
              ) : null}
            </p>
          </div>
          <div className="notebook-main lg:col-span-2">
            <h3 className="text-2xl leading-snug">{item.title}</h3>
            <p className="text-[0.9375rem] text-muted-foreground">
              {item.place}
            </p>
            <p className="mt-2 max-w-[62ch]">{item.description}</p>
            {item.credential ? (
              <div className="mt-2 text-[0.9375rem]">
                {item.credential.validationNumber ? (
                  <p>
                    Validation number:{" "}
                    <span className="break-all font-mono text-[0.875rem]">
                      {item.credential.validationNumber}
                    </span>
                  </p>
                ) : null}
                <a
                  href={item.credential.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link inline-flex min-h-11 items-center"
                >
                  {item.credential.linkLabel}
                </a>
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

const sections = [
  {
    id: "about",
    label: "About",
    content: (
      <>
        <div className="max-w-[68ch]">
          <p className="font-heading text-2xl font-bold leading-snug">
            If something took me days to understand, I want to help you{" "}
            <span className="highlight">understand it in minutes.</span>
          </p>
          <div className="mt-6 space-y-5">
            <p>
              I am a software engineer with five years of professional experience
              building production web, mobile, and API-driven applications for
              teams in Japan and Kenya. I have taken features from first idea to
              live product, then stayed to maintain, improve, and support them.
            </p>
            <p>
              Now I am going deeper into how systems are secured. I am pursuing a
              Master of Cybersecurity at Universiti Teknologi Malaysia while
              building hands-on experience in secure cloud infrastructure,
              cryptography, and system design. I am also an AWS Certified
              Solutions Architect – Associate.
            </p>
            <p>
              DevLog is where I share what I learn along the way. I turn lessons
              from real projects into clear, practical articles for students and
              early-career developers, without the parts that make tech feel
              overwhelming.
            </p>
            <p>
              Have a project, an opportunity, or just a question? I would love to
              hear from you.
            </p>
          </div>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>
      </>
    ),
  },
  {
    id: "career",
    label: "Career",
    content: (
      <>
        <h2 className="notebook-heading">Career</h2>
        <Timeline items={career} />
      </>
    ),
  },
  {
    id: "education",
    label: "Education & Certs",
    content: (
      <>
        <h2 className="notebook-heading">Education</h2>
        <Timeline items={education} />
        <div className="mt-14">
          <h2 className="notebook-heading">Certifications</h2>
          <Timeline items={certifications} />
        </div>
      </>
    ),
  },
  {
    id: "stack",
    label: "Tech Stack",
    content: (
      <>
        <h2 className="notebook-heading">
          Tools I use to build software and cloud systems
        </h2>
        <p className="mb-6 mt-3 max-w-[62ch]">
          My current focus sits around web engineering, backend architecture,
          cloud infrastructure, system design, and cybersecurity.
        </p>
        <TechStack />
      </>
    ),
  },
  {
    id: "resume",
    label: "Resume",
    content: (
      <>
        <h2 className="notebook-heading">Resume</h2>
        <p className="mt-3 max-w-[62ch]">
          If you want the concise version of my experience, projects, and
          technical background, you can download my resume here.
        </p>
        <a
          href="/resume.pdf"
          download="Md_Iftekhar_Ali_Resume.pdf"
          className={cn(
            buttonVariants({ variant: "default" }),
            "mt-5 h-11 px-5 text-base",
          )}
        >
          Download resume
        </a>
      </>
    ),
  },
  {
    id: "currently",
    label: "Currently",
    content: (
      <>
        <h2 className="notebook-heading">Currently</h2>
        <div className="mt-4 max-w-[68ch] space-y-5">
          <p>
            I am pursuing a Master of Cybersecurity at Universiti Teknologi
            Malaysia in Johor Bahru, where I am deepening my knowledge of
            cybersecurity, cryptography, and cloud security.
          </p>
          <p>
            Alongside my studies, I am expanding my expertise in cloud
            engineering, security practices, and system design through hands-on
            projects.
          </p>
          <p>
            I am also building open-source software, developer tools, and
            practical products for the developer community and broader society —
            especially tools that make learning, building, and everyday
            problem-solving a little easier.
          </p>
          <p>
            I am open to remote part-time, contract, freelance, or suitable
            full-time software and cloud-related opportunities.
          </p>
        </div>
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <NotebookPage>
      <JsonLd data={profileJsonLd} />
      <h1 className="page-title">Hi, I’m Iftekhar Priyo.</h1>
      <AboutSections sections={sections} />
    </NotebookPage>
  );
}
