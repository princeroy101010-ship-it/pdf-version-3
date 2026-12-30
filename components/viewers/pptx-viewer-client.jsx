"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Maximize,
  Upload,
  X,
} from "lucide-react";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function PptxViewerClient() {
  const inputRef = useRef(null);
  const viewerRef = useRef(null);

  const [file, setFile] = useState(null);
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  async function loadPresentation(selectedFile) {
    setError("");

    if (!selectedFile) return;

    const valid =
      selectedFile.name.toLowerCase().endsWith(".pptx") ||
      selectedFile.type ===
        "application/vnd.openxmlformats-officedocument.presentationml.presentation";

    if (!valid) {
      setError("Please select a valid PPTX presentation.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Maximum PowerPoint file size is 50 MB.");
      return;
    }

    try {
      setProcessing(true);

      const buffer = await selectedFile.arrayBuffer();

      setFile(selectedFile);
      setCurrentSlide(1);

      /*
       * pptx-preview renders the PowerPoint presentation
       * directly inside the browser.
       */
      if (viewerRef.current) {
        viewerRef.current.innerHTML = "";
      }

      await pptxPreview.renderPresentation(
        buffer,
        viewerRef.current,
        {
          width: 960,
          height: 540,
          mode: "slide",
        }
      );

      const renderedSlides =
        viewerRef.current?.querySelectorAll(
          "[data-slide-number]"
        );

      if (renderedSlides?.length) {
        setSlides(Array.from(renderedSlides));
      } else {
        /*
         * Fallback: detect common slide containers.
         */
        const elements =
          viewerRef.current?.children || [];

        setSlides(Array.from(elements));
      }
    } catch (err) {
      console.error(err);

      setError(
        "Unable to render this PowerPoint file. The presentation may contain unsupported PowerPoint features."
      );

      setFile(null);
      setSlides([]);
    } finally {
      setProcessing(false);
    }
  }

  function handleInput(event) {
    loadPresentation(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    loadPresentation(event.dataTransfer.files?.[0]);
  }

  function removeFile() {
    if (viewerRef.current) {
      viewerRef.current.innerHTML = "";
    }

    setFile(null);
    setSlides([]);
    setCurrentSlide(1);
    setError("");
  }

  function previousSlide() {
    setCurrentSlide((value) =>
      Math.max(1, value - 1)
    );
  }

  function nextSlide() {
    setCurrentSlide((value) =>
      Math.min(slides.length || 1, value + 1)
    );
  }

  function goToSlide(number) {
    const next = Math.min(
      Math.max(Number(number) || 1, 1),
      slides.length || 1
    );

    setCurrentSlide(next);

    const slide = slides[next - 1];

    slide?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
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

  function fullscreen() {
    viewerRef.current?.requestFullscreen?.();
  }

  /*
   * Upload screen
   */
  if (!file) {
    return (
      <section className="rounded-3xl border border-[#e4e7e9] bg-white p-5 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-8">
        <div
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          className="rounded-2xl border-2 border-dashed border-[#dfe4e8] bg-[#fcfcfc] p-10 text-center transition hover:border-[#df573f] hover:bg-[#fffaf8] sm:p-16"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#df573f]">
            <FileText className="h-8 w-8" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-[#102d47]">
            Upload your PowerPoint
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#7890a5]">
            Drag and drop a PPTX presentation here,
            or choose a PowerPoint file from your
            device.
          </p>

          <button
            type="button"
            onClick={() =>
              inputRef.current?.click()
            }
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#df573f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ca4933]"
          >
            <Upload className="h-4 w-4" />
            Choose PPTX File
          </button>

          <input
            ref={inputRef}
            type="file"
            accept=".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            onChange={handleInput}
            className="hidden"
          />

          <p className="mt-4 text-xs text-[#94a5b4]">
            PPTX only · Maximum file size 50 MB ·
            Browser-side processing
          </p>

          {error && (
            <p className="mx-auto mt-5 max-w-md rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>
      </section>
    );
  }

  /*
   * Processing screen
   */
  if (processing) {
    return (
      <section className="rounded-3xl border border-[#e4e7e9] bg-white p-8 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-14">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#df573f]">
            <FileText className="h-8 w-8" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#102d47]">
            Preparing your presentation
          </h2>

          <p className="mt-2 text-sm text-[#7890a5]">
            Rendering your PowerPoint directly in
            the browser...
          </p>

          <div className="mt-7 h-2 overflow-hidden rounded-full bg-[#edf0f2]">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-[#df573f]" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-[#dfe4e8] bg-[#eef0f2] shadow-[0_10px_40px_rgba(16,45,71,0.08)]">

      {/* Toolbar */}
      <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-[#dfe3e6] bg-white px-3 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1ed] text-[#df573f]">
            <FileText className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <p className="max-w-[280px] truncate text-sm font-semibold text-[#102d47]">
              {file.name}
            </p>

            <p className="text-xs text-[#7890a5]">
              {slides.length || "—"} slides
              {" · "}
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={downloadFile}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:bg-[#f3f4f5]"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">
              Download
            </span>
          </button>

          <button
            type="button"
            onClick={fullscreen}
            className="rounded-lg p-2 text-[#4d6c8b] transition hover:bg-[#f3f4f5]"
            title="Fullscreen"
          >
            <Maximize className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={removeFile}
            className="rounded-lg p-2 text-[#7890a5] transition hover:bg-[#fff1ed] hover:text-[#df573f]"
            title="Close presentation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Presentation */}
      <div
        ref={viewerRef}
        className="relative min-h-[650px] overflow-auto bg-[#25282b] p-4 sm:p-8"
      />

      {/* Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#dfe3e6] bg-white px-4 py-3">

        <button
          type="button"
          onClick={previousSlide}
          disabled={currentSlide <= 1}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e1e5e8] px-4 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:border-[#df573f] hover:text-[#df573f] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>

        <div className="flex items-center gap-2 rounded-full bg-[#f5f6f7] px-4 py-2">
          <input
            type="number"
            min="1"
            max={slides.length || 1}
            value={currentSlide}
            onChange={(event) =>
              goToSlide(event.target.value)
            }
            className="w-10 bg-transparent text-center text-sm font-semibold text-[#102d47] outline-none"
          />

          <span className="text-sm text-[#94a5b4]">
            /
          </span>

          <span className="text-sm font-semibold text-[#4d6c8b]">
            {slides.length || "—"}
          </span>
        </div>

        <button
          type="button"
          onClick={nextSlide}
          disabled={
            !slides.length ||
            currentSlide >= slides.length
          }
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e1e5e8] px-4 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:border-[#df573f] hover:text-[#df573f] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}