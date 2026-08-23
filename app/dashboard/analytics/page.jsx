"use client";

import { useEffect, useState, useCallback } from "react";
import {
  BarChart3,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Eye,
  X,
  TrendingUp,
  FileText,
  FileCheck2,
  Clock,
  History,
  RefreshCw,
} from "lucide-react";
import {
  getAnalyticsHistory,
  getAnalyticsHistoryDetail,
  deleteAnalyticsHistoryEntry,
  getUsageAnalytics,
  getAnalyticsStats,
} from "@/lib/analytics";

export default function DashboardAnalyticsPage() {
  // Data state
  const [stats, setStats] = useState(null);
  const [usage, setUsage] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // History detail modal
  const [detailEntry, setDetailEntry] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState(null);

  // Delete state
  const [deleteLoading, setDeleteLoading] = useState(null);

  // ── Load data ────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsData, usageData, historyData] = await Promise.allSettled([
        getAnalyticsStats(),
        getUsageAnalytics(),
        getAnalyticsHistory(),
      ]);
      if (statsData.status === "fulfilled") setStats(statsData.value);
      if (usageData.status === "fulfilled") setUsage(usageData.value);
      if (historyData.status === "fulfilled") {
        const data = historyData.value;
        setHistory(Array.isArray(data) ? data : data?.results || []);
      }
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load analytics data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  }

  // ── Format helpers ──────────────────────────────────────────────────
  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatDateTime(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function formatSize(bytes) {
    if (!bytes || bytes === 0) return "—";
    const units = ["B", "KB", "MB", "GB"];
    let i = 0;
    let size = bytes;
    while (size >= 1024 && i < units.length - 1) {
      size /= 1024;
      i++;
    }
    return `${size.toFixed(1)} ${units[i]}`;
  }

  // ── History detail ──────────────────────────────────────────────────
  async function handleViewEntry(entryId) {
    setDetailError(null);
    setDetailLoading(true);
    setDetailEntry(null);
    try {
      const data = await getAnalyticsHistoryDetail(entryId);
      setDetailEntry(data);
    } catch (err) {
      setDetailError(err.data?.detail || err.message || "Failed to load history details");
    } finally {
      setDetailLoading(false);
    }
  }

  // ── Delete history entry ─────────────────────────────────────────────
  async function handleDeleteEntry(entryId) {
    setDeleteLoading(entryId);
    setError(null);
    try {
      await deleteAnalyticsHistoryEntry(entryId);
      setHistory((prev) => prev.filter((e) => e.id !== entryId));
      flash("History entry deleted.");
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to delete history entry");
    } finally {
      setDeleteLoading(null);
    }
  }

  // ── Render ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Analytics</h1>
          <p className="mt-1 text-[15px] text-[#666]">Your usage stats and conversion history.</p>
        </div>
        <button
          onClick={loadData}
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

      {successMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
          <CheckCircle2 className="size-4 shrink-0" />
          {successMsg}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={FileText}
          label="Files Uploaded"
          value={stats?.total_files ?? stats?.files_count ?? usage?.total_files ?? "—"}
        />
        <StatCard
          icon={FileCheck2}
          label="Conversions Done"
          value={
            stats?.total_conversions ?? stats?.conversions_count ?? usage?.total_conversions ?? "—"
          }
        />
        <StatCard
          icon={Clock}
          label="This Month"
          value={stats?.this_month ?? stats?.monthly_count ?? usage?.this_month ?? "—"}
        />
        <StatCard
          icon={TrendingUp}
          label="Storage Used"
          value={
            usage?.storage_used != null
              ? formatSize(usage.storage_used)
              : stats?.storage_used != null
                ? formatSize(stats.storage_used)
                : "—"
          }
        />
      </div>

      {/* Usage Breakdown */}
      {usage && (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
          <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
            <BarChart3 className="size-5 text-[#D24726]" />
            Usage Summary
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {usage.conversions_this_month != null && (
              <UsageItem label="Conversions This Month" value={usage.conversions_this_month} />
            )}
            {usage.files_this_month != null && (
              <UsageItem label="Files This Month" value={usage.files_this_month} />
            )}
            {usage.api_calls != null && <UsageItem label="API Calls" value={usage.api_calls} />}
            {usage.api_calls_this_month != null && (
              <UsageItem label="API Calls This Month" value={usage.api_calls_this_month} />
            )}
            {usage.bandwidth_used != null && (
              <UsageItem label="Bandwidth" value={formatSize(usage.bandwidth_used)} />
            )}
            {usage.remaining_conversions != null && (
              <UsageItem label="Remaining Conversions" value={usage.remaining_conversions} />
            )}
            {usage.plan_limit != null && <UsageItem label="Plan Limit" value={usage.plan_limit} />}
            {usage.quota != null && <UsageItem label="Quota" value={usage.quota} />}
          </div>
        </div>
      )}

      {/* Conversion History */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
          <History className="size-5 text-[#D24726]" />
          Conversion History
        </h2>

        {history.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <History className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-3 text-[15px] font-medium text-[#1a1a1a]">No history yet</p>
            <p className="mt-1 text-[14px] text-[#888]">
              Your conversion history will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e5e5e5] text-left text-[13px] font-semibold text-[#666]">
                  <th className="pb-2 pr-4">Activity</th>
                  <th className="hidden pb-2 pr-4 sm:table-cell">Type</th>
                  <th className="hidden pb-2 pr-4 md:table-cell">Date</th>
                  <th className="pb-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-[#f0f0f0] text-[14px] last:border-0"
                  >
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-2.5">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FDF0EC]">
                          <History className="size-4 text-[#D24726]" />
                        </span>
                        <span className="font-medium text-[#1a1a1a]">
                          {entry.tool_name || entry.action || entry.description || "Activity"}
                        </span>
                      </div>
                    </td>
                    <td className="hidden py-3 pr-4 text-[#666] sm:table-cell">
                      <span className="rounded-full bg-[#f5f5f5] px-2.5 py-1 text-[12px] font-medium text-[#666]">
                        {entry.type || entry.activity_type || "conversion"}
                      </span>
                    </td>
                    <td className="hidden py-3 pr-4 text-[#666] md:table-cell">
                      {formatDate(entry.created_at || entry.created_date)}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button
                          onClick={() => handleViewEntry(entry.id)}
                          title="View details"
                          className="rounded-lg p-2 text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726]"
                        >
                          <Eye className="size-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteEntry(entry.id)}
                          disabled={deleteLoading === entry.id}
                          title="Delete"
                          className="rounded-lg p-2 text-[#666] transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
                        >
                          {deleteLoading === entry.id ? (
                            <Loader2 className="size-4 animate-spin" />
                          ) : (
                            <Trash2 className="size-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── History Detail Modal ────────────────────────────────────────── */}
      {(detailEntry || detailLoading) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => {
            setDetailEntry(null);
            setDetailError(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#1a1a1a]">History Details</h3>
              <button
                onClick={() => {
                  setDetailEntry(null);
                  setDetailError(null);
                }}
                className="text-[#888] hover:text-[#1a1a1a]"
              >
                <X className="size-5" />
              </button>
            </div>

            {detailError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                <AlertCircle className="size-4 shrink-0" />
                {detailError}
              </div>
            )}

            {detailLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="size-6 animate-spin text-[#D24726]" />
              </div>
            ) : detailEntry ? (
              <div className="space-y-3">
                {detailEntry.tool_name && <DetailRow label="Tool" value={detailEntry.tool_name} />}
                {detailEntry.action && <DetailRow label="Action" value={detailEntry.action} />}
                {detailEntry.description && (
                  <DetailRow label="Description" value={detailEntry.description} />
                )}
                {detailEntry.type && <DetailRow label="Type" value={detailEntry.type} />}
                {detailEntry.input_format && (
                  <DetailRow label="Input Format" value={detailEntry.input_format} />
                )}
                {detailEntry.output_format && (
                  <DetailRow label="Output Format" value={detailEntry.output_format} />
                )}
                {detailEntry.file_size != null && (
                  <DetailRow label="File Size" value={formatSize(detailEntry.file_size)} />
                )}
                {detailEntry.status && (
                  <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                    <span className="text-[14px] text-[#888]">Status</span>
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                        detailEntry.status === "completed" || detailEntry.status === "success"
                          ? "bg-green-100 text-green-700"
                          : detailEntry.status === "failed"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {detailEntry.status}
                    </span>
                  </div>
                )}
                {detailEntry.duration != null && (
                  <DetailRow label="Duration" value={`${detailEntry.duration}s`} />
                )}
                {detailEntry.created_at && (
                  <DetailRow label="Date" value={formatDateTime(detailEntry.created_at)} />
                )}
                {detailEntry.id && (
                  <div className="flex justify-between">
                    <span className="text-[14px] text-[#888]">Entry ID</span>
                    <span className="text-[13px] text-[#888]">{detailEntry.id}</span>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-[#e5e5e5] bg-white p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-[#FDF0EC]">
          <Icon className="size-4 text-[#D24726]" />
        </span>
        <span className="text-[13px] font-medium text-[#888]">{label}</span>
      </div>
      <p className="mt-3 text-2xl font-bold text-[#1a1a1a]">{value}</p>
    </div>
  );
}

function UsageItem({ label, value }) {
  return (
    <div className="rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] p-4">
      <p className="text-[13px] text-[#888]">{label}</p>
      <p className="mt-1.5 text-[18px] font-bold text-[#1a1a1a]">{value}</p>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
      <span className="text-[14px] text-[#888]">{label}</span>
      <span className="text-[15px] font-semibold text-[#1a1a1a]">{value}</span>
    </div>
  );
}
