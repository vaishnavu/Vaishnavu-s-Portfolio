import { NextResponse } from "next/server";
import { PORTFOLIO } from "@/data/portfolio";

export const dynamic = "force-static";

export function GET() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  );
  const lastMod = new Date().toISOString();

  const urls = [
    { loc: `${siteUrl}/`, changefreq: "monthly", priority: "1.0" },
    ...PORTFOLIO.projects.map((project) => ({
      loc: `${siteUrl}/projects/${project.slug}`,
      changefreq: "monthly",
      priority: "0.7",
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
