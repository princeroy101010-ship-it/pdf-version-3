# PDF Converter — Next.js App Router (Independent Tool Pages)

Converted from TanStack Router/Start to **Next.js App Router** with the same UI and functionality.

**Every tool has its own independent page and its own independent client component.** No dynamic routes, no shared tool page component, no shared upload card.

## Structure

```
app/
  layout.jsx              → Root layout (fonts, metadata, global styles)
  page.jsx                → Home page (/)
  tools/page.jsx           → All tools listing (/tools)
  pdf-to-excel/
    page.jsx              → Independent page — imports its own client only
  pdf-to-word/
    page.jsx              → Independent page — imports its own client only
  merge-pdf/
    page.jsx              → Independent page — imports its own client only
  ... (29 tool folders total, each with page.jsx)
  not-found.jsx            → 404 page
  error.jsx               → Error boundary (client component)
  globals.css             → Tailwind + design system

components/
  pdf-to-excel/
    client.jsx            → Independent client: own upload UI + own converter logic
  pdf-to-word/
    client.jsx            → Independent client: own upload UI + own converter logic
  merge-pdf/
    client.jsx            → Independent client: own upload UI + own converter logic
  ... (29 tool client folders total, each with client.jsx)
  site-header.jsx         → Shared site header (generic, not tool-specific)
  site-footer.jsx         → Shared site footer (generic, not tool-specific)
  tools-grid.jsx          → Shared tools grid (generic, not tool-specific)
  marketing-sections.jsx  → Shared HowTo / Features / ApiBanner
  ui/                     → shadcn/ui components (shared, generic)

lib/
  pdf-utils.js            → Shared low-level PDF helpers (loadPdfjs, extractPdfPages, etc.)
  tools.js                → Tool definitions list (used by ToolsGrid / SiteHeader)
  utils.js                → cn() utility

hooks/
  use-mobile.jsx          → Mobile breakpoint hook
```

## Key design rules

- **No dynamic routes** — every tool URL is a static folder: `app/pdf-to-excel/page.jsx`, `app/merge-pdf/page.jsx`, etc.
- **No shared tool component** — each `page.jsx` imports ONLY its own `client.jsx`.
- **Each client.jsx is self-contained** — own state, own upload card UI, own converter function, own file handling. Copy-pasted, not abstracted.
- **shadcn/ui stays shared** — Button, Card, Input, etc. are generic UI primitives, not tool-specific.
- **Low-level PDF helpers stay shared** — `loadPdfjs()`, `extractPdfPages()`, `loadPdfDocument()`, etc. are library wrappers in `lib/pdf-utils.js`, not tool business logic.
- **Each page is independently editable** without affecting other pages.

## Tools with converters (12)

These client components contain their own conversion logic:

| Tool | Converter |
|------|-----------|
| pdf-to-word | Extracts text → docx |
| pdf-to-excel | Extracts text → xlsx |
| pdf-to-jpg | Renders pages → JPG images |
| pdf-to-png | Renders pages → PNG images |
| jpg-to-pdf | Embeds images → PDF (multiple) |
| merge-pdf | Merges PDFs → one PDF (multiple) |
| split-pdf | Splits PDF → zip of single pages |
| rotate-pdf | Rotates all pages 90° |
| flatten-pdf | Flattens form fields |
| compress-pdf | Re-saves with object streams |
| repair-pdf | Rebuilds PDF structure |
| unlock-pdf | Copies pages to clean PDF |

## Tools without converters (17)

These show the upload UI but have no client-side conversion (same as original):

word-to-pdf, excel-to-pdf, powerpoint-to-pdf, autocad-to-pdf, openoffice-to-pdf, ebooks-to-pdf, iwork-to-pdf, publisher-to-pdf, dicom-to-pdf, pdf-to-powerpoint, extract-pdf-images, pdf-to-pdfa, protect-pdf, redact-pdf, pdf-converter, delete-pdf-pages, print-ready-pdf

## Getting started

```bash
npm install
npm run dev
```

Then open `https://www.resourcepool-pool.shop`.

## All routes (static)

```
/                      → Home
/tools                 → All tools listing
/pdf-to-excel          → PDF to Excel
/pdf-to-word           → PDF to Word
/pdf-to-jpg            → PDF to JPG
/pdf-to-png            → PDF to PNG
/merge-pdf             → Merge PDF
/split-pdf             → Split PDF
/rotate-pdf            → Rotate PDF
/flatten-pdf           → Flatten PDF
/compress-pdf          → Compress PDF
/repair-pdf            → Repair PDF
/unlock-pdf            → Unlock PDF
/jpg-to-pdf            → JPG to PDF
/word-to-pdf           → Word to PDF
/excel-to-pdf          → Excel to PDF
/powerpoint-to-pdf     → PowerPoint to PDF
/autocad-to-pdf        → AutoCAD to PDF
/openoffice-to-pdf     → OpenOffice to PDF
/ebooks-to-pdf         → eBooks to PDF
/iwork-to-pdf          → iWork to PDF
/publisher-to-pdf      → Publisher to PDF
/dicom-to-pdf          → DICOM to PDF
/pdf-to-powerpoint     → PDF to PowerPoint
/extract-pdf-images    → Extract PDF Images
/pdf-to-pdfa           → PDF to PDF/A
/protect-pdf           → Protect PDF
/redact-pdf            → Redact PDF
/pdf-converter         → PDF Converter
/delete-pdf-pages      → Delete PDF Pages
/print-ready-pdf       → Print-Ready PDF
```
