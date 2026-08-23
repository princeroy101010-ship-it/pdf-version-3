"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Bell,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Trash2,
  CheckCheck,
  RefreshCw,
} from "lucide-react";
import {
  listNotifications,
  getUnreadCount,
  markAllRead,
  markNotificationRead,
  deleteNotification,
} from "@/lib/notifications";

export default function DashboardNotificationsPage() {
  // Data state
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Action loading states
  const [markingAll, setMarkingAll] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  // ── Load data ────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [notifData, countData] = await Promise.allSettled([
        listNotifications(),
        getUnreadCount(),
      ]);
      if (notifData.status === "fulfilled") {
        const data = notifData.value;
        setNotifications(Array.isArray(data) ? data : data?.results || []);
      }
      if (countData.status === "fulfilled") {
        const c = countData.value;
        setUnreadCount(c?.unread_count ?? c?.count ?? (typeof c === "number" ? c : 0));
      }
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load notifications");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function flash(msg) {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  }

  // ── Format helpers ──────────────────────────────────────────────────
  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatTime(dateStr) {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // ── Mark all as read ─────────────────────────────────────────────────
  async function handleMarkAllRead() {
    setMarkingAll(true);
    setError(null);
    try {
      await markAllRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true, read: true })));
      setUnreadCount(0);
      flash("All notifications marked as read.");
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to mark all as read");
    } finally {
      setMarkingAll(false);
    }
  }

  // ── Mark single as read ──────────────────────────────────────────────
  async function handleMarkRead(notifId) {
    setActionLoading(`read-${notifId}`);
    setError(null);
    try {
      await markNotificationRead(notifId);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notifId ? { ...n, is_read: true, read: true } : n)),
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to mark notification as read");
    } finally {
      setActionLoading(null);
    }
  }

  // ── Delete notification ──────────────────────────────────────────────
  async function handleDelete(notifId) {
    setActionLoading(`delete-${notifId}`);
    setError(null);
    try {
      await deleteNotification(notifId);
      setNotifications((prev) => prev.filter((n) => n.id !== notifId));
      flash("Notification deleted.");
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to delete notification");
    } finally {
      setActionLoading(null);
    }
  }

  function isRead(notif) {
    return notif.is_read || notif.read || notif.read_at != null;
  }

  // ── Render ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="size-6 animate-spin text-[#D24726]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a1a]">Notifications</h1>
          <p className="mt-1 text-[15px] text-[#666]">
            {unreadCount > 0
              ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}.`
              : "You're all caught up."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadData}
            className="flex items-center gap-1.5 rounded-full border border-[#e5e5e5] px-3 py-2 text-[13px] font-medium text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
          >
            <RefreshCw className="size-3.5" />
            Refresh
          </button>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              disabled={markingAll}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#D24726] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
            >
              {markingAll ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <CheckCheck className="size-3.5" />
              )}
              {markingAll ? "Marking…" : "Mark All Read"}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </div>
      )}

      {successMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-[14px] text-green-700">
          <CheckCircle2 className="size-4 shrink-0" />
          {successMsg}
        </div>
      )}

      {/* Notifications list */}
      {notifications.length === 0 ? (
        <div className="rounded-xl border border-[#e5e5e5] bg-white p-12 text-center">
          <Bell className="mx-auto mb-3 size-12 text-[#ddd]" />
          <p className="text-[16px] font-semibold text-[#333]">No notifications</p>
          <p className="mt-1 text-[14px] text-[#888]">You don&apos;t have any notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((notif) => {
            const read = isRead(notif);
            const Icon = Bell;
            return (
              <div
                key={notif.id}
                className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
                  read ? "border-[#e5e5e5] bg-white" : "border-[#D24726]/20 bg-[#FDF0EC]/30"
                }`}
              >
                {/* Icon */}
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
                    read ? "bg-[#f5f5f5]" : "bg-[#FDF0EC]"
                  }`}
                >
                  <Icon className={`size-4 ${read ? "text-[#888]" : "text-[#D24726]"}`} />
                </span>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-[15px] font-semibold text-[#1a1a1a]">
                      {notif.title || notif.message || "Notification"}
                    </p>
                    {!read && (
                      <span className="inline-flex size-2 shrink-0 rounded-full bg-[#D24726]" />
                    )}
                  </div>
                  {notif.body && notif.body !== notif.title && (
                    <p className="mt-0.5 text-[14px] text-[#666]">{notif.body}</p>
                  )}
                  <p className="mt-1 text-[13px] text-[#888]">
                    {formatDate(notif.created_at || notif.created_date)}
                    {formatTime(notif.created_at || notif.created_date) &&
                      ` · ${formatTime(notif.created_at || notif.created_date)}`}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-1">
                  {!read && (
                    <button
                      onClick={() => handleMarkRead(notif.id)}
                      disabled={actionLoading === `read-${notif.id}`}
                      title="Mark as read"
                      className="rounded-lg p-2 text-[#666] transition-colors hover:bg-[#f5f5f5] hover:text-[#D24726] disabled:opacity-60"
                    >
                      {actionLoading === `read-${notif.id}` ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="size-4" />
                      )}
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notif.id)}
                    disabled={actionLoading === `delete-${notif.id}`}
                    title="Delete"
                    className="rounded-lg p-2 text-[#666] transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-60"
                  >
                    {actionLoading === `delete-${notif.id}` ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <Trash2 className="size-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
