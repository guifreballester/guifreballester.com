import type { Metadata } from "next";
import { TimelineItem } from "@/components/ui/timeline-item";
import { PrintButton } from "@/components/ui/print-button";
import { DownloadPDFButton } from "@/components/ui/download-pdf-button";
import type { Education, Skill } from "@/types";
import { workExperience } from "@/lib/career";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Experience", "Product Lead at Hilbert, leading the product team. A track record in AI and data products, new revenue, market expansion, and platform adoption.", "/resume");

const education: Education[] = [
  {
    degree: "M.Sc. Data Science",
    institution: "Universitat Politècnica de Catalunya",
    duration: "2017 - 2021",
  },
  {
    degree: "B.Sc. Electrical Engineering",
    institution: "Universitat Politècnica de Catalunya",
    duration: "2011 - 2016",
  },
];

const skills: Skill[] = [
  {
    category: "Product Leadership",
    items: ["Product Strategy", "PM Management", "Hiring & Coaching", "Portfolio Prioritization", "Executive Alignment"],
  },
  {
    category: "Commercial & Growth",
    items: ["Pricing & Packaging", "Go-to-Market", "Customer Discovery", "Enterprise Sales Support", "Market Expansion"],
  },
  {
    category: "AI & Data Products",
    items: ["AI Agents", "Predictive Models", "Data Platforms", "APIs", "MCP", "Analytics"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["AWS", "GCP", "Azure", "CI/CD", "GitOps", "Kubernetes", "Terraform", "IaC"],
  },
  {
    category: "Developer Experience",
    items: ["Backstage IDP", "API Design", "Developer Portals", "Observability", "Microservices"],
  },
];

const languages = ["English (Proficient)", "Spanish (Native)", "Catalan (Native)"];

export default function ResumePage() {
  return (
    <div className="site-container page-shell">
      <div className="print-only mb-8">
        <p className="text-2xl font-semibold">Guifré Ballester</p>
        <p>Product Lead at Hilbert · Barcelona, Spain</p>
        <p>guifre.ballester@gmail.com · guifreballester.com</p>
      </div>
      <header className="mb-12 max-w-[760px]">
        <div className="flex flex-col gap-6">
          <div>
            <p className="eyebrow mb-5 text-(--color-muted)">Career &amp; experience</p>
            <h1 className="page-heading mb-5">A builder. And a leader.</h1>
            <p className="text-lg text-(--color-muted)">
              Product leadership, AI and data products, commercial outcomes
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 no-print">
            <DownloadPDFButton
              workExperience={workExperience}
              education={education}
              skills={skills}
              languages={languages}
            />
            <PrintButton />
          </div>
        </div>
      </header>

      <div className="detail-layout">
        {/* Main Content */}
        <div className="resume-sections min-w-0">
          {/* Work Experience */}
          <section className="mb-12">
            <h2 className="eyebrow resume-section-heading">Work Experience</h2>
            <div className="border-t border-(--color-border) pt-[30px]">
              {workExperience.map((exp, index) => (
                <TimelineItem
                  key={`${exp.company}-${exp.duration}`}
                  experience={exp}
                  isLast={index === workExperience.length - 1}
                />
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="eyebrow resume-section-heading">Education</h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.degree}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <span className="font-mono text-sm text-(--color-muted)">
                      {edu.duration}
                    </span>
                  </div>
                  <p className="text-(--color-muted)">{edu.institution}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="resume-sections space-y-10">
          {/* Skills */}
          <section>
            <h2 className="eyebrow resume-section-heading">Skills</h2>
            <div className="space-y-4">
              {skills.map((skillGroup) => (
                <div key={skillGroup.category}>
                  <h3 className="mb-2 text-sm font-medium text-(--color-muted)">
                    {skillGroup.category}
                  </h3>
                  <p className="text-base leading-[1.75] text-(--color-muted)">{skillGroup.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section>
            <h2 className="eyebrow resume-section-heading">Languages</h2>
            <ul className="space-y-2 text-(--color-muted)">
              {languages.map((lang) => (
                <li key={lang}>{lang}</li>
              ))}
            </ul>
          </section>

          {/* Speaking */}
          <section>
            <h2 className="eyebrow resume-section-heading">Speaking</h2>
            <p className="text-(--color-muted)">
              Conference &amp; workshop speaker on building with MCP, AI
              agents, and live SEO data.{" "}
              <a href="/about#speaking-workshops" className="text-(--color-accent) hover:underline">
                See talks
              </a>
            </p>
          </section>

          {/* Interests */}
          <section>
            <h2 className="eyebrow resume-section-heading">Interests</h2>
            <p className="text-(--color-muted)">
              AI/ML applications, DevOps tooling, Endurance sports (Ironman
              finisher, sub-11hr)
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
