"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCw,
  FileText,
  Terminal,
  History,
  RefreshCw,
  StopCircle,
} from "lucide-react";
import {
  getJobDetails,
  getJobStatus,
  cancelJob,
  getJobLogs,
  getJobRetries,
  downloadConvertedFile,
  pollJobStatus,
} from "@/lib/convert";

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params.jobId;

  const [job, setJob] = useState(null);
  const [status, setStatus] = useState(null);
  const [logs, setLogs] = useState(null);
  const [retries, setRetries] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("status");
  const [cancelling, setCancelling] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [polling, setPolling] = useState(false);
  const pollRef = useRef(null);

  const TERMINAL_STATES = ["completed", "done", "failed", "error", "cancelled", "canceled"];

  const loadJob = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getJobDetails(jobId);
      setJob(data);
      setStatus(data);
      // If job is still active, start polling
      const s = (data.status || data.state || "").toLowerCase();
      if (!TERMINAL_STATES.includes(s)) {
        startPolling();
      }
    } catch (err) {
      setError(err.message || "Failed to load job details");
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    if (!jobId) return;
    loadJob();
    return () => stopPolling();
  }, [jobId, loadJob]);

  function startPolling() {
    stopPolling();
    setPolling(true);
    pollRef.current = pollJobStatus(
      jobId,
      (statusData) => {
        setStatus(statusData);
        setJob((prev) => ({ ...prev, ...statusData }));
      },
      { intervalMs: 2000, maxAttempts: 300 }
    ).finally(() => {
      setPolling(false);
    });
  }

  function stopPolling() {
    if (pollRef.current) {
      pollRef.current = null;
    }
    setPolling(false);
  }

  async function loadLogs() {
    try {
      const data = await getJobLogs(jobId);
      setLogs(Array.isArray(data) ? data : data?.logs || data?.results || []);
    } catch (err) {
      setLogs([]);
    }
  }

  async function loadRetries() {
    try {
      const data = await getJobRetries(jobId);
      setRetries(Array.isArray(data) ? data : data?.results || []);
    } catch (err) {
      setRetries([]);
    }
  }

  async function handleCancel() {
    if (!confirm("Cancel this conversion job?")) return;
    setCancelling(true);
    try {
      await cancelJob(jobId);
      stopPolling();
      setStatus((prev) => ({ ...prev, status: "cancelled" }));
      setJob((prev) => ({ ...prev, status: "cancelled" }));
    } catch (err) {
      setError(err.message || "Failed to cancel job");
    } finally {
      setCancelling(false);
    }
  }

  async function handleDownload() {
    setDownloading(true);
    setError(null);
    try {
      const { blob, filename } = await downloadConvertedFile(jobId);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || job?.output_filename || job?.input_file_name || "converted_file";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || "Failed to download converted file");
    } finally {
      setDownloading(false);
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

  const jobStatus = (status?.status || status?.state || job?.status || job?.state || "").toLowerCase();
  const isTerminal = TERMINAL_STATES.includes(jobStatus);
  const isCompleted = ["completed", "done"].includes(jobStatus);
  const isActive = !isTerminal;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  if (error && !job) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => router.push("/dashboard/conversions")}
          className="flex items-center gap-2 text-[14px] font-medium text-[#D24726] hover:underline"
        >
          <ArrowLeft className="size-4" />
          Back to conversions
        </button>
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.push("/dashboard/conversions")}
        className="flex items-center gap-2 text-[14px] font-medium text-[#D24726] hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to conversions
      </button>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Job header */}
      <div className="flex items-start gap-4 rounded-xl border border-[#e5e5e5] bg-white p-6">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#FDF0EC]">
          <FileText className="size-7 text-[#D24726]" />
        </span>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-[#1a1a1a]">
            {job?.tool_name || job?.tool || "Conversion Job"}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[14px] text-[#666]">
            <StatusBadge status={jobStatus} />
            {isActive && polling && (
              <span className="inline-flex items-center gap-1 text-[13px] text-[#888]">
                <Loader2 className="size-3 animate-spin" />
                Polling…
              </span>
            )}
            <span>Created: {formatDate(job?.created_at || job?.created_date)}</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          {isCompleted && (
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center gap-1.5 rounded-full bg-[#D24726] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
            >
              {downloading ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
              Download
            </button>
          )}
          {isActive && (
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="flex items-center gap-1.5 rounded-full border border-red-200 px-4 py-2 text-[14px] font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              {cancelling ? <Loader2 className="size-4 animate-spin" /> : <StopCircle className="size-4" />}
              Cancel Job
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#e5e5e5]">
        <TabButton active={activeTab === "status"} onClick={() => setActiveTab("status")} icon={Clock} label="Status" />
        <TabButton active={activeTab === "logs"} onClick={() => { setActiveTab("logs"); if (logs === null) loadLogs(); }} icon={Terminal} label="Logs" />
        <TabButton active={activeTab === "retries"} onClick={() => { setActiveTab("retries"); if (retries === null) loadRetries(); }} icon={History} label="Retries" />
      </div>

      {/* Tab content */}
      {activeTab === "status" && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
            <h2 className="mb-4 text-[16px] font-bold text-[#1a1a1a]">Job Information</h2>
            <div className="space-y-3">
              <InfoRow label="Job ID" value={job?.id || jobId} mono />
              <InfoRow label="Tool" value={job?.tool_name || job?.tool || "—"} />
              <InfoRow label="Input File" value={job?.input_file_name || job?.filename || "—"} />
              <InfoRow label="Output File" value={job?.output_filename || "—"} />
              <InfoRow label="Status" value={job?.status || job?.state || "—"} />
              <InfoRow label="Progress" value={status?.progress ? `${status.progress}%` : "—"} />
              <InfoRow label="Created" value={formatDate(job?.created_at || job?.created_date)} />
              <InfoRow label="Started" value={formatDate(job?.started_at)} />
              <InfoRow label="Completed" value={formatDate(job?.completed_at || job?.finished_at)} />
              <InfoRow label="Error" value={job?.error || status?.error || "—"} />
            </div>
          </div>

          {isActive && (
            <div className="flex items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3">
              <Loader2 className="size-4 animate-spin text-blue-600" />
              <span className="text-[14px] text-blue-700">
                This job is currently running. Status updates automatically every 2 seconds.
              </span>
            </div>
          )}
        </div>
      )}

      {activeTab === "logs" && (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[#1a1a1a]">Execution Logs</h2>
            <button
              onClick={loadLogs}
              className="flex items-center gap-1 text-[13px] font-medium text-[#D24726] hover:underline"
            >
              <RefreshCw className="size-3" />
              Refresh
            </button>
          </div>
          {logs === null ? (
            <div className="flex items-center justify-center py-6">
              <Loader2 className="size-5 animate-spin text-[#D24726]" />
            </div>
          ) : logs.length === 0 ? (
            <p className="py-6 text-center text-[14px] text-[#888]">No logs available</p>
          ) : (
            <div className="space-y-1.5">
              {logs.map((log, i) => (
                <div
                  key={i}
                  className="flex gap-3 rounded-lg bg-[#f8f8f8] px-3 py-2 font-mono text-[13px]"
                >
                  <span className="shrink-0 text-[#888]">
                    {formatDate(log.timestamp || log.created_at || log.date)}
                  </span>
                  <span className={`shrink-0 font-semibold ${log.level === "ERROR" ? "text-red-600" : log.level === "WARN" ? "text-yellow-600" : "text-blue-600"}`}>
                    {log.level || "INFO"}
                  </span>
                  <span className="text-[#333]">{log.message || log.msg || log.text || JSON.stringify(log)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "retries" && (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] font-bold text-[#1a1a1a]">Retry History</h2>
            <button
              onClick={loadRetries}
              className="flex items-center gap-1 text-[13px] font-medium text-[#D24726] hover:underline"
            >
              <RefreshCw className="size-3" />
              Refresh
            </button>
          </div>
          {retries === null ? (
            <div className="flex items-center justify-center py-6">
              <Loader2 className="size-5 animate-spin text-[#D24726]" />
            </div>
          ) : retries.length === 0 ? (
            <p className="py-6 text-center text-[14px] text-[#888]">No retries recorded</p>
          ) : (
            <div className="space-y-2">
              {retries.map((retry, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#D24726] text-[12px] font-bold text-white">
                      {retry.attempt || i + 1}
                    </span>
                    <span className="text-[14px] text-[#333]">
                      {retry.reason || retry.error || `Attempt ${retry.attempt || i + 1}`}
                    </span>
                  </div>
                  <span className="text-[13px] text-[#888]">
                    {formatDate(retry.timestamp || retry.created_at || retry.date)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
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

function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-[14px] font-semibold transition-colors ${
        active
          ? "border-[#D24726] text-[#D24726]"
          : "border-transparent text-[#666] hover:text-[#333]"
      }`}
    >
      <Icon className="size-4" />
      {label}
    </button>
  );
}

function InfoRow({ label, value, mono }) {
  return (
    <div className="flex gap-4 border-b border-[#f0f0f0] py-2 last:border-0">
      <span className="w-36 shrink-0 text-[14px] font-medium text-[#888]">{label}</span>
      <span className={`text-[14px] text-[#1a1a1a] ${mono ? "font-mono text-[13px]" : ""}`}>
        {value}
      </span>
    </div>
  );
}
