/**
 * Dashboard API functions — all /api/v1/dashboard/ endpoints
 */

import { api } from "./api";

// ── Dashboard Overview ─────────────────────────────────────────────────

export async function getDashboardOverview() {
  return api.get("/api/v1/dashboard/");
}

// ── Dashboard Profile ──────────────────────────────────────────────────

export async function getDashboardProfile() {
  return api.get("/api/v1/dashboard/profile/");
}

export async function updateDashboardProfile(data) {
  return api.patch("/api/v1/dashboard/profile/", data);
}

// ── Dashboard Files ─────────────────────────────────────────────────────

export async function getDashboardFiles(params = {}) {
  const query = new URLSearchParams(params).toString();
  const path = `/api/v1/dashboard/files/${query ? `?${query}` : ""}`;
  return api.get(path);
}

export async function deleteDashboardFile(fileId) {
  return api.delete(`/api/v1/dashboard/files/${fileId}/`);
}

// ── Converted Files ─────────────────────────────────────────────────────

export async function getConvertedFiles(params = {}) {
  const query = new URLSearchParams(params).toString();
  const path = `/api/v1/dashboard/converted-files/${query ? `?${query}` : ""}`;
  return api.get(path);
}

// ── History ────────────────────────────────────────────────────────────

export async function getDashboardHistory(params = {}) {
  const query = new URLSearchParams(params).toString();
  const path = `/api/v1/dashboard/history/${query ? `?${query}` : ""}`;
  return api.get(path);
}

export async function deleteHistoryEntry(entryId) {
  return api.delete(`/api/v1/dashboard/history/${entryId}/`);
}
