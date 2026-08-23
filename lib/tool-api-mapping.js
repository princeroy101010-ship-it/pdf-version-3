/**
 * Tool API mapping — maps frontend route slugs to backend tool_id values.
 * Backend tool IDs come from tools/definitions/*.py (113 tools total).
 */

const ROUTE_BACKEND_TOOL_MAP = {
  // Conversion hub
  "": "pdf_converter",
  "pdf-converter": "pdf_converter",
  "home": "pdf_converter",
  "batch-pdf-converter": "batch_pdf_converter",

  // Word
  "word-to-pdf": "word_to_pdf",
  "word-to-html": "word_to_html",
  "word-to-jpg": "word_to_jpg",
  "rtf-to-pdf": "rtf_to_pdf",
  "txt-to-pdf": "txt_to_pdf",
  "pdf-to-word": "pdf_to_word",
  "pdf-to-rtf": "pdf_to_rtf",
  "pdf-to-txt": "pdf_to_txt",

  // Excel
  "excel-to-pdf": "excel_to_pdf",
  "excel-to-csv": "excel_to_csv",
  "excel-to-json": "excel_to_json",
  "pdf-to-excel": "pdf_to_excel",
  "csv-to-excel": "csv_to_excel",
  "json-to-excel": "json_to_excel",

  // PowerPoint
  "powerpoint-to-pdf": "ppt_to_pdf",
  "pdf-to-powerpoint": "pdf_to_ppt",
  "images-to-ppt": "images_to_ppt",
  "ppt-to-images": "ppt_to_images",

  // Images
  "jpg-to-pdf": "jpg_to_pdf",
  "png-to-pdf": "png_to_pdf",
  "webp-to-pdf": "webp_to_pdf",
  "tiff-to-pdf": "tiff_to_pdf",
  "heic-to-pdf": "heic_to_pdf",
  "svg-to-pdf": "svg_to_pdf",
  "pdf-to-jpg": "pdf_to_jpg",
  "pdf-to-png": "pdf_to_png",
  "pdf-to-svg": "pdf_to_svg",
  "pdf-to-tiff": "pdf_to_tiff",
  "pdf-to-webp": "pdf_to_webp",
  "pdf-to-bmp": "pdf_to_bmp",
  "pdf-to-gif": "pdf_to_gif",
  "convert-images": "convert_images",
  "resize-images": "resize_images",
  "crop-images": "crop_images",
  "rotate-images": "rotate_images",
  "compress-images": "compress_images",
  "remove-background": "remove_background",
  "extract-pdf-images": "extract_images",

  // PDF Manipulation
  "compress-pdf": "compress_pdf",
  "merge-pdf": "merge_pdf",
  "split-pdf": "split_pdf",
  "rotate-pdf": "rotate_pdf",
  "crop-pdf": "crop_pdf",
  "delete-pdf-pages": "delete_pages",
  "duplicate-pdf-pages": "duplicate_pdf_pages",
  "extract-pdf-pages": "extract_pdf_pages",
  "reorder-pdf-pages": "reorder_pdf_pages",
  "resize-pdf-pages": "resize_pdf_pages",
  "protect-pdf": "protect_pdf",
  "unlock-pdf": "unlock_pdf",
  "remove-pdf-password": "remove_pdf_password",
  "encrypt-pdf": "encrypt_pdf",
  "decrypt-pdf": "decrypt_pdf",
  "change-pdf-password": "change_pdf_password",
  "redact-pdf": "redact_pdf",
  "flatten-pdf": "flatten_pdf",
  "repair-pdf": "repair_pdf",
  "print-ready-pdf": "print_ready_pdf",
  "pdf-to-pdfa": "pdf_to_pdfa",
  "pdf-a-converter": "pdfa_converter",
  "pdf-booklet-creator": "pdf_booklet_creator",
  "pdf-optimizer": "pdf_optimizer",
  "pdf-page-counter": "pdf_page_counter",
  "pdf-file-size-checker": "pdf_file_size_checker",
  "pdf-metadata-editor": "pdf_metadata_editor",
  "pdf-to-zip": "pdf_to_zip",
  "zip-to-pdf": "zip_to_pdf",

  // PDF Annotations & Forms
  "add-header-footer": "add_header_footer",
  "add-page-numbers": "add_page_numbers",
  "add-text-to-pdf": "add_text_to_pdf",
  "add-watermark": "add_watermark",
  "remove-watermark": "remove_watermark",
  "annotate-pdf": "annotate_pdf",
  "draw-on-pdf": "draw_on_pdf",
  "highlight-pdf": "highlight_pdf",
  "fill-pdf-form": "fill_pdf_form",
  "edit-pdf": "edit_pdf",
  "sign-pdf": "sign_pdf",
  "esign-pdf": "esign_pdf",
  "certificate-sign-pdf": "certificate_sign_pdf",
  "verify-pdf-signature": "verify_pdf_signature",
  "compare-pdfs": "compare_pdfs",

  // OCR
  "ocr-pdf": "ocr_pdf",
  "ocr-image": "ocr_image",
  "image-to-text": "image_to_text",
  "handwriting-ocr": "handwriting_ocr",
  "scanned-pdf-to-searchable": "scanned_pdf_to_searchable",

  // eBooks
  "epub-to-pdf": "epub_to_pdf",
  "mobi-to-pdf": "mobi_to_pdf",
  "pdf-to-epub": "pdf_to_epub",
  "pdf-to-mobi": "pdf_to_mobi",
  "ebooks-to-pdf": "ebooks_to_pdf",

  // OpenOffice / iWork / Other
  "odt-to-pdf": "odt_to_pdf",
  "ods-to-pdf": "ods_to_pdf",
  "odp-to-pdf": "odp_to_pdf",
  "openoffice-to-pdf": "openoffice_to_pdf",
  "iwork-to-pdf": "iwork_to_pdf",
  "pdf-to-html": "pdf_to_html",
  "html-to-pdf": "html_to_pdf",
  "xml-to-pdf": "xml_to_pdf",
  "publisher-to-pdf": "publisher_to_pdf",
  "autocad-to-pdf": "autocad_to_pdf",
  "dicom-to-pdf": "dicom_to_pdf",

  // AI Tools
  "ai-document-qa": "ai_document_qa",
  "ai-invoice-reader": "ai_invoice_reader",
  "ai-pdf-chat": "ai_pdf_chat",
  "ai-pdf-rewrite": "ai_pdf_rewrite",
  "ai-pdf-summary": "ai_pdf_summary",
  "ai-pdf-translator": "ai_pdf_translator",
  "ai-resume-parser": "ai_resume_parser",
  "ai-table-extraction": "ai_table_extraction",
};

const OUTPUT_FORMAT_MAP = {
  "word-to-pdf": "pdf",
  "pdf-to-word": "docx",
  "excel-to-pdf": "pdf",
  "pdf-to-excel": "xlsx",
  "powerpoint-to-pdf": "pdf",
  "pdf-to-powerpoint": "pptx",
  "jpg-to-pdf": "pdf",
  "png-to-pdf": "pdf",
  "webp-to-pdf": "pdf",
  "tiff-to-pdf": "pdf",
  "heic-to-pdf": "pdf",
  "svg-to-pdf": "pdf",
  "pdf-to-jpg": "jpg",
  "pdf-to-png": "png",
  "pdf-to-svg": "svg",
  "pdf-to-tiff": "tiff",
  "pdf-to-webp": "webp",
  "pdf-to-pdfa": "pdf",
  "pdf-to-rtf": "rtf",
  "pdf-to-html": "html",
  "pdf-to-mobi": "mobi",
  "pdf-to-epub": "epub",
  "pdf-to-bmp": "bmp",
  "pdf-to-gif": "gif",
  "pdf-to-txt": "txt",
  "pdf-to-zip": "zip",
  "csv-to-excel": "xlsx",
  "excel-to-csv": "csv",
  "json-to-excel": "xlsx",
  "excel-to-json": "json",
  "images-to-ppt": "pptx",
  "ppt-to-images": "png",
  "pdf-converter": "pdf",
  "compress-pdf": "pdf",
  "merge-pdf": "pdf",
  "split-pdf": "pdf",
  "rotate-pdf": "pdf",
  "crop-pdf": "pdf",
  "protect-pdf": "pdf",
  "unlock-pdf": "pdf",
  "encrypt-pdf": "pdf",
  "decrypt-pdf": "pdf",
  "remove-pdf-password": "pdf",
  "change-pdf-password": "pdf",
  "redact-pdf": "pdf",
  "flatten-pdf": "pdf",
  "repair-pdf": "pdf",
  "print-ready-pdf": "pdf",
  "pdf-a-converter": "pdf",
  "pdf-to-pdfa": "pdf",
  "ocr-pdf": "pdf",
  "ocr-image": "txt",
  "image-to-text": "txt",
  "handwriting-ocr": "txt",
  "scanned-pdf-to-searchable": "pdf",
  "word-to-html": "html",
  "word-to-jpg": "jpg",
  "html-to-pdf": "pdf",
  "pdf-to-html": "html",
  "rtf-to-pdf": "pdf",
  "txt-to-pdf": "pdf",
  "xml-to-pdf": "pdf",
  "epub-to-pdf": "pdf",
  "mobi-to-pdf": "pdf",
  "ebooks-to-pdf": "pdf",
  "odt-to-pdf": "pdf",
  "ods-to-pdf": "pdf",
  "odp-to-pdf": "pdf",
  "openoffice-to-pdf": "pdf",
  "iwork-to-pdf": "pdf",
  "publisher-to-pdf": "pdf",
  "autocad-to-pdf": "pdf",
  "dicom-to-pdf": "pdf",
  "compress-images": "image",
  "convert-images": "image",
  "resize-images": "image",
  "crop-images": "image",
  "rotate-images": "image",
  "remove-background": "image",
  "extract-pdf-images": "image",
  "batch-pdf-converter": "pdf",
  "zip-to-pdf": "pdf",
  "add-header-footer": "pdf",
  "add-page-numbers": "pdf",
  "add-text-to-pdf": "pdf",
  "add-watermark": "pdf",
  "remove-watermark": "pdf",
  "annotate-pdf": "pdf",
  "draw-on-pdf": "pdf",
  "highlight-pdf": "pdf",
  "fill-pdf-form": "pdf",
  "edit-pdf": "pdf",
  "sign-pdf": "pdf",
  "esign-pdf": "pdf",
  "certificate-sign-pdf": "pdf",
  "verify-pdf-signature": "pdf",
  "compare-pdfs": "pdf",
  "delete-pdf-pages": "pdf",
  "duplicate-pdf-pages": "pdf",
  "extract-pdf-pages": "pdf",
  "reorder-pdf-pages": "pdf",
  "resize-pdf-pages": "pdf",
  "pdf-booklet-creator": "pdf",
  "pdf-optimizer": "pdf",
  "pdf-page-counter": "pdf",
  "pdf-file-size-checker": "pdf",
  "pdf-metadata-editor": "pdf",
  "pdf-to-zip": "zip",
  "ai-document-qa": "txt",
  "ai-invoice-reader": "txt",
  "ai-pdf-chat": "txt",
  "ai-pdf-rewrite": "docx",
  "ai-pdf-summary": "txt",
  "ai-pdf-translator": "pdf",
  "ai-resume-parser": "txt",
  "ai-table-extraction": "xlsx",
};

function normalizeRoute(route) {
  if (!route) return "";
  const clean = route.replace(/\\/g, "/").trim();
  const withoutLeading = clean.startsWith("/") ? clean.slice(1) : clean;
  const withoutQuery = withoutLeading.split("?")[0];
  const segments = withoutQuery.split("/").filter(Boolean);
  const last = segments[segments.length - 1] || "";
  return last.toLowerCase();
}

function toSnakeCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

export function getToolIntegrationConfig(route) {
  const normalized = normalizeRoute(route);
  const explicitTool = ROUTE_BACKEND_TOOL_MAP[normalized];
  const toolName = explicitTool || toSnakeCase(normalized);
  const targetFormat = OUTPUT_FORMAT_MAP[normalized] || "pdf";

  return {
    route: normalized,
    toolName,
    targetFormat,
    isKnownRoute: Boolean(explicitTool || normalized),
  };
}

export function getBackendToolName(route) {
  return getToolIntegrationConfig(route).toolName;
}

export function getTargetFormat(route) {
  return getToolIntegrationConfig(route).targetFormat;
}

export function hasKnownBackendToolRoute(route) {
  const normalized = normalizeRoute(route);
  return Boolean(ROUTE_BACKEND_TOOL_MAP[normalized]);
}

export function getAllBackendToolRoutes() {
  return Object.keys(ROUTE_BACKEND_TOOL_MAP);
}
