import type { Metadata } from "next";
import { PERSONAL_DATA } from "./bio";

export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://iryadifarhan.vercel.app",
);

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = PERSONAL_DATA.portraits.dark,
  imageAlt = `${PERSONAL_DATA.name} portrait`,
): Metadata {
  const fullTitle = path === "/"
    ? `${PERSONAL_DATA.name} | ${title}`
    : `${title} | ${PERSONAL_DATA.name}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: PERSONAL_DATA.name,
      type: "website",
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: path.startsWith("/work/") ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}
