import type { MDXComponents } from "mdx/types";
import { MetricCard } from "@/components/ui/metric-card";

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => <h2>{children}</h2>,
  ul: ({ children }) => <ul className="list-disc">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal">{children}</ol>,
  a: ({ href, children }) => <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}>{children}</a>,
  blockquote: ({ children }) => <blockquote className="my-8 border-l-2 border-(--color-accent) pl-6 italic">{children}</blockquote>,
  code: ({ children }) => <code className="rounded-sm bg-(--surface) px-1.5 py-0.5 font-mono text-sm">{children}</code>,
  pre: ({ children }) => <pre className="mb-6 overflow-x-auto bg-(--surface) p-5 font-mono text-sm">{children}</pre>,
  hr: () => <hr className="my-10 border-(--color-border)" />,
  MetricCard,
};
