/**
 * Tools API functions — /api/v1/tools/ and /api/v1/categories/ endpoints
 * Matches the Django backend exactly.
 */

import { api } from "./api";

// ── Tools ──────────────────────────────────────────────────────────────

/**
 * List all tools, optionally filtered by category.
 * Backend: GET /api/v1/tools/?category={category}
 */
export async function listTools(params = {}) {
  const query = new URLSearchParams(params).toString();
  const path = `/api/v1/tools/${query ? `?${query}` : ""}`;
  return api.get(path);
}

export async function getToolDetails(toolId) {
  return api.get(`/api/v1/tools/${toolId}/`);
}

// ── Categories ─────────────────────────────────────────────────────────

/**
 * List all tool categories with tool counts.
 * Backend: GET /api/v1/categories/
 */
export async function getToolCategories() {
  return api.get("/api/v1/categories/");
}

/**
 * Get tools by category — uses the tools list with category filter.
 * Backend: GET /api/v1/tools/?category={category}
 */
export async function getToolsByCategory(category) {
  return api.get(`/api/v1/tools/?category=${encodeURIComponent(category)}`);
}
