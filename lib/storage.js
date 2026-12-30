/**
 * Storage API functions — all /api/v1/uploads/ endpoints
 * Fixed: chunked upload paths match backend (chunk/ not chunked/)
 */

import { api, uploadWithProgress } from "./api";

// ── Single & Multi-File Uploads ────────────────────────────────────────

/**
 * Upload a single file via multipart/form-data with field name "file" to /api/v1/uploads/
 */
export async function uploadFile(file, { onProgress } = {}) {
  const formData = new FormData();
  formData.append("file", file);
  return uploadWithProgress("/api/v1/uploads/", formData, { onProgress });
}

/**
 * Upload multiple files via multipart/form-data to /api/v1/uploads/
 */
export async function uploadFiles(files, { onProgress } = {}) {
  const formData = new FormData();
  const fileList = Array.isArray(files) ? files : [files];
  fileList.forEach((f) => formData.append("files", f));
  return uploadWithProgress("/api/v1/uploads/", formData, { onProgress });
}

// ── Chunked Uploads ────────────────────────────────────────────────────

/**
 * Initialize a chunked upload session
 * Backend: POST /api/v1/uploads/chunk/init/
 */
export async function initChunkedUpload(filename, fileSize) {
  return api.post("/api/v1/uploads/chunk/init/", {
    filename,
    file_size: fileSize,
    total_size: fileSize,
  });
}

/**
 * Upload a single chunk
 * Backend: POST /api/v1/uploads/chunk/append/
 */
export async function uploadChunk(uploadId, chunk, chunkIndex, { onProgress } = {}) {
  const formData = new FormData();
  formData.append("chunk", chunk);
  formData.append("chunk_index", chunkIndex);
  formData.append("upload_id", uploadId);
  return uploadWithProgress("/api/v1/uploads/chunk/append/", formData, {
    onProgress,
  });
}

/**
 * Finalize a chunked upload session
 * Backend: POST /api/v1/uploads/chunk/complete/
 */
export async function completeChunkedUpload(uploadId) {
  return api.post("/api/v1/uploads/chunk/complete/", {
    upload_id: uploadId,
  });
}

// ── URL & Cloud Imports ────────────────────────────────────────────────

/**
 * Upload file from a remote URL (SSRF protected)
 * Backend: POST /api/v1/uploads/remote-url/
 */
export async function uploadFromUrl(url, filename) {
  const payload = { url };
  if (filename) payload.filename = filename;
  return api.post("/api/v1/uploads/remote-url/", payload);
}

/**
 * Upload file from a cloud provider (e.g. google-drive, dropbox)
 * Backend: POST /api/v1/uploads/cloud/
 */
export async function uploadFromCloud(provider, data = {}) {
  return api.post("/api/v1/uploads/cloud/", { provider, ...data });
}

/**
 * Get status of an ongoing upload
 * Backend: GET /api/v1/uploads/{upload_id}/status/
 */
export async function getUploadStatus(uploadId) {
  return api.get(`/api/v1/uploads/${uploadId}/status/`);
}

// ── Legacy / Cloud Auth Endpoints ─────────────────────────────────────

export async function getGoogleDriveAuthUrl() {
  return api.get("/api/v1/cloud/google-drive/auth/");
}

export async function exchangeGoogleDriveCode(code) {
  return api.get(`/api/v1/cloud/google-drive/callback/?code=${encodeURIComponent(code)}`);
}

export async function importFromGoogleDrive({ access_token, file_id }) {
  return api.post("/api/v1/cloud/google-drive/import/", { access_token, file_id });
}

export async function getDropboxAuthUrl() {
  return api.get("/api/v1/cloud/dropbox/auth/");
}

export async function exchangeDropboxCode(code) {
  return api.get(`/api/v1/cloud/dropbox/callback/?code=${encodeURIComponent(code)}`);
}

export async function importFromDropbox({ access_token, path }) {
  return api.post("/api/v1/cloud/dropbox/import/", { access_token, path });
}

// ── File Management ────────────────────────────────────────────────────

export async function getFileDetails(fileId) {
  return api.get(`/api/v1/uploads/${fileId}/`);
}

export async function deleteFile(fileId) {
  return api.delete(`/api/v1/uploads/${fileId}/`);
}

// ── Dashboard Stubs ────────────────────────────────────────────────────

export async function listFiles() {
  return [];
}

export async function downloadFile(fileId) {
  return new Blob([]);
}

export async function updateFileMetadata(fileId, data) {
  return { error: false, message: "Metadata update not available on the backend yet." };
}
