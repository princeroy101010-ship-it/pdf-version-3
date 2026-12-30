"use client";

import { useEffect, useState, useCallback } from "react";
import {
  History,
  Trash2,
  Search,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { getDashboardHistory, deleteHistoryEntry } from "@/lib/dashboard";

export default function HistoryPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDashboardHistory();
      setEntries(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setError(err.message || "Failed to load history");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  }

  async function handleDelete(entryId) {
    if (!confirm("Delete this history entry?")) return;
    setDeletingId(entryId);
    try {
      await deleteHistoryEntry(entryId);
      setEntries((prev) => prev.filter((e) => e.id !== entryId));
      flash("History entry deleted");
    } catch (err) {
      setError(err.message || "Failed to delete entry");
    } finally {
      setDeletingId(null);
    }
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

  const filtered = search
    ? entries.filter((e) =>
        (e.tool_name || e.action || e.description || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : entries;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Activity History</h1>
          <p className="mt-1 text-[15px] text-[#666]">
            Your conversion and search history.
          </p>
        </div>
        <button
          onClick={loadHistory}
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
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
          {successMsg}
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#888]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search history…"
          className="w-full rounded-lg border border-[#e5e5e5] bg-white py-2.5 pl-10 pr-4 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
        />
      </div>

      {/* History list */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-6 animate-spin text-[#D24726]" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-12 text-center">
          <History className="mx-auto mb-3 size-12 text-[#ddd]" />
          <p className="text-[16px] font-semibold text-[#333]">
            {search ? "No matching entries" : "No history yet"}
          </p>
          <p className="mt-1 text-[14px] text-[#888]">
            {search ? "Try a different search term." : "Your activity will appear here."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-[#e5e5e5] bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e5e5e5] bg-[#f8f8f8]">
                <th className="px-4 py-3 text-left text-[13px] font-semibold text-[#666]">Activity</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] sm:table-cell">Type</th>
                <th className="hidden px-4 py-3 text-left text-[13px] font-semibold text-[#666] md:table-cell">Date</th>
                <th className="px-4 py-3 text-right text-[13px] font-semibold text-[#666]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry) => (
                <tr
                  key={entry.id}
                  className="border-b border-[#f0f0f0] last:border-0 hover:bg-[#fafafa]"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#FDF0EC]">
                        <History className="size-4 text-[#D24726]" />
                      </span>
                      <span className="text-[14px] font-medium text-[#1a1a1a]">
                        {entry.tool_name || entry.action || entry.description || "Activity"}
                      </span>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 text-[14px] text-[#666] sm:table-cell">
                    <span className="rounded-full bg-[#f5f5f5] px-2.5 py-1 text-[12px] font-medium text-[#666]">
                      {entry.type || entry.activity_type || "conversion"}
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-[14px] text-[#666] md:table-cell">
                    {formatDate(entry.created_at || entry.created_date)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(entry.id)}
                      disabled={deletingId === entry.id}
                      title="Delete"
                      className="rounded-lg p-2 text-[#666] transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      {deletingId === entry.id ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </button>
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
