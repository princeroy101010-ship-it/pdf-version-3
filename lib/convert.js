/**
 * Conversion & Job Management API functions
 * Fixed: properly unwraps backend response { success, data: {...} }
 */

import { api, uploadWithProgress, joinApiUrl, API_BASE_URL } from "./api";
import {
  getToolEndpoint,
  getJobStatusUrl,
  getJobDetailsUrl,
  getCancelJobUrl,
  getRetryJobUrl,
} from "./api-config";

// ── Job Submission ─────────────────────────────────────────────────────

/**
 * Submits multipart/form-data directly to the tool's specific endpoint.
 * Progress callback supported via uploadWithProgress.
 */
export async function submitToolJob(slug, formData, { onProgress } = {}) {
  const endpoint =
    typeof getToolEndpoint === "function"
      ? getToolEndpoint(slug)
      : `/api/v1/tools/${slug}/`;
      
  return uploadWithProgress(endpoint, formData, { onProgress });
}

// ── Job Queries & Actions ─────────────────────────────────────────────

/**
 * Helper: unwrap backend response.
 * Backend returns { success: true, data: {...} } for job status/detail.
 * Tool endpoints return flat { id, status, ... } directly.
 */
function unwrapResponse(response) {
  if (!response) return null;
  // If response has a data wrapper, unwrap it
  if (response.data && typeof response.data === "object") {
    return response.data;
  }
  
  // Otherwise return as-is (flat response from tool endpoints)
  return response;
}

/**
 * Fetch status of a job
 */
export async function getJobStatus(jobId) {
  const url =
    typeof getJobStatusUrl === "function"
      ? getJobStatusUrl(jobId)
      : `/api/v1/jobs/${jobId}/`;
  const response = await api.get(url);
  console.log("========== JOB STATUS API ==========");
  console.log("JOB ID:", jobId);
  console.log("RAW BACKEND RESPONSE:", response);
  console.log(
    "RAW BACKEND RESPONSE JSON:",
    JSON.stringify(response, null, 2)
  );
  console.log("====================================");
  return unwrapResponse(response);
}

/**
 * Fetch full details of a job (includes download_url)
 */
export async function getJobDetails(jobId) {
  const url =
    typeof getJobDetailsUrl === "function"
      ? getJobDetailsUrl(jobId)
      : `/api/v1/jobs/${jobId}/details/`;
  const response = await api.get(url);
  
  return unwrapResponse(response);
}

/**
 * Cancel an active job
 */
export async function cancelJob(jobId) {
  const url =
    typeof getCancelJobUrl === "function"
      ? getCancelJobUrl(jobId)
      : `/api/v1/jobs/${jobId}/cancel/`;
  return api.post(url);
}

/**
 * Retry a failed or cancelled job
 */
export async function retryJob(jobId) {
  const url =
    typeof getRetryJobUrl === "function"
      ? getRetryJobUrl(jobId)
      : `/api/v1/jobs/${jobId}/retry/`;
  return api.post(url);
}

/**
 * List jobs
 */
export async function listJobs() {
  const response = await api.get("/api/v1/jobs/");
  return unwrapResponse(response);
}

// ── Polling Helper ─────────────────────────────────────────────────────

/**
 * Poll job status until it reaches a terminal state.
 * Terminal states: completed, done, failed, error, cancelled, canceled, expired.
 */
export async function pollJobStatus(
  jobId,
  onStatus,
  { intervalMs = 2000, maxAttempts = 150 } = {}
) {
  const terminalStates = [
    "completed",
    "done",
    "failed",
    "error",
    "cancelled",
    "canceled",
    "expired",
  ];

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const status = await getJobStatus(jobId);
    if (onStatus) {
      onStatus(status, attempt);
    }

    const state = String(status?.status || status?.state || "").toLowerCase();
    if (terminalStates.includes(state)) {
      return status;
    }

    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }

  throw new Error("Polling timed out waiting for job completion");
}

// ── Download Helpers ───────────────────────────────────────────────────

/**
 * Download a result file from downloadUrl
 * Returns { blob, filename, contentType }
 */
export async function downloadResult(downloadUrl) {
  if (!downloadUrl) {
    throw new Error("Download URL is required");
  }

  const fullUrl = joinApiUrl(API_BASE_URL, downloadUrl);

  const response = await fetch(fullUrl);

  if (!response.ok) {
    let errData = {};
    try {
      errData = await response.json();
    } catch {}
    const error = new Error(
      errData?.detail ||
        errData?.message ||
        `Download failed with status ${response.status}`
    );
    error.status = response.status;
    error.data = errData;
    throw error;
  }

  const blob = await response.blob();

  const contentDisposition = response.headers.get("Content-Disposition") || "";
  let filename = "result_file";
  const filenameMatch = contentDisposition.match(
    /filename\*?=(?:UTF-8'')?["']?([^"';]+)/i
  );
  if (filenameMatch) {
    filename = decodeURIComponent(filenameMatch[1]);
  } else {
    try {
      const parsedUrl = new URL(fullUrl, "https://dummy.org");
      const pathname = parsedUrl.pathname;
      const lastSegment = pathname.split("/").filter(Boolean).pop();
      if (lastSegment && lastSegment.includes(".")) {
        filename = decodeURIComponent(lastSegment);
      }
    } catch {}
  }

  const contentType =
    response.headers.get("Content-Type") || "application/octet-stream";

  return { blob, filename, contentType };
}

/**
 * Convenience function that calls getJobDetails and extracts download_url
 */
export async function getDownloadUrl(jobId) {
  const details = await getJobDetails(jobId);
  return (
    details?.download_url || details?.downloadUrl || details?.result_url || null
  );
}

/**
 * Backwards compatibility download function
 */
export async function downloadConvertedFile(jobId) {
  const downloadUrl = await getDownloadUrl(jobId);
  if (!downloadUrl) {
    throw new Error("No download URL returned for job " + jobId);
  }
  return downloadResult(downloadUrl);
}
