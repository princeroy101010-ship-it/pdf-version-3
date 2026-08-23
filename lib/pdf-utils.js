// Shared low-level PDF utility functions used by individual tool converters.
// These are generic library wrappers, not tool-specific business logic.

/** pdf.js 5 uses the not-yet-shipped Map.prototype.getOrInsert* proposal when rendering. */
function polyfillMapGetOrInsert() {
  const proto = Map.prototype;
  if (typeof proto["getOrInsert"] !== "function") {
    proto["getOrInsert"] = function (key, value) {
      if (!this.has(key)) this.set(key, value);
      return this.get(key);
    };
  }
  if (typeof proto["getOrInsertComputed"] !== "function") {
    proto["getOrInsertComputed"] = function (key, compute) {
      if (!this.has(key)) this.set(key, compute(key));
      return this.get(key);
    };
  }
}

export async function loadPdfjs() {
  polyfillMapGetOrInsert();
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;
  return pdfjs;
}

export async function loadPdfDocument(file) {
  const { PDFDocument } = await import("pdf-lib");
  return PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
}

export async function zipFiles(entries, filename) {
  const JSZip = (await import("jszip")).default;
  const zip = new JSZip();
  for (const entry of entries) zip.file(entry.name, entry.data);
  const blob = await zip.generateAsync({ type: "blob" });
  return { blob, filename };
}

export function pdfBlob(bytes) {
  return new Blob([new Uint8Array(bytes).buffer], { type: "application/pdf" });
}

export function baseName(name) {
  return name.replace(/\.[^./\\]+$/, "");
}

export function replaceExtension(name, ext) {
  return `${baseName(name)}.${ext}`;
}

export async function extractPdfPages(file) {
  const pdfjs = await loadPdfjs();
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data }).promise;
  const pages = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const lines = new Map();

    for (const item of content.items) {
      if (!("str" in item) || item.str.trim() === "") continue;
      const y = Math.round(item.transform[5] ?? 0);
      const bucket = lines.get(y);
      if (bucket) bucket.push(item.str);
      else lines.set(y, [item.str]);
    }

    pages.push(
      [...lines.entries()]
        .sort((a, b) => b[0] - a[0])
        .map(([, parts]) => parts.join(" ").replace(/\s+/g, " ").trim())
        .filter(Boolean),
    );
    page.cleanup();
  }

  await pdf.cleanup();
  return pages;
}

export function assertHasText(pages) {
  if (pages.every((lines) => lines.length === 0)) {
    throw new Error(
      "This PDF has no extractable text — it looks like a scanned document, which needs OCR.",
    );
  }
}

export async function renderPdfToImages(file, mime, scale = 2) {
  const pdfjs = await loadPdfjs();
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data }).promise;
  const images = [];
  const ext = mime === "image/jpeg" ? "jpg" : "png";

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your browser blocked canvas rendering.");
    if (mime === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    await page.render({ canvas, canvasContext: context, viewport }).promise;
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, mime, mime === "image/jpeg" ? 0.92 : undefined),
    );
    if (!blob) throw new Error("Could not encode page image.");
    images.push({ name: `page-${String(pageNumber).padStart(3, "0")}.${ext}`, data: blob });
    page.cleanup();
  }

  await pdf.cleanup();
  return images;
}
