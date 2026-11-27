import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getCaseStudyBySlug, getAllCaseStudies } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx/mdx-components";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const caseStudies = getAllCaseStudies();
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: "Not Found",
    };
  }

  const metadata = pageMetadata(`${caseStudy.title} | ${caseStudy.company}`, caseStudy.description, `/project/${caseStudy.slug}`);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      modifiedTime: caseStudy.date,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const allCaseStudies = getAllCaseStudies();
  const currentIndex = allCaseStudies.findIndex((s) => s.slug === slug);
  const prevStudy = currentIndex > 0 ? allCaseStudies[currentIndex - 1] : null;
  const nextStudy =
    currentIndex < allCaseStudies.length - 1
      ? allCaseStudies[currentIndex + 1]
      : null;

  return (
    <article className="site-container page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: caseStudy.title,
            description: caseStudy.description,
            dateModified: caseStudy.date,
            author: {
              "@type": "Person",
              name: "Guifré Ballester",
              url: "https://guifreballester.com",
            },
            publisher: { "@type": "Person", name: "Guifré Ballester" },
            about: caseStudy.company,
            url: `https://guifreballester.com/project/${caseStudy.slug}`,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://guifreballester.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Work",
                item: "https://guifreballester.com/project",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: caseStudy.title,
                item: `https://guifreballester.com/project/${caseStudy.slug}`,
              },
            ],
          }),
        }}
      />
      <Link href="/project" className="text-link mb-4 gap-3 text-(--color-muted)"><span aria-hidden="true">←</span> All work</Link>

      <div className="detail-layout case-layout">
        <header className="case-header">
          <p className="eyebrow mb-3 text-(--color-accent)">Case study</p>
          <h1 className="page-heading">{caseStudy.title}</h1>
          <p className="mt-6 text-lg leading-[1.75] text-(--color-muted)">{caseStudy.description}</p>
        </header>

        <aside className="case-facts" aria-label="Project details">
          <div className="case-company">
            {caseStudy.image && <Image src={caseStudy.image} alt="" width={40} height={40} className="h-10 w-10 rounded-sm bg-white object-contain p-1" />}
            <p>{caseStudy.company}</p>
          </div>
          <dl>
            <div><dt>My role</dt><dd>{caseStudy.role}</dd></div>
            <div><dt>Project date</dt><dd>{caseStudy.month}</dd></div>
          </dl>
        </aside>

        <div className="case-content min-w-0">
          <div className="article-body">
            <MDXRemote source={caseStudy.content} components={mdxComponents} />
          </div>

          <nav aria-label="More case studies" className="mt-16 grid gap-8 border-t border-(--color-border) pt-8 sm:grid-cols-2">
          {prevStudy ? (
            <Link
              href={`/project/${prevStudy.slug}`}
              className="group flex flex-col"
            >
              <span className="mb-1 text-sm text-(--color-muted)">
                ← Previous
              </span>
              <span className="font-medium group-hover:text-(--color-accent)">
                {prevStudy.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {nextStudy && (
            <Link
              href={`/project/${nextStudy.slug}`}
              className="group flex flex-col"
            >
              <span className="mb-1 text-sm text-(--color-muted)">Next →</span>
              <span className="font-medium group-hover:text-(--color-accent)">
                {nextStudy.title}
              </span>
            </Link>
          )}
          </nav>
        </div>
      </div>
    </article>
  );
}
