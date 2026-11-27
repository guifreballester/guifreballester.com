import Link from "next/link";

export default function NotFound() {
  return (
    <div className="site-container flex min-h-[60vh] flex-col items-center justify-center py-12 text-center">
      <h1 className="page-heading mb-4 text-(--color-accent)">
        404
      </h1>
      <h2 className="mb-4 text-2xl font-semibold">Page not found</h2>
      <p className="mb-8 max-w-md text-(--color-muted)">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="button-primary"
        >
          Go home
        </Link>
        <Link
          href="/project"
          className="inline-flex items-center gap-2 rounded-[3px] border border-(--color-border) px-6 py-3 font-medium transition-colors hover:border-(--color-accent) hover:text-(--color-accent) [html[data-theme=light]_&]:border-(--color-border-light)"
        >
          View projects
        </Link>
      </div>
    </div>
  );
}
