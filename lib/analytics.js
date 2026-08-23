/**
 * Analytics API functions — all /api/v1/analytics/ endpoints
 */

import { api } from "./api";

// ── Conversion History ────────────────────────────────────────────────

/**
 * List the user's conversion history (analytics).
 * GET /api/v1/analytics/history/
 */
export async function getAnalyticsHistory() {
  return api.get("/api/v1/analytics/history/");
}

/**
 * Get details of a specific history entry by UUID.
 * GET /api/v1/analytics/history/<pk>/
 * @param {string} entryId - The history entry UUID
 */
export async function getAnalyticsHistoryDetail(entryId) {
  return api.get(`/api/v1/analytics/history/${entryId}/`);
}

/**
 * Delete a history entry by UUID.
 * DELETE /api/v1/analytics/history/<pk>/
 * @param {string} entryId - The history entry UUID
 */
export async function deleteAnalyticsHistoryEntry(entryId) {
  return api.delete(`/api/v1/analytics/history/${entryId}/`);
}

// ── Usage Analytics ────────────────────────────────────────────────────

/**
 * Get the user's usage analytics summary.
 * GET /api/v1/analytics/usage/
 */
export async function getUsageAnalytics() {
  return api.get("/api/v1/analytics/usage/");
}

// ── Dashboard Stats ────────────────────────────────────────────────────

/**
 * Get dashboard stats (totals, charts).
 * GET /api/v1/analytics/stats/
 */
export async function getAnalyticsStats() {
  return api.get("/api/v1/analytics/stats/");
}
