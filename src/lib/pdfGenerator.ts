import type { PolicyWhitepaper } from "@/data/research";

/**
 * Generates a valid, clean, self-contained PDF 1.4 Policy Brief document
 * with zero external runtime dependencies, using standard Type1 Helvetica/Times fonts.
 */
function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === "—" || ch === "–") return "-";
      if (ch === "‘" || ch === "’") return "'";
      if (ch === "“" || ch === "”") return '"';
      return " ";
    })
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if ((current + " " + word).trim().length <= maxChars) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function generateWhitepaperPdfBlob(wp: PolicyWhitepaper): Blob {
  const pageLines: { text: string; font: "F1" | "F2" | "F3"; size: number; color: string; gap: number }[] = [];

  // Header Banner Metadata
  pageLines.push({
    text: `POLICY BRIEF  |  ${wp.refCode}  |  ${wp.publishedDate.toUpperCase()}`,
    font: "F2",
    size: 9,
    color: "0.71 0.56 0.26 rg",
    gap: 18,
  });
  pageLines.push({
    text: "DR. ENGINEER ADVOCATE MOHAMMAD MOSTAFA KAMAL RUSSELL",
    font: "F2",
    size: 9.5,
    color: "0.04 0.10 0.18 rg",
    gap: 24,
  });

  // Title
  for (const line of wrapText(wp.title, 58)) {
    pageLines.push({
      text: line,
      font: "F2",
      size: 16,
      color: "0.04 0.10 0.18 rg",
      gap: 21,
    });
  }

  pageLines.push({
    text: `Category: ${wp.category}   |   ${wp.pages} Pages (Executive Policy Brief Edition)`,
    font: "F3",
    size: 10,
    color: "0.35 0.42 0.50 rg",
    gap: 24,
  });

  // Abstract
  pageLines.push({
    text: "EXECUTIVE ABSTRACT",
    font: "F2",
    size: 11,
    color: "0.71 0.56 0.26 rg",
    gap: 16,
  });
  for (const line of wrapText(wp.abstract, 86)) {
    pageLines.push({
      text: line,
      font: "F1",
      size: 10.5,
      color: "0.12 0.16 0.22 rg",
      gap: 15,
    });
  }
  pageLines.push({ text: "", font: "F1", size: 8, color: "0 0 0 rg", gap: 10 });

  // Recommendations
  pageLines.push({
    text: "KEY POLICY RECOMMENDATIONS",
    font: "F2",
    size: 11,
    color: "0.71 0.56 0.26 rg",
    gap: 16,
  });
  wp.keyRecommendations.forEach((rec, i) => {
    const wrapped = wrapText(`${i + 1}. ${rec}`, 84);
    wrapped.forEach((line, idx) => {
      pageLines.push({
        text: idx === 0 ? line : `   ${line}`,
        font: "F1",
        size: 10,
        color: "0.10 0.16 0.24 rg",
        gap: 14.5,
      });
    });
    pageLines.push({ text: "", font: "F1", size: 4, color: "0 0 0 rg", gap: 4 });
  });

  pageLines.push({ text: "", font: "F1", size: 8, color: "0 0 0 rg", gap: 10 });

  // Body Sections
  for (const section of wp.sections) {
    pageLines.push({
      text: section.heading.toUpperCase(),
      font: "F2",
      size: 11,
      color: "0.04 0.10 0.18 rg",
      gap: 18,
    });
    for (const line of wrapText(section.body, 86)) {
      pageLines.push({
        text: line,
        font: "F1",
        size: 10.5,
        color: "0.14 0.18 0.24 rg",
        gap: 15,
      });
    }
    pageLines.push({ text: "", font: "F1", size: 8, color: "0 0 0 rg", gap: 12 });
  }

  // Citation
  pageLines.push({
    text: "RECOMMENDED CITATION (APA)",
    font: "F2",
    size: 10,
    color: "0.71 0.56 0.26 rg",
    gap: 15,
  });
  for (const line of wrapText(wp.citationApa, 88)) {
    pageLines.push({
      text: line,
      font: "F3",
      size: 9.5,
      color: "0.25 0.30 0.38 rg",
      gap: 14,
    });
  }

  // Paginate lines across Letter/A4 pages (612 x 792 pt)
  const pages: string[] = [];
  let y = 730;
  let currentStream = "";

  const startNewPage = () => {
    // Subtle gold top rule & navy border line
    return [
      "0.04 0.10 0.18 RG 1.2 w 54 756 m 558 756 l S",
      "0.71 0.56 0.26 RG 0.8 w 54 752 m 558 752 l S",
    ].join("\n") + "\n";
  };

  currentStream = startNewPage();

  for (const item of pageLines) {
    if (y - item.gap < 68) {
      pages.push(currentStream);
      currentStream = startNewPage();
      y = 730;
    }
    if (item.text) {
      currentStream += `BT /${item.font} ${item.size} Tf ${item.color} 54 ${y.toFixed(1)} Td (${escapePdfText(item.text)}) Tj ET\n`;
    }
    y -= item.gap;
  }
  pages.push(currentStream);

  // Add footer page numbers
  const finalStreams = pages.map((stream, idx) => {
    const footer = [
      "0.85 0.82 0.74 RG 0.6 w 54 52 m 558 52 l S",
      `BT /F1 8.5 Tf 0.40 0.45 0.52 rg 54 38 Td (${escapePdfText(
        `Russell Civilization & Energy Law Archive  |  ${wp.refCode}`
      )}) Tj ET`,
      `BT /F1 8.5 Tf 0.40 0.45 0.52 rg 505 38 Td (Page ${idx + 1} of ${pages.length}) Tj ET`,
    ].join("\n");
    return stream + "\n" + footer;
  });

  // Assemble PDF objects
  const objects: string[] = [];
  const addObj = (body: string) => {
    objects.push(body);
    return objects.length;
  };

  const font1Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>");
  const font2Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
  const font3Id = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Times-Italic >>");

  const pageIds: number[] = [];
  const pagesPlaceholderId = addObj(""); // will fill after pages created

  for (const stream of finalStreams) {
    const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesPlaceholderId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font1Id} 0 R /F2 ${font2Id} 0 R /F3 ${font3Id} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesPlaceholderId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;
  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesPlaceholderId} 0 R >>`);

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  objects.forEach((obj, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${obj}\nendobj\n`;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

export function triggerWhitepaperDownload(wp: PolicyWhitepaper): void {
  const blob = generateWhitepaperPdfBlob(wp);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${wp.refCode}-Dr-Russell-Policy-Brief.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
