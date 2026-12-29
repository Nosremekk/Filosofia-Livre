import { routes } from "./content.ts";
import pages from "../data/institucional.json" with { type:"json" };

export const paths = ["/", ...[...routes, "trilhas", "glossario", "bibliografia", ...Object.keys(pages)]
  .map(slug => "/" + slug + "/")];

export function indexing(origin: string | null) {
  const entries = origin ? paths.map(path => {
    const loc = new URL(path, origin).href.replaceAll("&", "&amp;");
    return `  <url><loc>${loc}</loc></url>`;
  }) : [];
  return {
    robots: origin ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n` : "User-agent: *\nDisallow: /\n",
    sitemap: ['<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join("\n")
  };
}
