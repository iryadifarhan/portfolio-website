import type { MetadataRoute } from "next";
import { SITE_URL } from "./data/site";
import { WORKS } from "./data/works";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about", "/work", "/contact", ...WORKS.map((work) => `/work/${work.slug}`)];
  return routes.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
