/**
 * Notifications API functions — all /api/v1/notifications/ endpoints
 */

import { api } from "./api";

// ── List & Count ───────────────────────────────────────────────────────

/**
 * List the user's notifications.
 * GET /api/v1/notifications/
 */
export async function listNotifications() {
  return api.get("/api/v1/notifications/");
}

/**
 * Get count of unread notifications.
 * GET /api/v1/notifications/unread-count/
 */
export async function getUnreadCount() {
  return api.get("/api/v1/notifications/unread-count/");
}

// ── Mark as Read ──────────────────────────────────────────────────────

/**
 * Mark all notifications as read.
 * PATCH /api/v1/notifications/read-all/
 */
export async function markAllRead() {
  return api.patch("/api/v1/notifications/read-all/");
}

/**
 * Mark a single notification as read.
 * PATCH /api/v1/notifications/<notification_id>/read/
 * @param {string} notificationId - The notification ID
 */
export async function markNotificationRead(notificationId) {
  return api.patch(`/api/v1/notifications/${notificationId}/read/`);
}

// ── Delete ────────────────────────────────────────────────────────────

/**
 * Delete a notification.
 * DELETE /api/v1/notifications/<notification_id>/
 * @param {string} notificationId - The notification ID
 */
export async function deleteNotification(notificationId) {
  return api.delete(`/api/v1/notifications/${notificationId}/`);
}
