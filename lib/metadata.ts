import type { Metadata } from "next";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const shareTitle = `${title} | Guifré Ballester`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: shareTitle,
      description,
      url: path,
      siteName: "Guifré Ballester",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Guifré Ballester, Product Lead in AI and data products" }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: ["/og-image.jpg"],
    },
  };
}
