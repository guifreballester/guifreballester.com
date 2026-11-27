import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/mdx";
import { CaseStudyCard } from "@/components/ui/case-study-card";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Work", "Product leadership and measured outcomes at Hilbert, SE Ranking, Eventbrite, Getir, Twilio, and Stayforlong. AI products, revenue growth, and platform adoption.", "/project");

export default function WorkPage() {
  const caseStudies = getAllCaseStudies();
  return (
    <div className="site-container page-shell">
      <header className="mb-14 grid max-w-[760px] gap-6">
        <div><p className="eyebrow mb-5 text-(--color-muted)">The work, in practice</p><h1 className="page-heading">Decisions.<br />Then outcomes.</h1></div>
        <p className="max-w-2xl text-[17px] leading-[1.75] text-(--color-muted)">Launching new businesses, building useful AI products, and helping teams work at scale. These stories cover my role, the choices we made, and what changed.</p>
      </header>
      <div>{caseStudies.map((caseStudy) => <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} />)}</div>
    </div>
  );
}
