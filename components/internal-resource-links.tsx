import Link from "next/link";
import {
  ChevronRight,
  Eye,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Presentation,
} from "lucide-react";

type Format =
  | "pdf"
  | "doc"
  | "docx"
  | "xls"
  | "xlsx"
  | "csv"
  | "jpg"
  | "jpeg"
  | "png"
  | "webp"
  | "svg"
  | "ppt"
  | "pptx"
  | "rtf"
  | "txt"
  | "odt"
  | "ods"
  | "odp"
  | "epub"
  | "mobi"
  | "azw"
  | "azw3"
  | "lit"
  | "html"
  | "xml"
  | "zip"
  | "tiff"
  | "bmp"
  | "heic"
  | "gif"
  | "pages"
  | "numbers"
  | "key"
  | "dcm"
  | "dicom";

type Props = {
  currentSlug: string;

  inputFormat?: Format;
  outputFormat?: Format;

  showSamples?: boolean;
  showViewers?: boolean;
  showHeading?: boolean;

  className?: string;

  theme?: {
    primary?: string;
  };
};

/* =========================================================
   SAMPLE FILE ROUTES
========================================================= */

const SAMPLE_ROUTES: Partial<Record<Format, string>> = {
  pdf: "/sample-files/pdf/",
  doc: "/sample-files/doc/",
  docx: "/sample-files/docx/",
  xls: "/sample-files/xls/",
  xlsx: "/sample-files/xlsx/",
  csv: "/sample-files/csv/",

  jpg: "/sample-files/jpg/",
  jpeg: "/sample-files/jpeg/",
  png: "/sample-files/png/",
  webp: "/sample-files/webp/",
  svg: "/sample-files/svg/",
  gif: "/sample-files/gif/",
  tiff: "/sample-files/tiff/",
  bmp: "/sample-files/bmp/",
  heic: "/sample-files/heic/",

  ppt: "/sample-files/ppt/",
  pptx: "/sample-files/pptx/",

  rtf: "/sample-files/rtf/",
  txt: "/sample-files/txt/",

  /* =======================================================
     APPLE iWORK
  ======================================================= */

  pages: "/sample-files/pages/",
  numbers: "/sample-files/numbers/",
  key: "/sample-files/key/",

  odt: "/sample-files/odt/",
  ods: "/sample-files/ods/",
  odp: "/sample-files/odp/",

  /* =======================================================
     EBOOKS
  ======================================================= */

  epub: "/sample-files/epub/",
  mobi: "/sample-files/mobi/",
  azw: "/sample-files/azw/",
  azw3: "/sample-files/azw3/",
  lit: "/sample-files/lit/",

  html: "/sample-files/html/",
  xml: "/sample-files/xml/",
  zip: "/sample-files/zip/",

  /* =======================================================
     MEDICAL
  ======================================================= */

  dcm: "/sample-files/dcm/",
  dicom: "/sample-files/dicom/",
};

/* =========================================================
   VIEWER ROUTES
========================================================= */

const VIEWER_ROUTES: Partial<Record<Format, string>> = {
  pdf: "/pdf-viewer/",
  docx: "/docx-viewer/",
  xlsx: "/xlsx-viewer/",
  pptx: "/pptx-viewer/",
};

/* =========================================================
   FORMAT LABELS
========================================================= */

const FORMAT_LABELS: Record<string, string> = {
  pdf: "PDF",

  doc: "DOC",
  docx: "DOCX",

  xls: "Excel XLS",
  xlsx: "Excel XLSX",

  csv: "CSV",

  jpg: "JPG",
  jpeg: "JPEG",
  png: "PNG",
  webp: "WebP",
  svg: "SVG",
  gif: "GIF",
  tiff: "TIFF",
  bmp: "BMP",
  heic: "HEIC",

  ppt: "PowerPoint PPT",
  pptx: "PowerPoint PPTX",

  rtf: "RTF",
  txt: "TXT",

  odt: "ODT",
  ods: "ODS",
  odp: "ODP",

  /* EBOOKS */

  epub: "EPUB",
  mobi: "MOBI",
  azw: "AZW",
  azw3: "AZW3",
  lit: "LIT",

  html: "HTML",
  xml: "XML",
  zip: "ZIP",

  /* APPLE iWORK */

  pages: "Pages",
  numbers: "Numbers",
  key: "Keynote",

  /* MEDICAL */

  dcm: "DCM",
  dicom: "DICOM",
};

/* =========================================================
   FORMAT NAME
========================================================= */

function formatName(format: string) {
  return FORMAT_LABELS[format] || format.toUpperCase();
}

/* =========================================================
   ICON
========================================================= */

function getSampleIcon(format: string) {
  if (
    [
      "xls",
      "xlsx",
      "csv",
      "ods",
      "numbers",
    ].includes(format)
  ) {
    return FileSpreadsheet;
  }

  if (
    [
      "jpg",
      "jpeg",
      "png",
      "webp",
      "svg",
      "gif",
      "tiff",
      "bmp",
      "heic",
    ].includes(format)
  ) {
    return ImageIcon;
  }

  if (
    [
      "ppt",
      "pptx",
      "odp",
      "key",
    ].includes(format)
  ) {
    return Presentation;
  }

  return FileText;
}

/* =========================================================
   INPUT FORMAT DETECTION
========================================================= */

function getInputFormatsFromSlug(slug: string): Format[] {
  const formats = new Set<Format>();

  const normalizedSlug = slug
    .toLowerCase()
    .replace(/^\/|\/$/g, "");

  /* =======================================================
     EXACT FILE EXTENSION TOOLS
  ======================================================= */

  const extensionFormats: Format[] = [
    "pdf",
    "doc",
    "docx",
    "xls",
    "xlsx",
    "csv",

    "jpg",
    "jpeg",
    "png",
    "webp",
    "svg",
    "gif",
    "tiff",
    "bmp",
    "heic",

    "ppt",
    "pptx",

    "rtf",
    "txt",

    "odt",
    "ods",
    "odp",

    "epub",
    "mobi",

    "html",
    "xml",
    "zip",

    /* Apple iWork */

    "pages",
    "numbers",
    "key",

    /* Medical */

    "dcm",
    "dicom",
  ];

  for (const format of extensionFormats) {
    if (normalizedSlug.startsWith(`${format}-to-`)) {
      formats.add(format);
    }
  }

  /* =======================================================
     WORD
     
     word-to-pdf
     => DOC + DOCX
  ======================================================= */

  if (normalizedSlug.startsWith("word-to-")) {
    formats.add("doc");
    formats.add("docx");
  }

  /* =======================================================
     EXCEL

     excel-to-pdf
     => XLS + XLSX
  ======================================================= */

  if (normalizedSlug.startsWith("excel-to-")) {
    formats.add("xls");
    formats.add("xlsx");
  }

  /* =======================================================
     iWORK

     iwork-to-pdf
     => Pages + Numbers + Keynote

     IMPORTANT:
     Use "numbers", NOT "number".
  ======================================================= */

  if (normalizedSlug.startsWith("iwork-to-")) {
    formats.add("pages");
    formats.add("numbers");
    formats.add("key");
  }

  /* =======================================================
     POWERPOINT

     powerpoint-to-pdf
     => PPT + PPTX
  ======================================================= */

  if (normalizedSlug.startsWith("powerpoint-to-")) {
    formats.add("ppt");
    formats.add("pptx");
  }

  /* =======================================================
     EBOOKS
  ======================================================= */

  if (
    normalizedSlug.includes("ebook") ||
    normalizedSlug.includes("ebooks")
  ) {
    formats.add("epub");
    formats.add("mobi");
    formats.add("azw");
    formats.add("azw3");
    formats.add("lit");
  }

  /* =======================================================
     DICOM
  ======================================================= */

  if (normalizedSlug.startsWith("dicom-to-")) {
    formats.add("dicom");
  }

  if (normalizedSlug.startsWith("dcm-to-")) {
    formats.add("dcm");
  }

  /* =======================================================
     GENERIC DICOM / MEDICAL TOOLS
  ======================================================= */

  const dicomKeywords = [
    "dicom",
    "dcm",
  ];

  if (
    dicomKeywords.some((keyword) =>
      normalizedSlug.includes(keyword)
    )
  ) {
    formats.add("dicom");
    formats.add("dcm");
  }

  /* =======================================================
     GENERIC IMAGE TOOLS
  ======================================================= */

  const genericImageTools = [
    "convert-images",
    "resize-images",
    "crop-images",
    "rotate-images",
    "compress-images",
  ];

  if (genericImageTools.includes(normalizedSlug)) {
    formats.add("jpg");
    formats.add("jpeg");
    formats.add("png");
    formats.add("webp");
  }

  /* =======================================================
     IMAGES TO PPT
  ======================================================= */

  if (normalizedSlug === "images-to-ppt") {
    formats.add("jpg");
    formats.add("jpeg");
    formats.add("png");
    formats.add("webp");
  }

  /* =======================================================
     PPT TO IMAGES
  ======================================================= */

  if (normalizedSlug === "ppt-to-images") {
    formats.add("ppt");
    formats.add("pptx");
  }

  /* =======================================================
     OCR IMAGE TOOLS
  ======================================================= */

  const ocrTools = [
    "image-to-text",
    "ocr-image",
    "handwriting-ocr",
  ];

  if (ocrTools.includes(normalizedSlug)) {
    formats.add("jpg");
    formats.add("jpeg");
    formats.add("png");
    formats.add("webp");
    formats.add("tiff");
  }

  return Array.from(formats);
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export function InternalResourceLinks({
  currentSlug,
  inputFormat,
  outputFormat,
  showSamples = true,
  showViewers = true,
  showHeading = true,
  className = "",
  theme,
}: Props) {
  /*
   * IMPORTANT:
   * Samples are based ONLY on INPUT format.
   *
   * outputFormat is intentionally NOT used here.
   *
   * Examples:
   *
   * txt-to-pdf
   * => TXT sample only
   *
   * pdf-to-word
   * => PDF sample only
   *
   * word-to-pdf
   * => DOC + DOCX samples
   *
   * iwork-to-pdf
   * => Pages + Numbers + Keynote samples
   */

  const formats = inputFormat
    ? [inputFormat]
    : getInputFormatsFromSlug(currentSlug);

  /* Remove duplicates */

  const uniqueFormats = Array.from(
    new Set(formats)
  );

  const resources: Array<{
    key: string;
    href: string;
    title: string;
    description: string;
    type: "sample" | "viewer";
    format: Format;
  }> = [];

  /* =======================================================
     SAMPLE FILES
  ======================================================= */

  if (showSamples) {
    for (const format of uniqueFormats) {
      const href = SAMPLE_ROUTES[format];

      if (!href) continue;

      resources.push({
        key: `sample-${format}`,
        href,
        format,
        type: "sample",

        title: `Free ${formatName(
          format
        )} Sample Files`,

        description: `Download free ${formatName(
          format
        )} sample files for testing and conversion.`,
      });
    }
  }

  /* =======================================================
     VIEWERS
  ======================================================= */

  if (showViewers) {
    for (const format of uniqueFormats) {
      const href = VIEWER_ROUTES[format];

      if (!href) continue;

      resources.push({
        key: `viewer-${format}`,
        href,
        format,
        type: "viewer",

        title: `Free Online ${formatName(
          format
        )} Viewer`,

        description: `View ${formatName(
          format
        )} files online directly in your browser.`,
      });
    }
  }

  /* Nothing available */

  if (!resources.length) {
    return null;
  }

  const primaryColor =
    theme?.primary || "#D24726";

  /* =======================================================
     UI
  ======================================================= */

  return (
    <section
      aria-labelledby={`file-resources-${currentSlug}`}
      className={`mx-auto max-w-[960px] px-5 py-10 ${className}`}
    >
      <div className="rounded-2xl border border-[#e4e7e9] bg-white p-5 shadow-[0_4px_18px_rgba(16,45,71,0.04)] sm:p-6">

        {showHeading && (
          <>
            <h2
              id={`file-resources-${currentSlug}`}
              className="text-xl font-bold text-[#102d47] sm:text-2xl"
              style={{
                color: primaryColor,
              }}
            >
              Helpful File Resources
            </h2>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#6d8398] sm:text-base">
              Test your files with free sample files or view
              supported documents online using FreePDFConvert.
            </p>
          </>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2">

          {resources.map((resource) => {
            const Icon =
              resource.type === "viewer"
                ? Eye
                : getSampleIcon(resource.format);

            return (
              <Link
                key={resource.key}
                href={resource.href}
                aria-label={resource.title}
                className="group flex min-w-0 items-center gap-4 rounded-xl border border-[#e4e7e9] bg-[#faf7f4] p-4 transition hover:border-[#df573f] hover:bg-white hover:shadow-sm"
              >
                {/* Icon */}

                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff1ed] text-[#df573f]"
                  aria-hidden="true"
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.8}
                  />
                </span>

                {/* Text */}

                <span className="min-w-0 flex-1">

                  <span className="block font-semibold text-[#102d47] transition group-hover:text-[#df573f]">
                    {resource.title}
                  </span>

                  <span className="mt-1 block text-xs leading-5 text-[#7890a5]">
                    {resource.description}
                  </span>

                </span>

                {/* Arrow */}

                <ChevronRight
                  className="h-5 w-5 shrink-0 text-[#94a5b4] transition group-hover:translate-x-0.5 group-hover:text-[#df573f]"
                  aria-hidden="true"
                />
              </Link>
            );
          })}

        </div>
      </div>
    </section>
  );
}