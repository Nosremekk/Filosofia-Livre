import { site } from "../content.ts";
import { indexing } from "../indexing.ts";

export function GET() {
  return new Response(indexing(site.domain).sitemap, { headers: {"Content-Type":"application/xml"} });
}
