/**
 * Admin Panel API functions — all /api/v1/admin-panel/ endpoints
 * Admin/staff only — must be gated by is_staff/is_superuser on the frontend.
 */

import { api } from "./api";

// ── User Management ───────────────────────────────────────────────────

/**
 * List all users.
 * GET /api/v1/admin-panel/users/
 */
export async function listUsers(params = {}) {
  const query = new URLSearchParams(params).toString();
  const path = `/api/v1/admin-panel/users/${query ? `?${query}` : ""}`;
  return api.get(path);
}

/**
 * Get details of a specific user.
 * GET /api/v1/admin-panel/users/<user_id>/
 * @param {string} userId - The user ID
 */
export async function getUserDetail(userId) {
  return api.get(`/api/v1/admin-panel/users/${userId}/`);
}

/**
 * Suspend a user.
 * POST /api/v1/admin-panel/users/<user_id>/suspend/
 * @param {string} userId - The user ID
 */
export async function suspendUser(userId) {
  return api.post(`/api/v1/admin-panel/users/${userId}/suspend/`);
}

/**
 * Reactivate a suspended user.
 * POST /api/v1/admin-panel/users/<user_id>/reactivate/
 * @param {string} userId - The user ID
 */
export async function reactivateUser(userId) {
  return api.post(`/api/v1/admin-panel/users/${userId}/reactivate/`);
}

/**
 * Soft-delete a user.
 * DELETE /api/v1/admin-panel/users/<user_id>/delete/
 * @param {string} userId - The user ID
 */
export async function deleteUser(userId) {
  return api.delete(`/api/v1/admin-panel/users/${userId}/delete/`);
}

/**
 * Restore a deleted user.
 * POST /api/v1/admin-panel/users/<user_id>/restore/
 * @param {string} userId - The user ID
 */
export async function restoreUser(userId) {
  return api.post(`/api/v1/admin-panel/users/${userId}/restore/`);
}

/**
 * Change a user's role.
 * POST /api/v1/admin-panel/users/<user_id>/change-role/
 * @param {string} userId - The user ID
 * @param {Object} payload - { role: string }
 */
export async function changeUserRole(userId, payload) {
  return api.post(`/api/v1/admin-panel/users/${userId}/change-role/`, payload);
}

/**
 * Force a password reset for a user.
 * POST /api/v1/admin-panel/users/<user_id>/force-password-reset/
 * @param {string} userId - The user ID
 */
export async function forcePasswordReset(userId) {
  return api.post(`/api/v1/admin-panel/users/${userId}/force-password-reset/`);
}

/**
 * Get a user's activity log.
 * GET /api/v1/admin-panel/users/<user_id>/activity/
 * @param {string} userId - The user ID
 */
export async function getUserActivity(userId) {
  return api.get(`/api/v1/admin-panel/users/${userId}/activity/`);
}

// ── Roles & Permissions (RBAC) ─────────────────────────────────────────

/**
 * List all roles.
 * GET /api/v1/admin-panel/roles/
 */
export async function listRoles() {
  return api.get("/api/v1/admin-panel/roles/");
}

/**
 * Get details of a specific role.
 * GET /api/v1/admin-panel/roles/<role_id>/
 * @param {string} roleId - The role ID
 */
export async function getRoleDetail(roleId) {
  return api.get(`/api/v1/admin-panel/roles/${roleId}/`);
}

/**
 * Update a role.
 * PATCH /api/v1/admin-panel/roles/<role_id>/
 * @param {string} roleId - The role ID
 * @param {Object} payload - Role update data
 */
export async function updateRole(roleId, payload) {
  return api.patch(`/api/v1/admin-panel/roles/${roleId}/`, payload);
}

/**
 * List all permissions.
 * GET /api/v1/admin-panel/permissions/
 */
export async function listPermissions() {
  return api.get("/api/v1/admin-panel/permissions/");
}

// ── Audit Logs ─────────────────────────────────────────────────────────

/**
 * List all audit logs (system-wide).
 * GET /api/v1/admin-panel/audit-logs/
 */
export async function listAuditLogs(params = {}) {
  const query = new URLSearchParams(params).toString();
  const path = `/api/v1/admin-panel/audit-logs/${query ? `?${query}` : ""}`;
  return api.get(path);
}
