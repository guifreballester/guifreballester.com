import Link from "next/link";
import type { CaseStudy } from "@/types";

export function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link href={`/project/${caseStudy.slug}`} className="work-row group">
      <div className="flex items-center gap-3 text-xs text-(--color-muted) sm:block sm:pt-1">
        <p>{caseStudy.month}</p>
        <p className="font-medium text-(--color-foreground) sm:mt-2">{caseStudy.company}</p>
      </div>
      <div>
        <h3 className="work-title">{caseStudy.title}</h3>
        <p className="mt-3 max-w-2xl text-base leading-[1.75] text-(--color-muted)">{caseStudy.description}</p>
      </div>
    </Link>
  );
}
