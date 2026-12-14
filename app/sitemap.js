import { buildSitemapEntries } from "@/lib/site";

// Next.js metadata route: generates /sitemap.xml at build time.
export default function sitemap() {
  return buildSitemapEntries();
}
