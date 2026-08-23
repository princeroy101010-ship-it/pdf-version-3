/**
 * Developer API functions — all /api/v1/developer/ endpoints
 */

import { api } from "./api";

// ── API Keys ───────────────────────────────────────────────────────────

/**
 * List the developer's API keys.
 * GET /api/v1/developer/api-keys/
 */
export async function listApiKeys() {
  return api.get("/api/v1/developer/api-keys/");
}

/**
 * Create a new API key.
 * POST /api/v1/developer/api-keys/
 * @param {Object} payload - { name: string }
 */
export async function createApiKey(payload) {
  return api.post("/api/v1/developer/api-keys/", payload);
}

/**
 * Delete an API key by UUID.
 * DELETE /api/v1/developer/api-keys/<pk>/
 * @param {string} keyId - The API key UUID
 */
export async function deleteApiKey(keyId) {
  return api.delete(`/api/v1/developer/api-keys/${keyId}/`);
}

/**
 * Regenerate an API key by UUID.
 * POST /api/v1/developer/api-keys/<pk>/regenerate/
 * @param {string} keyId - The API key UUID
 */
export async function regenerateApiKey(keyId) {
  return api.post(`/api/v1/developer/api-keys/${keyId}/regenerate/`);
}

// ── Usage & Logs ────────────────────────────────────────────────────────

/**
 * Get developer API usage stats.
 * GET /api/v1/developer/usage/
 */
export async function getDeveloperUsage() {
  return api.get("/api/v1/developer/usage/");
}

/**
 * List API request logs.
 * GET /api/v1/developer/logs/
 */
export async function getDeveloperLogs() {
  return api.get("/api/v1/developer/logs/");
}
