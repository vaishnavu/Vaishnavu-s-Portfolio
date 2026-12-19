import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";
import { PORTFOLIO } from "@/data/portfolio";

export const runtime = "nodejs";

function wrapText(
  text: string,
  font: PDFFont,
  fontSize: number,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET() {
  // If Vaishnavu later places a custom PDF at public/resume.pdf, serve that directly.
  const customResumePath = path.join(process.cwd(), "public", "resume.pdf");
  if (existsSync(customResumePath)) {
    const buffer = await readFile(customResumePath);
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Vaishnavu-P-Resume.pdf"',
        "Cache-Control": "no-cache",
      },
    });
  }

  // Otherwise generate a clean, verified PDF resume directly from portfolio data.
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("Vaishnavu P. — Resume");
  pdfDoc.setAuthor("Vaishnavu P.");
  pdfDoc.setSubject("Software Developer Resume");

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89;
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = 52;

  const ink = rgb(0.08, 0.08, 0.09);
  const muted = rgb(0.36, 0.36, 0.39);
  const accent = rgb(0.76, 0.36, 0.16);
  const rule = rgb(0.84, 0.84, 0.86);

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - 54;

  const ensureSpace = (required: number) => {
    if (y - required < bottomLimit) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - 54;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(34);
    y -= 14;
    page.drawText(title.toUpperCase(), {
      x: marginX,
      y,
      size: 8.5,
      font: fontBold,
      color: accent,
    });
    y -= 6;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: pageWidth - marginX, y },
      thickness: 0.6,
      color: rule,
    });
    y -= 14;
  };

  // Header
  page.drawText(PORTFOLIO.personal.name, {
    x: marginX,
    y,
    size: 22,
    font: fontBold,
    color: ink,
  });
  y -= 18;
  page.drawText(
    `${PORTFOLIO.personal.title}  |  ${PORTFOLIO.personal.experienceLabel}  |  ${PORTFOLIO.personal.location}`,
    {
      x: marginX,
      y,
      size: 9.5,
      font: fontRegular,
      color: muted,
    }
  );
  y -= 14;
  page.drawText(`LinkedIn: ${PORTFOLIO.personal.linkedinUrl}`, {
    x: marginX,
    y,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });
  y -= 10;

  // Summary
  drawSectionHeader("Profile");
  const summaryLines = wrapText(
    PORTFOLIO.personal.heroSummary,
    fontRegular,
    9.2,
    contentWidth
  );
  for (const line of summaryLines) {
    ensureSpace(13);
    page.drawText(line, { x: marginX, y, size: 9.2, font: fontRegular, color: ink });
    y -= 13;
  }

  // Experience
  drawSectionHeader("Experience");
  for (const item of PORTFOLIO.experience) {
    ensureSpace(44);
    page.drawText(item.company, {
      x: marginX,
      y,
      size: 10.5,
      font: fontBold,
      color: ink,
    });
    const periodWidth = fontRegular.widthOfTextAtSize(item.overallPeriod, 8.5);
    page.drawText(item.overallPeriod, {
      x: pageWidth - marginX - periodWidth,
      y,
      size: 8.5,
      font: fontRegular,
      color: muted,
    });
    y -= 13;

    const rolesLine = `${item.roles
      .map((r) => `${r.title} (${r.period})`)
      .join("  •  ")}  —  ${item.location}`;
    for (const line of wrapText(rolesLine, fontRegular, 8.5, contentWidth)) {
      ensureSpace(12);
      page.drawText(line, { x: marginX, y, size: 8.5, font: fontRegular, color: muted });
      y -= 12;
    }

    if (item.projectName) {
      ensureSpace(13);
      page.drawText(`Project: ${item.projectName}`, {
        x: marginX,
        y,
        size: 8.6,
        font: fontBold,
        color: ink,
      });
      y -= 12;
    }

    for (const bullet of item.responsibilities) {
      const wrapped = wrapText(bullet, fontRegular, 8.8, contentWidth - 12);
      for (let i = 0; i < wrapped.length; i++) {
        ensureSpace(12);
        if (i === 0) {
          page.drawText("-", { x: marginX + 2, y, size: 8.8, font: fontBold, color: accent });
        }
        page.drawText(wrapped[i], {
          x: marginX + 12,
          y,
          size: 8.8,
          font: fontRegular,
          color: ink,
        });
        y -= 12;
      }
    }
    y -= 8;
  }

  // Skills
  drawSectionHeader("Technical Skills");
  for (const cat of PORTFOLIO.skills) {
    const line = `${cat.label}: ${cat.skills.join(", ")}`;
    const wrapped = wrapText(line, fontRegular, 8.8, contentWidth);
    for (const segment of wrapped) {
      ensureSpace(12);
      page.drawText(segment, { x: marginX, y, size: 8.8, font: fontRegular, color: ink });
      y -= 12.5;
    }
  }

  // Selected Projects
  drawSectionHeader("Selected Projects");
  for (const project of PORTFOLIO.projects) {
    ensureSpace(30);
    page.drawText(`${project.title}  —  ${project.subtitle}`, {
      x: marginX,
      y,
      size: 9.2,
      font: fontBold,
      color: ink,
    });
    y -= 12;
    for (const line of wrapText(
      `Stack: ${project.stack.join(", ")}`,
      fontRegular,
      8.2,
      contentWidth
    )) {
      ensureSpace(11);
      page.drawText(line, { x: marginX, y, size: 8.2, font: fontRegular, color: muted });
      y -= 11;
    }
    for (const line of wrapText(project.summary, fontRegular, 8.6, contentWidth)) {
      ensureSpace(12);
      page.drawText(line, { x: marginX, y, size: 8.6, font: fontRegular, color: ink });
      y -= 12;
    }
    y -= 5;
  }

  // Education
  drawSectionHeader("Education");
  for (const edu of PORTFOLIO.education) {
    ensureSpace(26);
    page.drawText(`${edu.degree} — ${edu.field}`, {
      x: marginX,
      y,
      size: 9.2,
      font: fontBold,
      color: ink,
    });
    const pw = fontRegular.widthOfTextAtSize(edu.period, 8.4);
    page.drawText(edu.period, {
      x: pageWidth - marginX - pw,
      y,
      size: 8.4,
      font: fontRegular,
      color: muted,
    });
    y -= 12;
    page.drawText(`${edu.institution}, ${edu.location}`, {
      x: marginX,
      y,
      size: 8.5,
      font: fontRegular,
      color: muted,
    });
    y -= 14;
  }

  // Footer note
  drawSectionHeader("Future Direction");
  const focusLines = wrapText(
    "Currently expanding into AI Engineering (Python, LLMs, Prompt Engineering, RAG, Vector Databases, Embeddings, AI Agents) and Forward Deployed Engineering (AI-powered product development, system architecture, rapid prototyping, enterprise integrations).",
    fontRegular,
    8.5,
    contentWidth
  );
  for (const line of focusLines) {
    ensureSpace(12);
    page.drawText(line, { x: marginX, y, size: 8.5, font: fontRegular, color: muted });
    y -= 12;
  }

  const pdfBytes = await pdfDoc.save();

  return new NextResponse(new Uint8Array(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Vaishnavu-P-Resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
