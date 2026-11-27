import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("About", "Product Lead at Hilbert, leading teams to create measurable business value through revenue, retention and product use. Engineering and data science background.", "/about");

const talks = [
  {
    title:
      "Claude Code for SEO: Building a data-backed marketing agent with SE Ranking MCP",
    href: "https://www.youtube.com/watch?v=UZ9V1e-wxdM&t=1412s",
  },
  {
    title: "Turn Claude into a Full SEO Assistant with SE Ranking MCP",
    href: "https://www.youtube.com/watch?v=8FLlS-C4QXY",
  },
  {
    title: "From Data to Action: Building Automated SEO Workflows with MCP & GA4",
    href: "https://www.youtube.com/watch?v=X-yl51-LqVk",
  },
  {
    title:
      "Connect your AI to live SEO data: Real-time keyword & competitor research with MCP",
    href: "https://www.youtube.com/watch?v=gHjM4IVYgtM",
  },
];

export default function AboutPage() {
  return (
    <div className="site-container page-shell">
      <div className="mx-auto max-w-4xl">
        <header className="mb-14 grid gap-8 border-b border-(--color-border) pb-12 sm:grid-cols-[1fr_200px] sm:items-center">
          <div><p className="eyebrow mb-5 text-(--color-muted)">A little about me</p><h1 className="page-heading">Building for<br />business value.</h1></div>
          <Image src="/guifre.jpeg" alt="Guifré Ballester" width={200} height={200} sizes="200px" className="w-[200px] rounded-[3px]" priority />
        </header>

        <div className="article-body">
          <p>
            I&apos;m a <strong className="text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)">Product Lead at Hilbert</strong>, based in Barcelona.
            I lead the product team across AI and data products, working with the CEO
            and engineering leadership on strategy, priorities, hiring, and
            customer outcomes.
          </p>
          <p>
            I focus on the additional value product work creates for the business. Depending on what the company needs, that can mean new MRR, stronger net dollar retention, deeper product use or better efficiency. I start with that outcome, then work with the team on the customer problem and product decisions that can move it.
          </p>
          <p>
            At Hilbert, I expand our existing offering with new products. I led Supplier Intelligence from a retailer&apos;s brief to a live product its suppliers use. We reached the first release about six weeks after resetting the scope, on the agreed date.
          </p>
          <p>
            I also helped sign Hilbert&apos;s first customer in Latin America, its first in financial services, three months after the first meeting. I worked alongside commercial and engineering teams to make the enterprise solution concrete. Across the wider offering, I lead product work on forecasting and the data foundation behind AI analysis.
          </p>

          <section>
            <h2 className="mb-4 text-xl font-bold text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)">
              A track record across growth and scale
            </h2>
            <p>
              At SE Ranking, I owned product strategy, pricing, and go-to-market
              for the Data API business, helping grow it from $0 to $50K MRR in
              nine months. I also led the shift from monthly API plans to pay-per-use
              and discounted annual plans. API NDR rose from 55% in January to 112% in June 2026.
            </p>
            <p>
              At Twilio, I helped build Twilio Live and generate
              approximately $200K in new incremental MRR. At Stayforlong, I led
              the US launch; within two months, that market accounted for
              approximately 20% of company revenue.
            </p>
            <p className="mt-4">
              At Eventbrite and Getir, my customers were engineering teams.
              I worked across dozens of teams to make independent deployments,
              faster onboarding, and self-service infrastructure practical.
              The common thread is understanding what holds people back and
              aligning a team around a measurable result.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)">
              How I lead
            </h2>
            <ul className="ml-5 list-disc space-y-3">
              <li>
                Set a clear outcome and make the trade-offs explicit. A roadmap
                should explain why a problem deserves the team&apos;s time.
              </li>
              <li>
                Give PMs ownership and support them through discovery, decisions,
                and delivery. Coaching and hiring are part of the product work.
              </li>
              <li>
                Stay close to customers and commercial teams. Discovery, pricing,
                sales conversations, and adoption all inform the product.
              </li>
              <li>
                Define what a result measures. Revenue, adoption, forecast
                coverage, and pilot performance answer different questions.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)">
              Technical depth
            </h2>
            <p>
              I studied electrical engineering and earned a Master&apos;s in Data
              Science. I also co-founded Skuld, a developer-tooling startup,
              before moving into product management.
            </p>
            <p className="mt-4">
              I still build and prototype. At SE Ranking, I built the MCP
              integration that accounted for approximately 30% of company
              signups. That technical grounding helps me assess feasibility,
              work through architectural trade-offs with engineers, and test
              ideas quickly.
            </p>
          </section>

          <section>
            <h2 id="speaking-workshops" className="mb-4 text-xl font-bold text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)">
              Speaking &amp; Workshops
            </h2>
            <p>
              I speak and run hands-on workshops on building with MCP, AI agents,
              and live SEO data, turning the products I build into things other
              developers can build on.
            </p>
            <ul className="mt-4 space-y-3">
              {talks.map((talk) => (
                <li key={talk.href}>
                  <a
                    href={talk.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-start gap-2 text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)"
                  >
                    <span aria-hidden="true" className="mt-1 text-(--color-accent)">
                      ▶
                    </span>
                    <span className="underline-offset-2 group-hover:text-(--color-accent) group-hover:underline">
                      {talk.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-bold text-(--color-foreground) [html[data-theme=light]_&]:text-(--color-foreground-light)">
              Personal
            </h2>
            <p>
              Outside of work, I train for endurance events. I&apos;ve completed
              an Ironman triathlon in under 11 hours. I like the discipline of
              getting a little better over a long period of time.
            </p>
            <p className="mt-4">
              I also build for fun. Recently I shipped{" "}
              <a
                href="https://theimpostor.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-(--color-foreground) underline decoration-(--color-accent) underline-offset-2 transition-colors hover:text-(--color-accent) [html[data-theme=light]_&]:text-(--color-foreground-light)"
              >
                The Impostor
              </a>
              , a free social-deduction party game you play right in the browser
              by passing one phone around the table: 3 to 20 players, available in
              English, Spanish, French, and Catalan.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
