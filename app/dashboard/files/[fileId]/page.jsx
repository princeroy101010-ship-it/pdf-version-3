"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Trash2,
  Save,
  Loader2,
  AlertCircle,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  CheckCircle2,
} from "lucide-react";
import {
  getFileDetails,
  updateFileMetadata,
  deleteFile,
  downloadFile,
} from "@/lib/storage";

export default function FileDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const fileId = params.fileId;

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(null);

  // Editable metadata
  const [meta, setMeta] = useState({
    name: "",
    description: "",
    tags: "",
  });

  useEffect(() => {
    if (!fileId) return;
    loadFile();
  }, [fileId]);

  async function loadFile() {
    setLoading(true);
    setError(null);
    try {
      const data = await getFileDetails(fileId);
      setFile(data);
      setMeta({
        name: data.name || data.original_filename || data.filename || "",
        description: data.description || "",
        tags: data.tags || "",
      });
    } catch (err) {
      setError(err.message || "Failed to load file details");
    } finally {
      setLoading(false);
    }
  }

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  async function handleSaveMeta(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const updated = await updateFileMetadata(fileId, {
        name: meta.name,
        description: meta.description,
        tags: meta.tags,
      });
      setFile({ ...file, ...updated });
      setEditing(false);
      flash("Metadata updated");
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to update metadata");
    } finally {
      setSaving(false);
    }
  }

  async function handleDownload() {
    try {
      const blob = await downloadFile(fileId);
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

  async function handleDelete() {
    if (!confirm("Are you sure you want to permanently delete this file?")) return;
    setDeleting(true);
    try {
      await deleteFile(fileId);
      router.push("/dashboard/files");
    } catch (err) {
      setError(err.message || "Failed to delete file");
      setDeleting(false);
    }
  }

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
    return new Date(dateStr).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  if (error && !file) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => router.push("/dashboard/files")}
          className="flex items-center gap-2 text-[14px] font-medium text-[#D24726] hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to files
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      </div>
    );
  }

  const filename = file?.original_filename || file?.filename || "Unnamed file";
  const Icon = getFileIcon(filename);

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.push("/dashboard/files")}
        className="flex items-center gap-2 text-[14px] font-medium text-[#D24726] hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to files
      </button>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {successMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
          <CheckCircle2 className="size-4 shrink-0" />
          {successMsg}
        </div>
      )}

      {/* File header card */}
      <div className="flex items-start gap-4 rounded-xl border border-[#e5e5e5] bg-white p-6">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#FDF0EC]">
          <Icon className="size-7 text-[#D24726]" />
        </span>
        <div className="flex-1 min-w-0">
          <h1 className="truncate text-xl font-bold text-[#1a1a1a]">{filename}</h1>
          <div className="mt-2 flex flex-wrap gap-4 text-[14px] text-[#666]">
            <span>Size: {formatSize(file?.file_size || file?.size)}</span>
            <span>Type: {(file?.file_type || file?.mime_type || "—").toUpperCase()}</span>
            <span>Uploaded: {formatDate(file?.created_at || file?.created_date)}</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-full bg-[#D24726] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#b83d1f]"
          >
            <Download className="size-4" />
            Download
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex items-center gap-1.5 rounded-full border border-red-200 px-4 py-2 text-[14px] font-semibold text-red-600 transition-colors hover:bg-red-50"
          >
            {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
            Delete
          </button>
        </div>
      </div>

      {/* Metadata card */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-[#1a1a1a]">File Metadata</h2>
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="rounded-full border border-[#e5e5e5] px-3 py-1.5 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
            >
              Edit
            </button>
          ) : null}
        </div>

        {editing ? (
          <form onSubmit={handleSaveMeta} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                Name
              </label>
              <input
                type="text"
                value={meta.name}
                onChange={(e) => setMeta((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                Description
              </label>
              <textarea
                value={meta.description}
                onChange={(e) => setMeta((p) => ({ ...p, description: e.target.value }))}
                rows={3}
                className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                value={meta.tags}
                onChange={(e) => setMeta((p) => ({ ...p, tags: e.target.value }))}
                placeholder="invoice, urgent, 2026"
                className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
              >
                {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                {saving ? "Saving…" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setMeta({
                    name: file.name || file.original_filename || file.filename || "",
                    description: file.description || "",
                    tags: file.tags || "",
                  });
                }}
                className="rounded-full border border-[#e5e5e5] px-5 py-2.5 text-[14px] font-semibold text-[#333] transition-colors hover:border-[#ccc]"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3">
            <MetaRow label="Name" value={file?.name || filename} />
            <MetaRow label="Description" value={file?.description || "—"} />
            <MetaRow label="Tags" value={file?.tags || "—"} />
            <MetaRow label="File ID" value={file?.id || fileId} mono />
            <MetaRow label="Status" value={file?.status || "uploaded"} />
            <MetaRow
              label="Last modified"
              value={formatDate(file?.updated_at || file?.updated_date)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function MetaRow({ label, value, mono }) {
  return (
    <div className="flex gap-4 border-b border-[#f0f0f0] py-2 last:border-0">
      <span className="w-36 shrink-0 text-[14px] font-medium text-[#888]">{label}</span>
      <span
        className={`text-[14px] text-[#1a1a1a] ${mono ? "font-mono text-[13px]" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}
