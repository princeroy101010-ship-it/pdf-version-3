"use client";

import dynamic from "next/dynamic";

const PdfViewerClient = dynamic(
  () => import("./pdf-viewer-client"),
  {
    ssr: false,

    loading: () => (
      <div className="rounded-3xl border border-[#e4e7e9] bg-white p-5 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-8">
        <div className="flex min-h-[520px] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#e4e7e9] border-t-[#df573f]" />

            <p className="mt-5 text-sm font-semibold text-[#102d47]">
              Loading PDF viewer...
            </p>

            <p className="mt-1 text-xs text-[#7890a5]">
              Preparing your browser-based document viewer
            </p>
          </div>
        </div>
      </div>
    ),
  }
);

export default function PdfViewerLoader() {
  return <PdfViewerClient />;
}