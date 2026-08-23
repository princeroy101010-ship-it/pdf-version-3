/**
 * Backend Integration — Orchestration for tool jobs
 */

import { api } from "./api";
import {
  submitToolJob,
  pollJobStatus,
  getJobDetails,
  downloadResult,
  getDownloadUrl,
  cancelJob,
  retryJob,
} from "./convert";
import { getToolConfig } from "./api-config";

/**
 * Process a tool job end-to-end:
 * 1. Creates a FormData with the file(s) and options
 * 2. Submits directly to the tool's endpoint via submitToolJob(slug, formData, { onProgress })
 * 3. Gets the job_id from the response
 * 4. Polls job status via pollJobStatus(jobId, onStatus)
 * 5. On completion, gets download URL from job details
 * 6. Downloads the result file
 * 7. Returns { blob, filename, contentType, jobId, status }
 */
function extractBackendError(error) {
  const data =
    error?.data ??
    error?.response?.data ??
    error?.response ??
    null;

  // Already an Error
  if (error instanceof Error && error.message) {
    if (error.message !== "[object Object]") {
      return error.message;
    }
  }

  // Backend JSON object
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const messages = [];

    Object.entries(data).forEach(([field, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (
            item !== null &&
            typeof item === "object"
          ) {
            // Handle nested objects
            if (item.message) {
              messages.push(String(item.message));
            } else if (item.detail) {
              messages.push(String(item.detail));
            } else {
              messages.push(JSON.stringify(item));
            }
          } else {
            messages.push(
              field === "non_field_errors"
                ? String(item)
                : `${field}: ${String(item)}`
            );
          }
        });
      } else if (
        value !== null &&
        typeof value === "object"
      ) {
        if (value.message) {
          messages.push(String(value.message));
        } else if (value.detail) {
          messages.push(String(value.detail));
        } else {
          messages.push(`${field}: ${JSON.stringify(value)}`);
        }
      } else if (typeof value === "string") {
        messages.push(
          field === "detail"
            ? value
            : `${field}: ${value}`
        );
      } else if (value !== null && value !== undefined) {
        messages.push(
          field === "detail"
            ? String(value)
            : `${field}: ${String(value)}`
        );
      }
    });

    if (messages.length > 0) {
      return messages.join(" ");
    }

    if (data.detail) return String(data.detail);
    if (data.message) return String(data.message);
    if (data.error) return String(data.error);
  }

  // String response
  if (typeof data === "string" && data.trim()) {
    return data;
  }

  // Direct error fields
  if (error?.detail) {
    return String(error.detail);
  }

  if (error?.message && error.message !== "[object Object]") {
    return String(error.message);
  }

  return "Request failed. Please try again.";
}
export async function processToolJob({
  files,
  slug,
  options = {},
  onUploadProgress,
  onStatus,
}) {
  if (!slug) {
    throw new Error("Tool slug is required.");
  }

  const config = typeof getToolConfig === "function" ? getToolConfig(slug) : null;
  const fileFieldName =
    config?.fileField ||
    (Array.isArray(files) && files.length > 1 ? "files" : "file");

  const formData = new FormData();

  // 1. Attach file(s)
  if (files) {
    if (Array.isArray(files)) {
      files.forEach((file) => {
        formData.append(fileFieldName, file);
      });
    } else {
      formData.append(fileFieldName, files);
    }
  }

  // Attach options
  if (options && typeof options === "object") {
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (
          typeof value === "object" &&
          !(value instanceof Blob) &&
          !(value instanceof File)
        ) {
          formData.append(key, JSON.stringify(value));
        } else {
          formData.append(key, value);
        }
      }
    });
  }

  // 2. Submit directly to tool endpoint
let response;

try {
  response = await submitToolJob(slug, formData, {
    onProgress: onUploadProgress,
  });
} catch (error) {
  const message = extractBackendError(error);

  const normalizedError = new Error(message);
  normalizedError.status =
    error?.status ||
    error?.response?.status ||
    400;

  normalizedError.data =
    error?.data ||
    error?.response?.data ||
    null;

  throw normalizedError;
}

  // 3. Get job_id from response
  const jobId =
    response?.job_id || response?.jobId || response?.id || response?.data?.job_id;
  if (!jobId) {
    throw new Error(
      response?.message ||
        response?.error ||
        "Failed to start job: missing job ID."
    );
  }

  // 4. Poll job status
  const finalStatus = await pollJobStatus(jobId, onStatus);

  const state = String(
    finalStatus?.status || finalStatus?.state || ""
  ).toLowerCase();
if (["failed", "error", "cancelled", "canceled", "expired"].includes(state)) {
  throw new Error(
    finalStatus?.error_message ||
      finalStatus?.error ||
      finalStatus?.detail ||
      finalStatus?.message ||
      `Job finished with status: ${state}`
  );
}

  // 5. On completion, get download URL
  let downloadUrl = finalStatus?.download_url || finalStatus?.downloadUrl;
  if (!downloadUrl) {
    downloadUrl = await getDownloadUrl(jobId);
  }

  if (!downloadUrl) {
    throw new Error("Job completed but no download URL was found.");
  }

  // 6. Download result file
  const downloadRes = await downloadResult(downloadUrl);

  // 7. Return result object
  return {
    blob: downloadRes.blob,
    filename: downloadRes.filename,
    contentType: downloadRes.contentType,
    jobId,
    status: finalStatus,
  };
}

/**
 * Fetch available tools from backend
 */
export async function getBackendToolList() {
  return api.get("/api/v1/tools/");
}

/**
 * Cancel a job on the backend
 */
export async function cancelBackendJob(jobId) {
  return cancelJob(jobId);
}

/**
 * Retry a job on the backend
 */
export async function retryBackendJob(jobId) {
  return retryJob(jobId);
}

// ── Backwards compatibility helpers ───────────────────────────────────

export async function uploadAndConvertFile({
  file,
  route,
  options,
  onUploadProgress,
  onStatus,
}) {
  return processToolJob({
    files: file,
    slug: route,
    options,
    onUploadProgress,
    onStatus,
  });
}

export async function pollBackendJob(jobId, onStatus, opts) {
  return pollJobStatus(jobId, onStatus, opts);
}

export async function downloadBackendJob(jobId) {
  const downloadUrl = await getDownloadUrl(jobId);
  if (!downloadUrl) {
    throw new Error("No download URL found for job " + jobId);
  }
  return downloadResult(downloadUrl);
}
