/**
 * Subscriptions API functions — all /api/v1/subscriptions/ endpoints
 */

import { api } from "./api";

// ── Subscription Plans ────────────────────────────────────────────────

/**
 * List all available subscription plans.
 * GET /api/v1/subscriptions/
 */
export async function listPlans() {
  return api.get("/api/v1/subscriptions/");
}

// ── Current User's Subscriptions ──────────────────────────────────────

/**
 * List the current user's subscriptions.
 * GET /api/v1/subscriptions/my/
 */
export async function getMySubscriptions() {
  return api.get("/api/v1/subscriptions/my/");
}

// ── Subscribe to a Plan ───────────────────────────────────────────────

/**
 * Subscribe to a subscription plan.
 * POST /api/v1/subscriptions/subscribe/
 * @param {string|number} planId - The plan ID to subscribe to
 */
export async function subscribeToPlan(planId) {
  return api.post("/api/v1/subscriptions/subscribe/", { plan: planId });
}

// ── Cancel a Subscription ─────────────────────────────────────────────

/**
 * Cancel a subscription by its UUID.
 * POST /api/v1/subscriptions/<pk>/cancel/
 * @param {string} subscriptionId - The subscription UUID
 */
export async function cancelSubscription(subscriptionId) {
  return api.post(`/api/v1/subscriptions/${subscriptionId}/cancel/`);
}
