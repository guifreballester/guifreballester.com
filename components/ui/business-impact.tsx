import Link from "next/link";

const outcomes = [
  {
    company: "SE Ranking",
    category: "Revenue",
    value: "$0 → $50K",
    metric: "MRR in nine months",
    contribution: "Owned strategy, pricing & GTM",
    href: "/project/api-launch",
  },
  {
    company: "SE Ranking",
    category: "Retention",
    value: "55% → 112%",
    metric: "API NDR · Jan - Jun 2026",
    contribution: "Led the pricing strategy",
    href: "/project/pricing-revamp",
  },
  {
    company: "Eventbrite",
    category: "Adoption",
    value: "0 → 40",
    metric: "teams deploying independently",
    contribution: "Led adoption across engineering",
    href: "/project/polyrepo-migration",
  },
];

export function BusinessImpact() {
  return (
    <section className="impact-panel" aria-labelledby="impact-heading">
      <header className="impact-header">
        <h2 id="impact-heading">Business impact</h2>
      </header>
      <ol className="impact-list">
        {outcomes.map((outcome) => (
          <li key={outcome.href}>
            <Link href={outcome.href} className="impact-entry">
              <p className="impact-company">{outcome.category} <span>· {outcome.company}</span></p>
              <div className="impact-result">
                <p className="impact-value">{outcome.value}</p>
                <p className="impact-unit">{outcome.metric}</p>
              </div>
              <span className="impact-link">{outcome.contribution}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
