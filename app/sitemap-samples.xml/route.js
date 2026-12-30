import { NextResponse } from "next/server";
import { SAMPLE_SLUGS } from "@/lib/sample-filesdata";

const SITE_URL = "https://freepdfconvert.io";

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const urls = [...new Set(SAMPLE_SLUGS)]
    .filter(Boolean)
    .map(
      (slug) => `
  <url>
    <loc>${escapeXml(`${SITE_URL}/sample-files/${slug}`)}</loc>
  </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}