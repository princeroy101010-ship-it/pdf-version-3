"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Files,
  Download,
  Trash2,
  Search,
  Loader2,
  AlertCircle,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  RefreshCw,
  Link2,
  X,
} from "lucide-react";
import {
  listFiles,
  deleteFile,
  downloadFile,
  uploadFromUrl,
} from "@/lib/storage";
import { useAuth } from "@/context/auth-context";

export default function DashboardFilesPage() {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [showUrlImport, setShowUrlImport] = useState(false);
  const [urlValue, setUrlValue] = useState("");
  const [urlImporting, setUrlImporting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const loadFiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listFiles();
      setFiles(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.message || "Failed to load files");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  async function handleDelete(fileId) {
    if (!confirm("Are you sure you want to delete this file?")) return;
    setDeletingId(fileId);
    try {
      await deleteFile(fileId);
      setFiles((prev) => prev.filter((f) => f.id !== fileId));
      flash("File deleted");
    } catch (err) {
      setError(err.message || "Failed to delete file");
    } finally {
      setDeletingId(null);
    }
  }

  async function handleDownload(file) {
    try {
      const blob = await downloadFile(file.id);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.original_filename || file.filename || "download";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || "Failed to download file");
    }
  }

  async function handleUrlImport(e) {
    e.preventDefault();
    setUrlImporting(true);
    setError(null);
    try {
      await uploadFromUrl(urlValue);
      setUrlValue("");
      setShowUrlImport(false);
      flash("File imported from URL");
      loadFiles();
    } catch (err) {
      setError(err.message || "Failed to import from URL");
    } finally {
      setUrlImporting(false);
    }
  }

  const filtered = search
    ? files.filter((f) =>
        (f.original_filename || f.filename || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : files;

  function getFileIcon(filename) {
    const ext = (filename || "").split(".").pop()?.toLowerCase();
    if (["pdf"].includes(ext)) return FileText;
    if (["jpg", "jpeg", "png", "gif", "webp", "svg", "tiff", "bmp"].includes(ext))
      return FileImage;
    if (["xls", "xlsx", "csv", "ods"].includes(ext)) return FileSpreadsheet;
    return File;
  }

  function formatSize(bytes) {
    if (!bytes) return "—";
    const units = ["B", "KB", "MB", "GB"];
    let i = 0;
    let size = bytes;
    while (size >= 1024 && i < units.length - 1) {
      size /= 1024;
      i++;
    }
    return `${size.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">My Files</h1>
          <p className="mt-1 text-[15px] text-[#666]">
            Manage your uploaded files.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadFiles}
            className="flex items-center gap-1.5 rounded-full border border-[#e5e5e5] px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
          >
            <RefreshCw className="size-3.5" />
            Refresh
          </button>
          <button
            onClick={() => setShowUrlImport((v) => !v)}
            className="flex items-center gap-1.5 rounded-full border border-[#e5e5e5] px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
          >
            <Link2 className="size-3.5" />
            Import from URL
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {successMsg && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
          {successMsg}
        </div>
      )}

      {/* URL Import form */}
      {showUrlImport && (
        <form
          onSubmit={handleUrlImport}
          className="rounded-xl border border-[#e5e5e5] bg-white p-4"
        >
          <div className="flex items-center gap-3">
            <input
              type="url"
              value={urlValue}
              onChange={(e) => setUrlValue(e.target.value)}
              required
              placeholder="https://example.com/document.pdf"
              className="flex-1 rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
            />
            <button
              type="submit"
              disabled={urlImporting}
              className="flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
            >
              {urlImporting ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Link2 className="size-4" />
              )}
              {urlImporting ? "Importing…" : "Import"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowUrlImport(false);
                setUrlValue("");
              }}
              className="rounded-full p-2 text-[#666] hover:bg-[#f5f5f5]"
            >
              <X className="size-4" />
            </button>
          </div>
        </form>
      )}

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#888]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search files…"
          className="w-full rounded-lg border border-[#e5e5e5] bg-white py-2.5 pl-10 pr-4 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
        />
      </div>

      {/* Files list */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-6 animate-spin text-[#D24726]" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-12 text-center">
          <Files className="mx-auto mb-3 size-12 text-[#ddd]" />
          <p className="text-[16px] font-semibold text-[#333]">
            {search ? "No files match your search" : "No files yet"}
          </p>
          <p className="mt-1 text-[14px] text-[#888]">
            {search
              ? "Try a different search term."
              : "Upload files to see them here."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#e5e5e5] bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e5e5] bg-[#f8f8f8]">
                <th className="px-4 py-3 text-left text-[13px] font-semibold text-[#666]">Name</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] sm:table-cell">Size</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] md:table-cell">Type</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] lg:table-cell">Uploaded</th>
                <th className="px-4 py-3 text-right text-[13px] font-semibold text-[#666]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((file) => {
                const Icon = getFileIcon(
                  file.original_filename || file.filename
                );
                return (
                  <tr
                    key={file.id}
                    className="border-b border-[#f0f0f0] last:border-0 hover:bg-[#fafafa]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FDF0EC]">
                          <Icon className="size-4 text-[#D24726]" />
                        </span>
                        <span className="truncate text-[14px] font-medium text-[#1a1a1a]">
                          {file.original_filename || file.filename || "Unnamed file"}
                        </span>
                      </div>
                    </td>
                    <td className="hidden px-4 py-3 text-[14px] text-[#666] sm:table-cell">
                      {formatSize(file.file_size || file.size)}
                    </td>
                    <td className="hidden px-4 py-3 text-[14px] text-[#666] md:table-cell">
                      {(file.file_type || file.mime_type || "—").toUpperCase()}
                    </td>
                    <td className="hidden px-4 py-3 text-[14px] text-[#666] lg:table-cell">
                      {formatDate(file.created_at || file.created_date)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleDownload(file)}
                          title="Download"
                          className="rounded-lg p-2 text-[#666] transition-colors hover:bg-[#FDF0EC] hover:text-[#D24726]"
                        >
                          <Download className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(file.id)}
                          disabled={deletingId === file.id}
                          title="Delete"
                          className="rounded-lg p-2 text-[#666] transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          {deletingId === file.id ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : (
                            <Trash2 className="size-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
