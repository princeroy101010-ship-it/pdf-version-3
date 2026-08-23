import { NextResponse } from "next/server";

const SITE_URL = "https://freepdfconvert.io";

const STATIC_PAGES = [
  "/",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/docs",
  "/api",
  "/status",
  "/sample-files",

  // Viewer landing pages — only keep these if these exact routes exist.
  "/pdf-viewer",
  "/docx-viewer",
  "/pptx-viewer",
  "/xlsx-viewer",
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const urls = STATIC_PAGES
    .filter(Boolean)
    .map(
      (path) => `
  <url>
    <loc>${escapeXml(`${SITE_URL}${path}`)}</loc>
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