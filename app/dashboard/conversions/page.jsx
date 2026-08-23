"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Loader2,
  AlertCircle,
  RefreshCw,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  RotateCw,
} from "lucide-react";
import { listJobs } from "@/lib/convert";

export default function ConversionsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await listJobs();
      setJobs(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.message || "Failed to load conversion jobs");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  function getStatusBadge(status) {
    const s = (status || "").toLowerCase();
    const styles = {
      completed: { icon: CheckCircle2, className: "bg-green-50 text-green-700 border-green-200", label: "Completed" },
      done: { icon: CheckCircle2, className: "bg-green-50 text-green-700 border-green-200", label: "Completed" },
      failed: { icon: XCircle, className: "bg-red-50 text-red-700 border-red-200", label: "Failed" },
      error: { icon: XCircle, className: "bg-red-50 text-red-700 border-red-200", label: "Failed" },
      cancelled: { icon: XCircle, className: "bg-gray-50 text-gray-600 border-gray-200", label: "Cancelled" },
      canceled: { icon: XCircle, className: "bg-gray-50 text-gray-600 border-gray-200", label: "Cancelled" },
      pending: { icon: Clock, className: "bg-yellow-50 text-yellow-700 border-yellow-200", label: "Pending" },
      queued: { icon: Clock, className: "bg-yellow-50 text-yellow-700 border-yellow-200", label: "Queued" },
      processing: { icon: RotateCw, className: "bg-blue-50 text-blue-700 border-blue-200", label: "Processing" },
      running: { icon: RotateCw, className: "bg-blue-50 text-blue-700 border-blue-200", label: "Running" },
    };
    const config = styles[s] || { icon: Clock, className: "bg-gray-50 text-gray-600 border-gray-200", label: status || "Unknown" };
    const Icon = config.icon;
    return (
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-semibold ${config.className}`}>
        <Icon className={`size-3 ${s === "processing" || s === "running" ? "animate-spin" : ""}`} />
        {config.label}
      </span>
    );
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Conversion Jobs</h1>
          <p className="mt-1 text-[15px] text-[#666]">
            Track your file conversion jobs.
          </p>
        </div>
        <button
          onClick={loadJobs}
          className="flex items-center gap-1.5 rounded-full border border-[#e5e5e5] px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
        >
          <RefreshCw className="size-3.5" />
          Refresh
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-6 animate-spin text-[#D24726]" />
        </div>
      ) : jobs.length === 0 ? (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-12 text-center">
          <FileText className="mx-auto mb-3 size-12 text-[#ddd]" />
          <p className="text-[16px] font-semibold text-[#333]">No conversion jobs yet</p>
          <p className="mt-1 text-[14px] text-[#888]">
            Start a conversion from any tool page to see jobs here.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#e5e5e5] bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e5e5] bg-[#f8f8f8]">
                <th className="px-4 py-3 text-left text-[13px] font-semibold text-[#666]">Tool</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] sm:table-cell">File</th>
                <th className="px-4 py-3 text-left text-[13px] font-semibold text-[#666]">Status</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] md:table-cell">Created</th>
                <th className="px-4 py-3 text-right text-[13px] font-semibold text-[#666]">View</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr
                  key={job.id}
                  className="border-b border-[#f0f0f0] last:border-0 hover:bg-[#fafafa]"
                >
                  <td className="px-4 py-3">
                    <span className="text-[14px] font-medium text-[#1a1a1a]">
                      {job.tool_name || job.tool || "—"}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-[14px] text-[#666] sm:table-cell">
                    <span className="truncate">
                      {job.input_file_name || job.filename || "—"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {getStatusBadge(job.status || job.state)}
                  </td>
                  <td className="hidden px-4 py-3 text-[14px] text-[#666] md:table-cell">
                    {formatDate(job.created_at || job.created_date)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/dashboard/conversions/${job.id}`}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#D24726] hover:underline"
                    >
                      Details
                      <ArrowRight className="size-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
