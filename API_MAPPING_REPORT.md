# API Migration Report — 113 Tools

## Summary

- **Total tools mapped:** 113
<<<<<<< HEAD
- **API Base URL:** `https://cryptonewstrend.com`
=======
- **API Base URL:** `https://resourcepool-pool.shop`
>>>>>>> origin/main
- **Env Variable:** `NEXT_PUBLIC_API_BASE_URL`
- **Old API system:** Removed
- **New API system:** Per-tool endpoints with job polling

## Architecture

- `lib/api-config.js` — Centralized tool → endpoint mapping (113 tools)
- `lib/api.js` — Core API client (JWT auth, fetch wrapper, XHR upload)
- `lib/storage.js` — Upload functions (`/api/v1/uploads/`)
- `lib/convert.js` — Per-tool job submission + job status polling + download
- `lib/backend-integration.js` — Orchestration: submit → poll → download
- `components/tool-converter/client.jsx` — Unified tool component with tool-specific UI
- All 113 tool pages updated to use `ToolConverter`

## API Endpoint Categories

| Category | Base Path | Tools |
|----------|-----------|-------|
| Conversion | /api/v1/convert/ | 52 |
| PDF Editing | /api/v1/pdf/ | 21 |
| Security | /api/v1/security/ | 6 |
| Annotation | /api/v1/annotate/ | 10 |
| Signatures | /api/v1/signatures/ | 4 |
| OCR | /api/v1/ocr/ | 5 |
| Images | /api/v1/images/ | 7 |
| AI | /api/v1/ai/ | 8 |

## Job Management Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/v1/jobs/ | List user's jobs |
| GET | /api/v1/jobs/{job_id}/ | Get job status |
| GET | /api/v1/jobs/{job_id}/details/ | Get download URL |
| POST | /api/v1/jobs/{job_id}/cancel/ | Cancel job |
| POST | /api/v1/jobs/{job_id}/retry/ | Retry job |

## Upload Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/v1/uploads/ | Upload file(s) |
| POST | /api/v1/uploads/chunk/init/ | Init chunked upload |
| POST | /api/v1/uploads/chunk/append/ | Upload chunk |
| POST | /api/v1/uploads/chunk/complete/ | Complete chunked upload |
| POST | /api/v1/uploads/remote-url/ | Upload from URL |
| POST | /api/v1/uploads/cloud/ | Upload from cloud |
| GET | /api/v1/uploads/{upload_id}/status/ | Upload status |

## Full Tool Mapping

| # | Tool | Slug | API Endpoint | Method | Status |
|---|------|------|-------------|--------|--------|
| 1 | Word To PDF | `word-to-pdf` | `/api/v1/convert/word-to-pdf/` | POST | ✅ |
| 2 | PDF To Word | `pdf-to-word` | `/api/v1/convert/pdf-to-word/` | POST | ✅ |
| 3 | Excel To PDF | `excel-to-pdf` | `/api/v1/convert/excel-to-pdf/` | POST | ✅ |
| 4 | PDF To Excel | `pdf-to-excel` | `/api/v1/convert/pdf-to-excel/` | POST | ✅ |
| 5 | Powerpoint To PDF | `powerpoint-to-pdf` | `/api/v1/convert/powerpoint-to-pdf/` | POST | ✅ |
| 6 | PDF To Powerpoint | `pdf-to-powerpoint` | `/api/v1/convert/pdf-to-powerpoint/` | POST | ✅ |
| 7 | JPG To PDF | `jpg-to-pdf` | `/api/v1/convert/jpg-to-pdf/` | POST | ✅ |
| 8 | PNG To PDF | `png-to-pdf` | `/api/v1/convert/png-to-pdf/` | POST | ✅ |
| 9 | WebP To PDF | `webp-to-pdf` | `/api/v1/convert/webp-to-pdf/` | POST | ✅ |
| 10 | TIFF To PDF | `tiff-to-pdf` | `/api/v1/convert/tiff-to-pdf/` | POST | ✅ |
| 11 | HEIC To PDF | `heic-to-pdf` | `/api/v1/convert/heic-to-pdf/` | POST | ✅ |
| 12 | SVG To PDF | `svg-to-pdf` | `/api/v1/convert/svg-to-pdf/` | POST | ✅ |
| 13 | PDF To JPG | `pdf-to-jpg` | `/api/v1/convert/pdf-to-jpg/` | POST | ✅ |
| 14 | PDF To PNG | `pdf-to-png` | `/api/v1/convert/pdf-to-png/` | POST | ✅ |
| 15 | PDF To SVG | `pdf-to-svg` | `/api/v1/convert/pdf-to-svg/` | POST | ✅ |
| 16 | PDF To TIFF | `pdf-to-tiff` | `/api/v1/convert/pdf-to-tiff/` | POST | ✅ |
| 17 | PDF To WebP | `pdf-to-webp` | `/api/v1/convert/pdf-to-webp/` | POST | ✅ |
| 18 | PDF To PDFa | `pdf-to-pdfa` | `/api/v1/convert/pdf-to-pdfa/` | POST | ✅ |
| 19 | PDF To RTF | `pdf-to-rtf` | `/api/v1/convert/pdf-to-rtf/` | POST | ✅ |
| 20 | PDF To HTML | `pdf-to-html` | `/api/v1/convert/pdf-to-html/` | POST | ✅ |
| 21 | PDF To MOBI | `pdf-to-mobi` | `/api/v1/convert/pdf-to-mobi/` | POST | ✅ |
| 22 | PDF To EPUB | `pdf-to-epub` | `/api/v1/convert/pdf-to-epub/` | POST | ✅ |
| 23 | PDF To BMP | `pdf-to-bmp` | `/api/v1/convert/pdf-to-bmp/` | POST | ✅ |
| 24 | PDF To GIF | `pdf-to-gif` | `/api/v1/convert/pdf-to-gif/` | POST | ✅ |
| 25 | PDF To TXT | `pdf-to-txt` | `/api/v1/convert/pdf-to-txt/` | POST | ✅ |
| 26 | PDF To Zip | `pdf-to-zip` | `/api/v1/convert/pdf-to-zip/` | POST | ✅ |
| 27 | CSV To Excel | `csv-to-excel` | `/api/v1/convert/csv-to-excel/` | POST | ✅ |
| 28 | Excel To CSV | `excel-to-csv` | `/api/v1/convert/excel-to-csv/` | POST | ✅ |
| 29 | JSON To Excel | `json-to-excel` | `/api/v1/convert/json-to-excel/` | POST | ✅ |
| 30 | Excel To JSON | `excel-to-json` | `/api/v1/convert/excel-to-json/` | POST | ✅ |
| 31 | Images To PPT | `images-to-ppt` | `/api/v1/convert/images-to-powerpoint/` | POST | ✅ |
| 32 | PPT To Images | `ppt-to-images` | `/api/v1/convert/powerpoint-to-images/` | POST | ✅ |
| 33 | PDF Converter | `pdf-converter` | `/api/v1/convert/pdf-converter/` | POST | ✅ |
| 34 | Word To HTML | `word-to-html` | `/api/v1/convert/word-to-html/` | POST | ✅ |
| 35 | Word To JPG | `word-to-jpg` | `/api/v1/convert/word-to-jpg/` | POST | ✅ |
| 36 | HTML To PDF | `html-to-pdf` | `/api/v1/convert/html-to-pdf/` | POST | ✅ |
| 37 | RTF To PDF | `rtf-to-pdf` | `/api/v1/convert/rtf-to-pdf/` | POST | ✅ |
| 38 | TXT To PDF | `txt-to-pdf` | `/api/v1/convert/txt-to-pdf/` | POST | ✅ |
| 39 | XML To PDF | `xml-to-pdf` | `/api/v1/convert/xml-to-pdf/` | POST | ✅ |
| 40 | EPUB To PDF | `epub-to-pdf` | `/api/v1/convert/epub-to-pdf/` | POST | ✅ |
| 41 | MOBI To PDF | `mobi-to-pdf` | `/api/v1/convert/mobi-to-pdf/` | POST | ✅ |
| 42 | eBooks To PDF | `ebooks-to-pdf` | `/api/v1/convert/ebooks-to-pdf/` | POST | ✅ |
| 43 | ODT To PDF | `odt-to-pdf` | `/api/v1/convert/odt-to-pdf/` | POST | ✅ |
| 44 | ODS To PDF | `ods-to-pdf` | `/api/v1/convert/ods-to-pdf/` | POST | ✅ |
| 45 | ODP To PDF | `odp-to-pdf` | `/api/v1/convert/odp-to-pdf/` | POST | ✅ |
| 46 | Openoffice To PDF | `openoffice-to-pdf` | `/api/v1/convert/openoffice-to-pdf/` | POST | ✅ |
| 47 | iWork To PDF | `iwork-to-pdf` | `/api/v1/convert/iwork-to-pdf/` | POST | ✅ |
| 48 | Publisher To PDF | `publisher-to-pdf` | `/api/v1/convert/publisher-to-pdf/` | POST | ✅ |
| 49 | Autocad To PDF | `autocad-to-pdf` | `/api/v1/convert/autocad-to-pdf/` | POST | ✅ |
| 50 | DICOM To PDF | `dicom-to-pdf` | `/api/v1/convert/dicom-to-pdf/` | POST | ✅ |
| 51 | Batch PDF Converter | `batch-pdf-converter` | `/api/v1/convert/batch-pdf-converter/` | POST | ✅ |
| 52 | Zip To PDF | `zip-to-pdf` | `/api/v1/convert/zip-to-pdf/` | POST | ✅ |
| 53 | Compress PDF | `compress-pdf` | `/api/v1/pdf/compress/` | POST | ✅ |
| 54 | Merge PDF | `merge-pdf` | `/api/v1/pdf/merge/` | POST | ✅ |
| 55 | Split PDF | `split-pdf` | `/api/v1/pdf/split/` | POST | ✅ |
| 56 | Rotate PDF | `rotate-pdf` | `/api/v1/pdf/rotate/` | POST | ✅ |
| 57 | Crop PDF | `crop-pdf` | `/api/v1/pdf/crop/` | POST | ✅ |
| 58 | Delete PDF Pages | `delete-pdf-pages` | `/api/v1/pdf/delete-pages/` | POST | ✅ |
| 59 | Duplicate PDF Pages | `duplicate-pdf-pages` | `/api/v1/pdf/duplicate-pages/` | POST | ✅ |
| 60 | Extract PDF Pages | `extract-pdf-pages` | `/api/v1/pdf/extract-pages/` | POST | ✅ |
| 61 | Resize PDF Pages | `resize-pdf-pages` | `/api/v1/pdf/resize-pages/` | POST | ✅ |
| 62 | Reorder PDF Pages | `reorder-pdf-pages` | `/api/v1/pdf/reorder-pages/` | POST | ✅ |
| 63 | Repair PDF | `repair-pdf` | `/api/v1/pdf/repair/` | POST | ✅ |
| 64 | Flatten PDF | `flatten-pdf` | `/api/v1/pdf/flatten/` | POST | ✅ |
| 65 | Compare PDFs | `compare-pdfs` | `/api/v1/pdf/compare/` | POST | ✅ |
| 66 | Redact PDF | `redact-pdf` | `/api/v1/pdf/redact/` | POST | ✅ |
| 67 | PDF Optimizer | `pdf-optimizer` | `/api/v1/pdf/optimize/` | POST | ✅ |
| 68 | Print Ready PDF | `print-ready-pdf` | `/api/v1/pdf/print-ready/` | POST | ✅ |
| 69 | PDF A Converter | `pdf-a-converter` | `/api/v1/pdf/pdfa-converter/` | POST | ✅ |
| 70 | PDF Booklet Creator | `pdf-booklet-creator` | `/api/v1/pdf/booklet/` | POST | ✅ |
| 71 | PDF Page Counter | `pdf-page-counter` | `/api/v1/pdf/page-counter/` | POST | ✅ |
| 72 | PDF File Size Checker | `pdf-file-size-checker` | `/api/v1/pdf/file-size-checker/` | POST | ✅ |
| 73 | PDF Metadata Editor | `pdf-metadata-editor` | `/api/v1/pdf/metadata-editor/` | POST | ✅ |
| 74 | Protect PDF | `protect-pdf` | `/api/v1/security/protect/` | POST | ✅ |
| 75 | Unlock PDF | `unlock-pdf` | `/api/v1/security/unlock/` | POST | ✅ |
| 76 | Encrypt PDF | `encrypt-pdf` | `/api/v1/security/encrypt/` | POST | ✅ |
| 77 | Decrypt PDF | `decrypt-pdf` | `/api/v1/security/decrypt/` | POST | ✅ |
| 78 | Remove PDF Password | `remove-pdf-password` | `/api/v1/security/remove-password/` | POST | ✅ |
| 79 | Change PDF Password | `change-pdf-password` | `/api/v1/security/change-password/` | POST | ✅ |
| 80 | Add Watermark | `add-watermark` | `/api/v1/annotate/watermark/` | POST | ✅ |
| 81 | Remove Watermark | `remove-watermark` | `/api/v1/annotate/remove-watermark/` | POST | ✅ |
| 82 | Add Header Footer | `add-header-footer` | `/api/v1/annotate/header-footer/` | POST | ✅ |
| 83 | Add Page Numbers | `add-page-numbers` | `/api/v1/annotate/page-numbers/` | POST | ✅ |
| 84 | Add Text To PDF | `add-text-to-pdf` | `/api/v1/annotate/add-text/` | POST | ✅ |
| 85 | Highlight PDF | `highlight-pdf` | `/api/v1/annotate/highlight/` | POST | ✅ |
| 86 | Draw On PDF | `draw-on-pdf` | `/api/v1/annotate/draw/` | POST | ✅ |
| 87 | Annotate PDF | `annotate-pdf` | `/api/v1/annotate/annotate/` | POST | ✅ |
| 88 | Fill PDF Form | `fill-pdf-form` | `/api/v1/annotate/fill-form/` | POST | ✅ |
| 89 | Edit PDF | `edit-pdf` | `/api/v1/annotate/edit/` | POST | ✅ |
| 90 | Sign PDF | `sign-pdf` | `/api/v1/signatures/sign/` | POST | ✅ |
| 91 | Esign PDF | `esign-pdf` | `/api/v1/signatures/esign/` | POST | ✅ |
| 92 | Certificate Sign PDF | `certificate-sign-pdf` | `/api/v1/signatures/certificate-sign/` | POST | ✅ |
| 93 | Verify PDF Signature | `verify-pdf-signature` | `/api/v1/signatures/verify/` | POST | ✅ |
| 94 | OCR PDF | `ocr-pdf` | `/api/v1/ocr/pdf/` | POST | ✅ |
| 95 | OCR Image | `ocr-image` | `/api/v1/ocr/image-to-text/` | POST | ✅ |
| 96 | Image To Text | `image-to-text` | `/api/v1/ocr/image-to-text/` | POST | ✅ |
| 97 | Handwriting OCR | `handwriting-ocr` | `/api/v1/ocr/handwriting/` | POST | ✅ |
| 98 | Scanned PDF To Searchable | `scanned-pdf-to-searchable` | `/api/v1/ocr/searchable-pdf/` | POST | ✅ |
| 99 | Compress Images | `compress-images` | `/api/v1/images/compress/` | POST | ✅ |
| 100 | Convert Images | `convert-images` | `/api/v1/images/convert/` | POST | ✅ |
| 101 | Resize Images | `resize-images` | `/api/v1/images/resize/` | POST | ✅ |
| 102 | Crop Images | `crop-images` | `/api/v1/images/crop/` | POST | ✅ |
| 103 | Rotate Images | `rotate-images` | `/api/v1/images/rotate/` | POST | ✅ |
| 104 | Remove Background | `remove-background` | `/api/v1/images/remove-background/` | POST | ✅ |
| 105 | Extract PDF Images | `extract-pdf-images` | `/api/v1/images/extract-pdf-images/` | POST | ✅ |
| 106 | AI Document Qa | `ai-document-qa` | `/api/v1/ai/document-qa/` | POST | ✅ |
| 107 | AI Invoice Reader | `ai-invoice-reader` | `/api/v1/ai/invoice-reader/` | POST | ✅ |
| 108 | AI PDF Chat | `ai-pdf-chat` | `/api/v1/ai/pdf-chat/` | POST | ✅ |
| 109 | AI PDF Rewrite | `ai-pdf-rewrite` | `/api/v1/ai/pdf-rewrite/` | POST | ✅ |
| 110 | AI PDF Summary | `ai-pdf-summary` | `/api/v1/ai/pdf-summary/` | POST | ✅ |
| 111 | AI PDF Translator | `ai-pdf-translator` | `/api/v1/ai/pdf-translator/` | POST | ✅ |
| 112 | AI Resume Parser | `ai-resume-parser` | `/api/v1/ai/resume-parser/` | POST | ✅ |
| 113 | AI Table Extraction | `ai-table-extraction` | `/api/v1/ai/table-extraction/` | POST | ✅ |

## Cleanup Summary

### Removed:
- Old `lib/api.js` single-endpoint conversion system (`/api/v1/convert/` with tool_id)
- Old `lib/storage.js` upload endpoint (`/api/v1/upload/` → now `/api/v1/uploads/`)
- Old `lib/convert.js` single conversion + status + download endpoints
- Old `lib/backend-integration.js` upload-then-convert pattern
- 31 old tool-specific component directories (compress-pdf, merge-pdf, split-pdf, etc.)
- Old `components/upload-zone/client.jsx` (replaced by `tool-converter/client.jsx`)
- Old `NEXT_PUBLIC_API_URL` env variable (replaced by `NEXT_PUBLIC_API_BASE_URL`)
<<<<<<< HEAD
- Old `www.cryptonewstrend.com` domain (now `cryptonewstrend.com`)
=======
- Old `www.resourcepool-pool.shop` domain (now `resourcepool-pool.shop`)
>>>>>>> origin/main
- Client-side conversion code (pdf-lib, jszip) — all processing now server-side
- Old audit/task markdown files
- `batch_update.py` and other dev scripts

### Added:
- `lib/api-config.js` — Centralized 113-tool endpoint mapping
- `components/tool-converter/client.jsx` — Unified component with tool-specific options UI
- Per-tool API endpoints (convert, pdf, security, annotate, signatures, ocr, images, ai)
- New job management system (`/api/v1/jobs/`)
- New uploads system (`/api/v1/uploads/` with chunked support)
- Tool-specific UI options (passwords, compression, rotation, page ranges, etc.)
- User-friendly error messages for all HTTP status codes
- File type validation

### Kept (backward compatibility):
- `lib/tool-api-mapping.js` — route-to-tool mapping (still used by some dashboard pages)
- `lib/pdf-utils.js` — PDF utility functions (may be used by dashboard)
- All UI components (site-header, site-footer, marketing-sections, tools-grid, tool-icons)
- All shadcn/ui components
- All page metadata, SEO structure, and branding