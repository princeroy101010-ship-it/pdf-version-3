/**
 * Payments API functions — all /api/v1/payments/ endpoints
 * Note: Stripe webhook (POST /api/v1/payments/webhook/) is backend-only and NOT included.
 */

import { api } from "./api";

// ── Payment History ───────────────────────────────────────────────────

/**
 * List the user's payment history.
 * GET /api/v1/payments/
 */
export async function listPayments() {
  return api.get("/api/v1/payments/");
}

/**
 * Get details of a specific payment by UUID.
 * GET /api/v1/payments/<id>/
 * @param {string} paymentId - The payment UUID
 */
export async function getPayment(paymentId) {
  return api.get(`/api/v1/payments/${paymentId}/`);
}

// ── Create Payment ────────────────────────────────────────────────────

/**
 * Create a new payment.
 * POST /api/v1/payments/create/
 * @param {Object} payload - { amount: number, currency: string }
 */
export async function createPayment(payload) {
  return api.post("/api/v1/payments/create/", payload);
}

// ── Payment Methods ───────────────────────────────────────────────────

/**
 * List the user's saved payment methods.
 * GET /api/v1/payments/methods/
 */
export async function listPaymentMethods() {
  return api.get("/api/v1/payments/methods/");
}

/**
 * Add a new payment method.
 * POST /api/v1/payments/methods/
 * @param {Object} payload - Payment method details (e.g. { payment_method_id, type, ... })
 */
export async function addPaymentMethod(payload) {
  return api.post("/api/v1/payments/methods/", payload);
}

/**
 * Delete a saved payment method by UUID.
 * DELETE /api/v1/payments/methods/<id>/
 * @param {string} methodId - The payment method UUID
 */
export async function deletePaymentMethod(methodId) {
  return api.delete(`/api/v1/payments/methods/${methodId}/`);
}
