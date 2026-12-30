import { NextResponse } from "next/server";

const SITE_URL = "https://freepdfconvert.io";

const ROBOTS = `# FreePDFConvert.io robots.txt

# Search engines and general crawlers
User-agent: *
Allow: /

# Do not crawl internal application/API endpoints
Disallow: /api/
Disallow: /_next/
Disallow: /admin/
Disallow: /dashboard/
Disallow: /login/
Disallow: /account/
Disallow: /auth/

# AI/search crawlers
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/sitemap-tools.xml
Sitemap: ${SITE_URL}/sitemap-samples.xml
Sitemap: ${SITE_URL}/sitemap-pages.xml
`;

export async function GET() {
  return new NextResponse(ROBOTS, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}