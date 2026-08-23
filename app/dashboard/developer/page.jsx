"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Key,
  Plus,
  Trash2,
  RefreshCw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  X,
  Copy,
  Eye,
  EyeOff,
  Activity,
  Terminal,
} from "lucide-react";
import {
  listApiKeys,
  createApiKey,
  deleteApiKey,
  regenerateApiKey,
  getDeveloperUsage,
  getDeveloperLogs,
} from "@/lib/developer";

export default function DashboardDeveloperPage() {
  // Data state
  const [apiKeys, setApiKeys] = useState([]);
  const [usage, setUsage] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Create key modal
  const [showCreate, setShowCreate] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [newKeyValue, setNewKeyValue] = useState(null);

  // Action loading
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [regenLoading, setRegenLoading] = useState(null);

  // Key visibility toggle
  const [visibleKeys, setVisibleKeys] = useState({});

  // Copied state
  const [copiedId, setCopiedId] = useState(null);

  // ── Load data ────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [keysData, usageData, logsData] = await Promise.allSettled([
        listApiKeys(),
        getDeveloperUsage(),
        getDeveloperLogs(),
      ]);
      if (keysData.status === "fulfilled") {
        const data = keysData.value;
        setApiKeys(Array.isArray(data) ? data : data?.results || []);
      }
      if (usageData.status === "fulfilled") setUsage(usageData.value);
      if (logsData.status === "fulfilled") {
        const data = logsData.value;
        setLogs(Array.isArray(data) ? data : data?.results || []);
      }
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load developer data");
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

  function maskKey(key) {
    if (!key) return "—";
    if (key.length <= 12) return key;
    return `${key.slice(0, 8)}${"•".repeat(16)}${key.slice(-4)}`;
  }

  function getStatusColor(status) {
    const s = (status || "").toLowerCase();
    if (s === "200" || s === "ok" || s === "success") return "bg-green-100 text-green-700";
    if (s === "201" || s === "created") return "bg-green-100 text-green-700";
    if (s === "401" || s === "403") return "bg-red-100 text-red-700";
    if (s === "404") return "bg-yellow-100 text-yellow-700";
    if (s === "429" || s === "rate_limit") return "bg-orange-100 text-orange-700";
    if (s === "500" || s === "error") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-600";
  }

  // ── Create API key ──────────────────────────────────────────────────
  async function handleCreateKey(e) {
    e.preventDefault();
    setCreateError(null);
    if (!keyName.trim()) {
      setCreateError("Please enter a name for the API key");
      return;
    }
    setCreateLoading(true);
    try {
      const data = await createApiKey({ name: keyName.trim() });
      setShowCreate(false);
      setKeyName("");
      setNewKeyValue(data?.key || data?.api_key || data?.token || null);
      flash("API key created successfully!");
      await loadData();
    } catch (err) {
      setCreateError(
        err.data?.detail ||
          err.data?.name?.[0] ||
          err.data?.non_field_errors?.[0] ||
          err.message ||
          "Failed to create API key",
      );
    } finally {
      setCreateLoading(false);
    }
  }

  // ── Delete API key ──────────────────────────────────────────────────
  async function handleDeleteKey(keyId) {
    setDeleteLoading(keyId);
    setError(null);
    try {
      await deleteApiKey(keyId);
      setApiKeys((prev) => prev.filter((k) => k.id !== keyId));
      flash("API key deleted.");
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to delete API key");
    } finally {
      setDeleteLoading(null);
    }
  }

  // ── Regenerate API key ──────────────────────────────────────────────
  async function handleRegenerateKey(keyId) {
    if (!confirm("Regenerate this API key? The old key will stop working immediately.")) return;
    setRegenLoading(keyId);
    setError(null);
    try {
      const data = await regenerateApiKey(keyId);
      setNewKeyValue(data?.key || data?.api_key || data?.token || null);
      flash("API key regenerated successfully!");
      await loadData();
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to regenerate API key");
    } finally {
      setRegenLoading(null);
    }
  }

  // ── Copy to clipboard ───────────────────────────────────────────────
  async function handleCopy(text, id) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard not available
    }
  }

  function toggleKeyVisibility(keyId) {
    setVisibleKeys((prev) => ({ ...prev, [keyId]: !prev[keyId] }));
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
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Developer API</h1>
          <p className="mt-1 text-[15px] text-[#666]">Manage your API keys and monitor usage.</p>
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

      {/* New key reveal banner */}
      {newKeyValue && (
        <div className="rounded-lg border border-[#D24726]/30 bg-[#FDF0EC] p-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#D24726]" />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold text-[#1a1a1a]">Your new API key</p>
              <p className="mt-0.5 text-[13px] text-[#888]">
                Copy this key now — you won&apos;t be able to see it again.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <code className="block flex-1 truncate rounded-lg border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] font-mono text-[#1a1a1a]">
                  {newKeyValue}
                </code>
                <button
                  onClick={() => handleCopy(newKeyValue, "new-key")}
                  className="shrink-0 rounded-lg border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
                >
                  {copiedId === "new-key" ? (
                    <CheckCircle2 className="size-4 text-green-600" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                </button>
                <button
                  onClick={() => setNewKeyValue(null)}
                  className="shrink-0 rounded-lg border border-[#e5e5e5] bg-white px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* API Keys Section */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
            <Key className="size-5 text-[#D24726]" />
            API Keys
          </h2>
          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D24726] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#b83d1f]"
          >
            <Plus className="size-3.5" />
            Create Key
          </button>
        </div>

        {apiKeys.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <Key className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-3 text-[15px] font-medium text-[#1a1a1a]">No API keys yet</p>
            <p className="mt-1 text-[14px] text-[#888]">
              Create an API key to start using the API.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {apiKeys.map((apiKey) => {
              const isVisible = visibleKeys[apiKey.id];
              const keyValue =
                apiKey.key || apiKey.api_key || apiKey.token || apiKey.key_value || "";
              return (
                <div
                  key={apiKey.id}
                  className="rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-[15px] font-semibold text-[#1a1a1a]">
                          {apiKey.name || "Unnamed Key"}
                        </p>
                        {apiKey.is_active === false && (
                          <span className="inline-flex rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-semibold text-gray-500">
                            Inactive
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <code className="block max-w-full truncate rounded border border-[#e5e5e5] bg-white px-2.5 py-1 text-[13px] font-mono text-[#666]">
                          {isVisible ? keyValue || "—" : maskKey(keyValue)}
                        </code>
                        {keyValue && (
                          <button
                            onClick={() => toggleKeyVisibility(apiKey.id)}
                            title={isVisible ? "Hide" : "Reveal"}
                            className="shrink-0 rounded p-1.5 text-[#888] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726]"
                          >
                            {isVisible ? (
                              <EyeOff className="size-3.5" />
                            ) : (
                              <Eye className="size-3.5" />
                            )}
                          </button>
                        )}
                        {keyValue && (
                          <button
                            onClick={() => handleCopy(keyValue, apiKey.id)}
                            title="Copy"
                            className="shrink-0 rounded p-1.5 text-[#888] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726]"
                          >
                            {copiedId === apiKey.id ? (
                              <CheckCircle2 className="size-3.5 text-green-600" />
                            ) : (
                              <Copy className="size-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                      <p className="mt-1.5 text-[13px] text-[#888]">
                        Created: {formatDate(apiKey.created_at || apiKey.created_date)}
                        {apiKey.last_used && <> · Last used: {formatDate(apiKey.last_used)}</>}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => handleRegenerateKey(apiKey.id)}
                        disabled={regenLoading === apiKey.id}
                        title="Regenerate"
                        className="rounded-lg p-2 text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726] disabled:opacity-60"
                      >
                        {regenLoading === apiKey.id ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : (
                          <RefreshCw className="size-4" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteKey(apiKey.id)}
                        disabled={deleteLoading === apiKey.id}
                        title="Delete"
                        className="rounded-lg p-2 text-[#666] transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
                      >
                        {deleteLoading === apiKey.id ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : (
                          <Trash2 className="size-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Usage Stats Section */}
      {usage && (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
          <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
            <Activity className="size-5 text-[#D24726]" />
            API Usage
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {usage.total_requests != null && (
              <UsageItem label="Total Requests" value={usage.total_requests} />
            )}
            {usage.requests_this_month != null && (
              <UsageItem label="Requests This Month" value={usage.requests_this_month} />
            )}
            {usage.requests_today != null && (
              <UsageItem label="Requests Today" value={usage.requests_today} />
            )}
            {usage.active_keys != null && (
              <UsageItem label="Active Keys" value={usage.active_keys} />
            )}
            {usage.rate_limit != null && (
              <UsageItem label="Rate Limit" value={`${usage.rate_limit}/min`} />
            )}
            {usage.quota_used != null && <UsageItem label="Quota Used" value={usage.quota_used} />}
            {usage.quota_remaining != null && (
              <UsageItem label="Quota Remaining" value={usage.quota_remaining} />
            )}
            {usage.avg_response_time != null && (
              <UsageItem label="Avg Response" value={`${usage.avg_response_time}ms`} />
            )}
          </div>
        </div>
      )}

      {/* Request Logs Section */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
          <Terminal className="size-5 text-[#D24726]" />
          Request Logs
        </h2>

        {logs.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <Terminal className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-3 text-[15px] font-medium text-[#1a1a1a]">No request logs</p>
            <p className="mt-1 text-[14px] text-[#888]">API request logs will appear here.</p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e5e5e5] text-left text-[13px] font-semibold text-[#666]">
                  <th className="pb-2 pr-4">Method</th>
                  <th className="pb-2 pr-4">Endpoint</th>
                  <th className="hidden pb-2 pr-4 sm:table-cell">Status</th>
                  <th className="hidden pb-2 pr-4 md:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, i) => (
                  <tr
                    key={log.id || i}
                    className="border-b border-[#f0f0f0] text-[14px] last:border-0"
                  >
                    <td className="py-3 pr-4">
                      <span className="rounded bg-[#FDF0EC] px-2 py-0.5 text-[12px] font-bold text-[#D24726]">
                        {log.method || log.request_method || "—"}
                      </span>
                    </td>
                    <td className="py-3 pr-4">
                      <code className="text-[13px] text-[#666]">
                        {log.endpoint || log.path || log.url || "—"}
                      </code>
                    </td>
                    <td className="hidden py-3 pr-4 sm:table-cell">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${getStatusColor(
                          String(log.status_code || log.status || ""),
                        )}`}
                      >
                        {log.status_code || log.status || "—"}
                      </span>
                    </td>
                    <td className="hidden py-3 pr-4 text-[#888] md:table-cell">
                      {formatDateTime(log.created_at || log.created_date || log.timestamp)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Create API Key Modal ─────────────────────────────────────────── */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#1a1a1a]">Create API Key</h3>
              <button
                onClick={() => setShowCreate(false)}
                className="text-[#888] hover:text-[#1a1a1a]"
              >
                <X className="size-5" />
              </button>
            </div>

            {createError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                <AlertCircle className="size-4 shrink-0" />
                {createError}
              </div>
            )}

            <form onSubmit={handleCreateKey} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                  Key Name
                </label>
                <input
                  type="text"
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                  required
                  placeholder="e.g. Production API Key"
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                />
                <p className="mt-1.5 text-[13px] text-[#888]">
                  Give your key a name to identify where it&apos;s used.
                </p>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="rounded-full border border-[#e5e5e5] px-4 py-2 text-[14px] font-medium text-[#666] transition-colors hover:bg-[#f5f5f5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
                >
                  {createLoading && <Loader2 className="size-4 animate-spin" />}
                  {createLoading ? "Creating…" : "Create Key"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────

function UsageItem({ label, value }) {
  return (
    <div className="rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] p-4">
      <p className="text-[13px] text-[#888]">{label}</p>
      <p className="mt-1.5 text-[18px] font-bold text-[#1a1a1a]">{value}</p>
    </div>
  );
}
