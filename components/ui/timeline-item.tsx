import Image from "next/image";
import Link from "next/link";
import type { WorkExperience, WorkPosition } from "@/types";

function PositionDetails({ position }: { position: WorkPosition }) {
  return (
    <>
      {position.description && <p className="text-base leading-[1.75] text-(--color-muted)">{position.description}</p>}
      {position.highlights && position.highlights.length > 0 && <ul className="mt-4 list-disc space-y-3 pl-4 text-base leading-[1.75] text-(--color-muted)">{position.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
      {position.projects && position.projects.length > 0 && <ul className="mt-4 flex flex-wrap gap-x-6">{position.projects.map((project) => <li key={project.href}><Link href={project.href} className="inline-flex min-h-11 items-center py-2 text-sm text-(--color-accent) underline decoration-(--color-border) underline-offset-4 hover:decoration-(--color-accent)">{project.title}</Link></li>)}</ul>}
    </>
  );
}

export function TimelineItem({ experience }: { experience: WorkExperience; isLast?: boolean }) {
  return (
    <article className="resume-entry">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-3 text-xs text-(--color-muted)">{experience.duration}</p>
          <h3 className="font-display text-[30px] leading-tight tracking-tight">
            {experience.link ? <a href={experience.link} target="_blank" rel="noopener noreferrer" className="hover:text-(--color-accent)">{experience.company}</a> : experience.company}
          </h3>
          {!("positions" in experience) && <p className="mt-2 text-sm font-medium text-(--color-accent)">{experience.role}</p>}
        </div>
        {experience.logo && <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-white p-1"><Image src={experience.logo} alt="" width={40} height={40} className="h-full w-full object-contain" /></div>}
      </div>
      {"positions" in experience ? (
        <ol className="mt-6 space-y-6 border-l border-(--color-border) pl-5">
          {experience.positions.map((position) => (
            <li key={`${position.role}-${position.duration}`}>
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h4 className="text-sm font-medium text-(--color-accent)">{position.role}</h4>
                <p className="shrink-0 text-xs text-(--color-muted)">{position.duration}</p>
              </div>
              <PositionDetails position={position} />
            </li>
          ))}
        </ol>
      ) : <PositionDetails position={experience} />}
    </article>
  );
}
