"use client";

import { useEffect, useRef, useState } from "react";
import {
  Download,
  FileText,
  Maximize,
  Minus,
  Plus,
  Printer,
  Upload,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function PdfViewerClient() {
  const [file, setFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [error, setError] = useState("");

  const [zoom, setZoom] = useState(100);
  const [isDragging, setIsDragging] = useState(false);

  const inputRef = useRef(null);
  const viewerRef = useRef(null);

  /* --------------------------------
     Cleanup PDF object URL
  -------------------------------- */
  useEffect(() => {
    return () => {
      if (fileUrl) {
        URL.revokeObjectURL(fileUrl);
      }
    };
  }, [fileUrl]);

  /* --------------------------------
     Select PDF
  -------------------------------- */
  function handleFile(selectedFile) {
    setError("");

    if (!selectedFile) return;

    const isPdf =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Maximum PDF file size is 50 MB.");
      return;
    }

    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
    }

    const url = URL.createObjectURL(selectedFile);

    setFile(selectedFile);
    setFileUrl(url);
    setZoom(100);
  }

  /* --------------------------------
     File input
  -------------------------------- */
  function handleInput(event) {
    const selectedFile = event.target.files?.[0];

    handleFile(selectedFile);

    event.target.value = "";
  }

  /* --------------------------------
     Drag and drop
  -------------------------------- */
  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    const droppedFile = event.dataTransfer.files?.[0];

    handleFile(droppedFile);
  }

  /* --------------------------------
     Remove PDF
  -------------------------------- */
  function removeFile() {
    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
    }

    setFile(null);
    setFileUrl("");
    setError("");
    setZoom(100);
  }

  /* --------------------------------
     Zoom
  -------------------------------- */
  function zoomIn() {
    setZoom((value) => Math.min(value + 10, 200));
  }

  function zoomOut() {
    setZoom((value) => Math.max(value - 10, 50));
  }

  function resetZoom() {
    setZoom(100);
  }

  /* --------------------------------
     Print
  -------------------------------- */
  function printPdf() {
    if (!fileUrl) return;

    const iframe = document.createElement("iframe");

    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";

    iframe.src = fileUrl;

    document.body.appendChild(iframe);

    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      }, 300);
    };

    setTimeout(() => {
      iframe.remove();
    }, 15000);
  }

  /* --------------------------------
     Fullscreen
  -------------------------------- */
  async function fullscreen() {
    try {
      if (!viewerRef.current) return;

      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }

      await viewerRef.current.requestFullscreen();
    } catch {
      // Browser may block fullscreen.
    }
  }

  /* --------------------------------
     Upload screen
  -------------------------------- */
  if (!file) {
    return (
      <section className="overflow-hidden rounded-3xl border border-[#e4e7e9] bg-white shadow-[0_10px_40px_rgba(16,45,71,0.07)]">

        <div className="p-4 sm:p-6 lg:p-8">

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={[
              "relative rounded-2xl border-2 border-dashed p-10 text-center transition-all duration-200 sm:p-16",
              isDragging
                ? "border-[#df573f] bg-[#fff5f1]"
                : "border-[#dfe4e8] bg-[#fcfcfc] hover:border-[#df573f] hover:bg-[#fffaf8]",
            ].join(" ")}
          >

            {/* Icon */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#fff0eb] text-[#df573f]">
              <FileText className="h-10 w-10" />
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight text-[#102d47]">
              Upload your PDF
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#7890a5] sm:text-base">
              Drag and drop your PDF here, or choose a file from your
              computer to start viewing it instantly.
            </p>

            {/* Button */}
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#df573f] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(223,87,63,0.22)] transition hover:bg-[#ca4933] active:scale-[0.98]"
            >
              <Upload className="h-4 w-4" />
              Choose PDF File
            </button>

            <input
              ref={inputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleInput}
              className="hidden"
            />

            {/* Security info */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#94a5b4]">
              <span>PDF files only</span>
              <span>•</span>
              <span>Maximum 50 MB</span>
              <span>•</span>
              <span>Works in your browser</span>
            </div>

            {error && (
              <div className="mx-auto mt-6 max-w-md rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                {error}
              </div>
            )}

          </div>

        </div>

        {/* Bottom information */}
        <div className="grid border-t border-[#edf0f2] bg-[#fafbfb] sm:grid-cols-3">

          <div className="border-b border-[#edf0f2] px-6 py-5 text-center sm:border-b-0 sm:border-r">
            <p className="text-sm font-semibold text-[#102d47]">
              Private
            </p>
            <p className="mt-1 text-xs text-[#8b9baa]">
              Your file stays in your browser
            </p>
          </div>

          <div className="border-b border-[#edf0f2] px-6 py-5 text-center sm:border-b-0 sm:border-r">
            <p className="text-sm font-semibold text-[#102d47]">
              Fast
            </p>
            <p className="mt-1 text-xs text-[#8b9baa]">
              No installation required
            </p>
          </div>

          <div className="px-6 py-5 text-center">
            <p className="text-sm font-semibold text-[#102d47]">
              Free
            </p>
            <p className="mt-1 text-xs text-[#8b9baa]">
              View PDFs online for free
            </p>
          </div>

        </div>
      </section>
    );
  }

  /* --------------------------------
     PDF Viewer
  -------------------------------- */
  return (
    <section
      ref={viewerRef}
      className="overflow-hidden rounded-3xl border border-[#dfe4e8] bg-[#eef0f2] shadow-[0_12px_45px_rgba(16,45,71,0.09)]"
    >

      {/* Toolbar */}
      <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-[#dfe3e6] bg-white px-3 py-3 sm:px-5">

        {/* File information */}
        <div className="flex min-w-0 items-center gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff0eb] text-[#df573f]">
            <FileText className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <p className="max-w-[220px] truncate text-sm font-semibold text-[#102d47] sm:max-w-[360px]">
              {file.name}
            </p>

            <p className="mt-0.5 text-xs text-[#8b9baa]">
              {(file.size / 1024 / 1024).toFixed(2)} MB
              {" • "}
              PDF
            </p>
          </div>

        </div>

        {/* Controls */}
        <div className="flex items-center gap-1">

          {/* Zoom out */}
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 50}
            className="rounded-lg p-2.5 text-[#4d6c8b] transition hover:bg-[#f3f4f5] disabled:cursor-not-allowed disabled:opacity-40"
            title="Zoom out"
          >
            <Minus className="h-4 w-4" />
          </button>

          {/* Zoom */}
          <button
            type="button"
            onClick={resetZoom}
            className="min-w-[55px] rounded-lg px-2 py-2.5 text-xs font-bold text-[#4d6c8b] transition hover:bg-[#f3f4f5]"
            title="Reset zoom"
          >
            {zoom}%
          </button>

          {/* Zoom in */}
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 200}
            className="rounded-lg p-2.5 text-[#4d6c8b] transition hover:bg-[#f3f4f5] disabled:cursor-not-allowed disabled:opacity-40"
            title="Zoom in"
          >
            <Plus className="h-4 w-4" />
          </button>

          <span className="mx-1 hidden h-7 w-px bg-[#e4e7e9] sm:block" />

          {/* Print */}
          <button
            type="button"
            onClick={printPdf}
            className="rounded-lg p-2.5 text-[#4d6c8b] transition hover:bg-[#f3f4f5]"
            title="Print PDF"
          >
            <Printer className="h-4 w-4" />
          </button>

          {/* Download */}
          <a
            href={fileUrl}
            download={file.name}
            className="rounded-lg p-2.5 text-[#4d6c8b] transition hover:bg-[#f3f4f5]"
            title="Download PDF"
          >
            <Download className="h-4 w-4" />
          </a>

          {/* Fullscreen */}
          <button
            type="button"
            onClick={fullscreen}
            className="hidden rounded-lg p-2.5 text-[#4d6c8b] transition hover:bg-[#f3f4f5] sm:block"
            title="Fullscreen"
          >
            <Maximize className="h-4 w-4" />
          </button>

          {/* Close */}
          <button
            type="button"
            onClick={removeFile}
            className="rounded-lg p-2.5 text-[#7890a5] transition hover:bg-[#fff0eb] hover:text-[#df573f]"
            title="Close PDF"
          >
            <X className="h-4 w-4" />
          </button>

        </div>
      </div>

      {/* Viewer */}
      <div className="relative min-h-[720px] overflow-auto bg-[#e7e9eb]">

        <div className="flex min-h-[720px] items-start justify-center p-3 sm:p-6 lg:p-8">

          <div
            className="origin-top transition-transform duration-200"
            style={{
              width: `${zoom}%`,
              minWidth: zoom < 100 ? "70%" : "100%",
              height: "calc(100vh - 220px)",
              minHeight: "680px",
            }}
          >

            <iframe
              src={fileUrl}
              title={`PDF viewer - ${file.name}`}
              className="h-full w-full rounded-xl border border-[#d6dade] bg-white shadow-[0_5px_25px_rgba(16,45,71,0.14)]"
              style={{
                minHeight: "680px",
              }}
            />

          </div>

        </div>

      </div>

      {/* Bottom bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe3e6] bg-white px-4 py-3">

        <div className="flex items-center gap-2 text-xs text-[#8b9baa]">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          PDF ready
        </div>

        <div className="flex items-center gap-2">

          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 50}
            className="rounded-full border border-[#e1e5e8] px-3 py-1.5 text-xs font-semibold text-[#4d6c8b] hover:border-[#df573f] hover:text-[#df573f] disabled:opacity-40"
          >
            −
          </button>

          <span className="min-w-[50px] text-center text-xs font-semibold text-[#4d6c8b]">
            {zoom}%
          </span>

          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 200}
            className="rounded-full border border-[#e1e5e8] px-3 py-1.5 text-xs font-semibold text-[#4d6c8b] hover:border-[#df573f] hover:text-[#df573f] disabled:opacity-40"
          >
            +
          </button>

        </div>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e1e5e8] px-3.5 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:border-[#df573f] hover:text-[#df573f]"
        >
          <Upload className="h-3.5 w-3.5" />
          Open another PDF
        </button>

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleInput}
          className="hidden"
        />

      </div>

    </section>
  );
}