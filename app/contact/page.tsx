import type { Metadata } from "next";
import { CopyButton } from "@/components/ui/copy-button";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Contact", "Get in touch with Guifré Ballester about product leadership, AI and data products.", "/contact");

export default function ContactPage() {
  return (
    <div className="site-container page-shell">
      <div className="grid gap-12 md:grid-cols-[1.15fr_1fr] md:gap-20">
        <header>
          <p className="eyebrow mb-5 text-(--color-muted)">Get in touch</p>
          <h1 className="page-heading">Good work starts with a conversation.</h1>
          <p className="mt-6 max-w-md text-[17px] leading-[1.75] text-(--color-muted)">Product direction, leading a team, or bringing a new AI or data product to market. I&apos;m always interested in comparing notes.</p>
          <a href="https://calendly.com/guifre-ballester/interview-availability" target="_blank" rel="noopener noreferrer" className="button-primary mt-8">Book a 20-min call</a>
        </header>
        <div className="md:pt-12">
          <div className="border-t border-(--color-border) py-7">
            <h2 className="eyebrow mb-4 text-(--color-muted)">Email</h2>
            <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"><a href="mailto:guifre.ballester@gmail.com" className="min-w-0 break-all text-lg hover:text-(--color-accent)">guifre.ballester@gmail.com</a><CopyButton text="guifre.ballester@gmail.com" label="Copy email" /></div>
          </div>
          <div className="border-t border-(--color-border) py-7">
            <h2 className="eyebrow mb-4 text-(--color-muted)">LinkedIn</h2>
            <a href="https://www.linkedin.com/in/guifre-ballester/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 text-lg hover:text-(--color-accent)">Guifré Ballester</a>
          </div>
          <div className="border-t border-(--color-border) py-7">
            <h2 className="eyebrow mb-4 text-(--color-muted)">Based in</h2>
            <p className="text-lg">Barcelona, Spain</p><p className="mt-2 text-sm text-(--color-muted)">CET / CEST · Working internationally</p>
          </div>
        </div>
      </div>
    </div>
  );
}
