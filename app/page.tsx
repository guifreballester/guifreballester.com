import Image from "next/image";
import Link from "next/link";
import { getAllCaseStudies } from "@/lib/mdx";
import { CaseStudyCard } from "@/components/ui/case-study-card";
import { BusinessImpact } from "@/components/ui/business-impact";

const outcomes = [
  { value: "15% / 19%", unit: "pilot / control waste", company: "Hilbert · Customer value", label: "UK pastry waste in pilot versus control stores. An observed comparison from the November review.", href: "/project/hilbert" },
  { value: "~30%", unit: "of company signups", company: "SE Ranking · Acquisition", label: "Came through the MCP integration I built. Hosted access reduced setup to about 30 seconds.", href: "/project/mcp-integration" },
  { value: "~$200K", unit: "new incremental MRR", company: "Twilio · Revenue", label: "Revenue I helped generate by building and launching Twilio Live for large-scale streaming.", href: "/project/twilio-video" },
];

export default function HomePage() {
  const selectedSlugs = ["supplier-intelligence", "api-launch", "mcp-integration"];
  const projects = getAllCaseStudies()
    .filter((study) => selectedSlugs.includes(study.slug))
    .sort((a, b) => selectedSlugs.indexOf(a.slug) - selectedSlugs.indexOf(b.slug));

  return (
    <div className="site-container">
      <section className="home-hero" aria-labelledby="intro-heading">
        <div className="hero-intro">
          <figure className="hero-profile">
            <Image src="/guifre.jpeg" alt="Guifré Ballester" width={400} height={400} sizes="(min-width: 900px) 280px, 64px" priority />
            <figcaption>
              <p>Guifré Ballester</p>
              <span>Product Lead at Hilbert · Barcelona</span>
            </figcaption>
          </figure>
          <div className="hero-copy">
            <div className="hero-heading-group">
              <p className="eyebrow hero-eyebrow">AI &amp; enterprise product leadership</p>
              <h1 id="intro-heading" className="hero-heading">Build for<br /><span>business value.</span></h1>
            </div>
            <div className="hero-details">
              <p className="hero-description">I lead the product team at Hilbert. My focus is measurable business value: revenue, retention or deeper product use, depending on what the business needs.</p>
              <div className="hero-actions">
                <Link href="#selected-work" className="button-primary">Explore my work</Link>
                <Link href="/resume" className="text-link">My experience</Link>
              </div>
            </div>
          </div>
        </div>
        <BusinessImpact />
      </section>

      <section className="hilbert-feature" aria-labelledby="hilbert-heading">
        <div className="hilbert-intro">
          <p className="eyebrow text-(--color-accent)">How I approach product</p>
          <h2 id="hilbert-heading" className="section-heading">Choose the outcome.<br />Build around it.</h2>
          <p>I choose the outcome the business needs, then align the team&apos;s priorities and product decisions around it. At Hilbert, that includes expanding our offering with products such as Supplier Intelligence.</p>
          <Link href="/project/hilbert" className="text-link">Inside my work at Hilbert</Link>
          <p className="role-date">Product Lead · Jun 2026 - Present</p>
        </div>
        <div className="hilbert-scope">
          <div><h3>Choose the outcome</h3><p>Agree whether success means more revenue, stronger retention, deeper use or better efficiency. Start with a baseline.</p></div>
          <div><h3>Make the product bet</h3><p>Connect customer needs, scope, pricing and distribution to that outcome. Give the team a clear reason to invest.</p></div>
          <div><h3>Follow through with the team</h3><p>Give PMs ownership and coaching. Stay close to customer use, review results and change course when the evidence calls for it.</p></div>
        </div>
      </section>

      <section id="selected-work" className="selected-section" aria-labelledby="selected-heading">
        <div className="section-topline"><div><p className="eyebrow text-(--color-muted)">Decisions in practice</p><h2 id="selected-heading" className="section-heading">Selected work</h2></div><Link href="/project" className="text-link">All work</Link></div>
        <div>{projects.map((study) => <CaseStudyCard key={study.slug} caseStudy={study} />)}</div>
      </section>
      <section className="supporting-outcomes" aria-labelledby="supporting-heading">
        <h2 id="supporting-heading" className="eyebrow mb-6 text-(--color-muted)">More measured outcomes</h2>
        <div className="proof-strip">
          {outcomes.map((outcome) => (
            <Link key={outcome.company} href={outcome.href} className="proof-item group">
              <p className="eyebrow mb-4 text-(--color-muted)">{outcome.company}</p>
              <div className="proof-number"><span className="proof-value">{outcome.value}</span><span className="proof-unit">{outcome.unit}</span></div>
              <p className="proof-description">{outcome.label}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="builder-note">
        <div><p className="eyebrow text-(--color-muted)">Still hands-on</p><h2 className="section-heading">I keep building.</h2></div>
        <div><p>I prototype ideas, speak about AI and developer tools, and build party games on the side. It keeps my product judgment grounded in the work.</p><Link href="/about" className="text-link">More about me</Link></div>
      </section>
    </div>
  );
}
