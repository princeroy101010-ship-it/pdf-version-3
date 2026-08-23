"use client";

import { useCallback, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from "lucide-react";
import * as XLSX from "xlsx";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export default function XlsxViewerClient() {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [workbook, setWorkbook] = useState(null);
  const [activeSheet, setActiveSheet] = useState("");
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 100;

  const handleFile = useCallback(async (selectedFile) => {
    setError("");

    if (!selectedFile) return;

    const isXlsx =
      selectedFile.name.toLowerCase().endsWith(".xlsx") ||
      selectedFile.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    if (!isXlsx) {
      setError("Please select a valid XLSX file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("Maximum XLSX file size is 50 MB.");
      return;
    }

    try {
      setProcessing(true);

      const arrayBuffer = await selectedFile.arrayBuffer();

      const loadedWorkbook = XLSX.read(arrayBuffer, {
        type: "array",
        cellDates: true,
        cellStyles: true,
      });

      if (!loadedWorkbook.SheetNames.length) {
        throw new Error("No worksheets were found.");
      }

      setFile(selectedFile);
      setWorkbook(loadedWorkbook);
      setActiveSheet(loadedWorkbook.SheetNames[0]);
      setCurrentPage(1);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to read this XLSX file. The file may be damaged or unsupported."
      );

      setFile(null);
      setWorkbook(null);
      setActiveSheet("");
    } finally {
      setProcessing(false);
    }
  }, []);

  function handleInput(event) {
    handleFile(event.target.files?.[0]);
    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    handleFile(event.dataTransfer.files?.[0]);
  }

  function removeFile() {
    setFile(null);
    setWorkbook(null);
    setActiveSheet("");
    setCurrentPage(1);
    setError("");
  }

  function changeSheet(sheetName) {
    setActiveSheet(sheetName);
    setCurrentPage(1);
  }

  function getSheetData() {
    if (!workbook || !activeSheet) {
      return {
        headers: [],
        rows: [],
      };
    }

    const worksheet = workbook.Sheets[activeSheet];

    const data = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: "",
      raw: false,
    });

    if (!data.length) {
      return {
        headers: [],
        rows: [],
      };
    }

    const maxColumns = data.reduce(
      (max, row) => Math.max(max, row.length),
      0
    );

    const normalized = data.map((row) => {
      const result = [...row];

      while (result.length < maxColumns) {
        result.push("");
      }

      return result;
    });

    const headers = normalized[0] || [];

    const rows = normalized.slice(1);

    return {
      headers,
      rows,
    };
  }

  function downloadOriginalFile() {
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

  const { headers, rows } = getSheetData();

  const totalPages = Math.max(
    1,
    Math.ceil(rows.length / rowsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * rowsPerPage;

  const visibleRows = rows.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  /*
   * Upload screen
   */
  if (!file) {
    return (
      <section className="rounded-3xl border border-[#e4e7e9] bg-white p-5 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-8">
        <div
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          className="rounded-2xl border-2 border-dashed border-[#dfe4e8] bg-[#fcfcfc] p-10 text-center transition hover:border-[#df573f] hover:bg-[#fffaf8] sm:p-16"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#df573f]">
            <FileSpreadsheet className="h-8 w-8" />
          </div>

          <h2 className="mt-5 text-xl font-bold text-[#102d47]">
            Upload your XLSX file
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#7890a5]">
            Drag and drop your Excel spreadsheet here, or choose
            an XLSX file from your device to start viewing it.
          </p>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#df573f] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#ca4933]"
          >
            <Upload className="h-4 w-4" />
            Choose XLSX File
          </button>

          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            onChange={handleInput}
            className="hidden"
          />

          <p className="mt-4 text-xs text-[#94a5b4]">
            XLSX only · Maximum file size 50 MB · Private browser-side
            processing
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
   * Processing
   */
  if (processing) {
    return (
      <section className="rounded-3xl border border-[#e4e7e9] bg-white p-8 shadow-[0_8px_30px_rgba(16,45,71,0.06)] sm:p-14">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff1ed] text-[#df573f]">
            <FileSpreadsheet className="h-8 w-8" />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#102d47]">
            Preparing your spreadsheet
          </h2>

          <p className="mt-2 text-sm text-[#7890a5]">
            Reading your Excel workbook in the browser...
          </p>

          <div className="mt-7 h-2 overflow-hidden rounded-full bg-[#edf0f2]">
            <div className="h-full w-2/3 animate-pulse rounded-full bg-[#df573f]" />
          </div>
        </div>
      </section>
    );
  }

  /*
   * Viewer
   */
  return (
    <section className="overflow-hidden rounded-3xl border border-[#dfe4e8] bg-[#eef0f2] shadow-[0_10px_40px_rgba(16,45,71,0.08)]">

      {/* Toolbar */}
      <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-[#dfe3e6] bg-white px-3 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff1ed] text-[#df573f]">
            <FileSpreadsheet className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <p className="max-w-[260px] truncate text-sm font-semibold text-[#102d47]">
              {file.name}
            </p>

            <p className="text-xs text-[#7890a5]">
              {workbook?.SheetNames.length || 0}{" "}
              {workbook?.SheetNames.length === 1
                ? "worksheet"
                : "worksheets"}
              {" · "}
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={downloadOriginalFile}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:bg-[#f3f4f5]"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">
              Download
            </span>
          </button>

          <button
            type="button"
            onClick={removeFile}
            className="rounded-lg p-2 text-[#7890a5] transition hover:bg-[#fff1ed] hover:text-[#df573f]"
            title="Close document"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Sheet tabs */}
      <div className="overflow-x-auto border-b border-[#dfe3e6] bg-white">
        <div className="flex min-w-max px-3 sm:px-5">
          {workbook?.SheetNames.map((sheetName) => (
            <button
              key={sheetName}
              type="button"
              onClick={() => changeSheet(sheetName)}
              className={`relative px-4 py-3 text-xs font-semibold transition ${
                activeSheet === sheetName
                  ? "text-[#df573f]"
                  : "text-[#7890a5] hover:text-[#102d47]"
              }`}
            >
              {sheetName}

              {activeSheet === sheetName && (
                <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-[#df573f]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Spreadsheet */}
      <div className="min-h-[620px] overflow-auto bg-[#f5f6f7] p-3 sm:p-6">
        <div className="min-w-max overflow-hidden rounded-2xl border border-[#dfe3e6] bg-white shadow-sm">

          {headers.length > 0 ? (
            <table className="border-collapse text-left text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 z-20 w-[55px] border-b border-r border-[#dfe3e6] bg-[#f7f8f9] px-3 py-3 text-center text-[11px] font-bold text-[#94a5b4]">
                    #
                  </th>

                  {headers.map((header, index) => (
                    <th
                      key={index}
                      className="border-b border-r border-[#dfe3e6] bg-[#f7f8f9] px-4 py-3 font-semibold text-[#102d47]"
                    >
                      {String(header || `Column ${index + 1}`)}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {visibleRows.map((row, rowIndex) => {
                  const actualRowNumber =
                    startIndex + rowIndex + 2;

                  return (
                    <tr
                      key={rowIndex}
                      className="transition hover:bg-[#fffaf8]"
                    >
                      <td className="sticky left-0 z-10 border-b border-r border-[#e7eaec] bg-[#fafbfb] px-3 py-3 text-center text-xs font-semibold text-[#94a5b4]">
                        {actualRowNumber}
                      </td>

                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="max-w-[420px] border-b border-r border-[#e7eaec] px-4 py-3 align-top text-[#4d6c8b]"
                        >
                          {String(cell ?? "")}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="flex min-h-[500px] items-center justify-center p-10 text-center">
              <div>
                <FileSpreadsheet className="mx-auto h-10 w-10 text-[#df573f]" />

                <h3 className="mt-4 font-semibold text-[#102d47]">
                  This worksheet is empty
                </h3>

                <p className="mt-2 text-sm text-[#7890a5]">
                  No spreadsheet data was found on this sheet.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe3e6] bg-white px-4 py-3">
        <p className="text-xs text-[#7890a5]">
          {rows.length > 0
            ? `Rows ${startIndex + 1}–${Math.min(
                startIndex + rowsPerPage,
                rows.length
              )} of ${rows.length}`
            : "No rows"}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() =>
              setCurrentPage((page) => Math.max(1, page - 1))
            }
            className="inline-flex items-center gap-1 rounded-full border border-[#e1e5e8] px-3 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:border-[#df573f] hover:text-[#df573f] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="rounded-full bg-[#f5f6f7] px-4 py-2 text-xs font-semibold text-[#4d6c8b]">
            Page {safePage} / {totalPages}
          </div>

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1)
              )
            }
            className="inline-flex items-center gap-1 rounded-full border border-[#e1e5e8] px-3 py-2 text-xs font-semibold text-[#4d6c8b] transition hover:border-[#df573f] hover:text-[#df573f] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}