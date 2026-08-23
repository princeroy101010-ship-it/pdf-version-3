"use client";

import { useRef, useState } from "react";
import {
  Download,
  FileText,
  Loader2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import mammoth from "mammoth/mammoth.browser";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function DocxViewerClient() {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [html, setHtml] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [zoom, setZoom] = useState(100);

  async function handleFile(selectedFile) {
    setError("");

    if (!selectedFile) return;

    const validExtension = selectedFile.name
      .toLowerCase()
      .endsWith(".docx");

    if (!validExtension) {
      setError("Please select a DOCX file only.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Maximum file size is 50 MB.");
      return;
    }

    try {
      setProcessing(true);
      setFile(null);
      setHtml("");

      const arrayBuffer = await selectedFile.arrayBuffer();

      const result = await mammoth.convertToHtml({
        arrayBuffer,
      });

      setFile(selectedFile);
      setHtml(result.value);
    } catch (error) {
      console.error("DOCX viewer error:", error);

      setError(
        "Unable to open this DOCX file. The document may be damaged or unsupported."
      );
    } finally {
      setProcessing(false);
    }
  }

  function handleInput(event) {
    const selectedFile = event.target.files?.[0];

    handleFile(selectedFile);

    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();

    const selectedFile = event.dataTransfer.files?.[0];

    handleFile(selectedFile);
  }

  function removeFile() {
    setFile(null);
    setHtml("");
    setError("");
    setZoom(100);
  }

  function downloadFile() {
    if (!file) return;

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
  }

  function zoomIn() {
    setZoom((value) => Math.min(value + 10, 180));
  }

  function zoomOut() {
    setZoom((value) => Math.max(value - 10, 60));
  }

  /*
   * UPLOAD
   */

  if (!file && !processing) {
    return (
      <section className="rounded-3xl border border-[#e4e7e9] bg-white p-5 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-8">

        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          className="rounded-2xl border-2 border-dashed border-[#dfe4e8] bg-[#fcfcfc] p-10 text-center transition hover:border-[#df573f] hover:bg-[#fffaf8] sm:p-16"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#df573f]">
            <FileText className="h-8 w-8" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-[#102d47]">
            Upload your DOCX
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#7890a5]">
            Drag and drop your Microsoft Word document here,
            or choose a DOCX file from your computer.
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#df573f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ca4933]"
          >
            <Upload className="h-4 w-4" />
            Choose DOCX File
          </button>

          <input
            ref={inputRef}
            type="file"
            accept=".docx"
            onChange={handleInput}
            className="hidden"
          />

          <p className="mt-4 text-xs text-[#94a5b4]">
            DOCX only · Maximum file size 50 MB
          </p>

          {error && (
            <div className="mx-auto mt-5 max-w-md rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}
        </div>
      </section>
    );
  }

  /*
   * PROCESSING
   */

  if (processing) {
    return (
      <section className="rounded-3xl border border-[#e4e7e9] bg-white p-10 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-16">

        <div className="mx-auto max-w-xl text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#df573f]">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#102d47]">
            Opening your DOCX
          </h2>

          <p className="mt-2 text-sm text-[#7890a5]">
            Preparing your Word document for viewing...
          </p>

          <div className="mx-auto mt-7 h-2 max-w-md overflow-hidden rounded-full bg-[#edf0f2]">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-[#df573f]" />
          </div>

          <p className="mt-3 text-xs text-[#94a5b4]">
            Processing happens directly in your browser.
          </p>

        </div>
      </section>
    );
  }

  /*
   * VIEWER
   */

  return (
    <section className="overflow-hidden rounded-3xl border border-[#dfe4e8] bg-[#eef0f2] shadow-[0_10px_40px_rgba(16,45,71,0.08)]">

      {/* TOOLBAR */}

      <div className="flex min-h-[66px] flex-wrap items-center justify-between gap-3 border-b border-[#dfe3e6] bg-white px-4 py-3">

        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1ed] text-[#df573f]">
            <FileText className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <p className="max-w-[300px] truncate text-sm font-semibold text-[#102d47]">
              {file.name}
            </p>

            <p className="text-xs text-[#7890a5]">
              DOCX · {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>

        </div>

        <div className="flex items-center gap-1">

          <button
            type="button"
            onClick={zoomOut}
            className="rounded-lg p-2 text-[#4d6c8b] hover:bg-[#f3f4f5]"
            title="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <span className="min-w-[48px] text-center text-xs font-semibold text-[#4d6c8b]">
            {zoom}%
          </span>

          <button
            type="button"
            onClick={zoomIn}
            className="rounded-lg p-2 text-[#4d6c8b] hover:bg-[#f3f4f5]"
            title="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          <span className="mx-1 h-6 w-px bg-[#e2e5e7]" />

          <button
            type="button"
            onClick={downloadFile}
            className="rounded-lg p-2 text-[#4d6c8b] hover:bg-[#f3f4f5]"
            title="Download DOCX"
          >
            <Download className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={removeFile}
            className="rounded-lg p-2 text-[#7890a5] hover:bg-[#fff1ed] hover:text-[#df573f]"
            title="Close document"
          >
            <X className="h-4 w-4" />
          </button>

        </div>

      </div>

      {/* DOCUMENT */}

      <div className="min-h-[720px] overflow-auto bg-[#e7e9eb] p-4 sm:p-8">

        <div className="mx-auto max-w-[900px]">

          <article
            className="min-h-[1100px] bg-white px-8 py-12 shadow-[0_5px_25px_rgba(16,45,71,0.14)] sm:px-16 sm:py-16"
            style={{
              fontSize: `${zoom}%`,
            }}
          >
            <div
              className="docx-content"
              dangerouslySetInnerHTML={{
                __html: html,
              }}
            />
          </article>

        </div>

      </div>

      {/* FOOTER */}

      <div className="flex items-center justify-between border-t border-[#dfe3e6] bg-white px-4 py-3">

        <span className="text-xs text-[#7890a5]">
          DOCX Viewer
        </span>

        <button
          type="button"
          onClick={removeFile}
          className="inline-flex items-center gap-2 rounded-full border border-[#e1e5e8] px-4 py-2 text-xs font-semibold text-[#4d6c8b] hover:border-[#df573f] hover:text-[#df573f]"
        >
          <X className="h-3.5 w-3.5" />
          Close
        </button>

      </div>

    </section>
  );
}