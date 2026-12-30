"use client";

import { useEffect, useState, useCallback } from "react";
import {
  CreditCard,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Plus,
  Trash2,
  Eye,
  X,
  DollarSign,
  Wallet,
} from "lucide-react";
import {
  listPayments,
  getPayment,
  createPayment,
  listPaymentMethods,
  addPaymentMethod,
  deletePaymentMethod,
} from "@/lib/payments";

export default function DashboardPaymentsPage() {
  // Data state
  const [payments, setPayments] = useState([]);
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Payment detail modal
  const [detailPayment, setDetailPayment] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState(null);

  // Create payment modal
  const [showCreate, setShowCreate] = useState(false);
  const [createForm, setCreateForm] = useState({ amount: "", currency: "usd" });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState(null);

  // Add payment method modal
  const [showAddMethod, setShowAddMethod] = useState(false);
  const [methodForm, setMethodForm] = useState({
    payment_method_id: "",
    type: "card",
    card_number: "",
    exp_month: "",
    exp_year: "",
    cvc: "",
  });
  const [methodLoading, setMethodLoading] = useState(false);
  const [methodError, setMethodError] = useState(null);

  // Delete method state
  const [deleteLoading, setDeleteLoading] = useState(null);

  // ── Load data ────────────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [paymentsData, methodsData] = await Promise.all([listPayments(), listPaymentMethods()]);
      setPayments(Array.isArray(paymentsData) ? paymentsData : paymentsData?.results || []);
      setMethods(Array.isArray(methodsData) ? methodsData : methodsData?.results || []);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load payment data");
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
  function formatAmount(payment) {
    const amount = payment.amount || 0;
    const currency = (payment.currency || "usd").toLowerCase();
    const symbol =
      currency === "usd" ? "$" : currency === "eur" ? "€" : currency === "gbp" ? "£" : "";
    return `${symbol}${Number(amount).toFixed(2)}`;
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function getMethodLabel(method) {
    if (method.brand) {
      const last4 = method.last4 || method.last_four || "";
      return `${method.brand} •••• ${last4}`;
    }
    if (method.card_number) {
      const last4 = method.card_number.slice(-4);
      return `Card •••• ${last4}`;
    }
    if (method.type) {
      return method.type.charAt(0).toUpperCase() + method.type.slice(1);
    }
    return "Payment Method";
  }

  function getStatusColor(status) {
    const s = (status || "").toLowerCase();
    if (s === "succeeded" || s === "completed" || s === "paid")
      return "bg-green-100 text-green-700";
    if (s === "pending" || s === "processing") return "bg-yellow-100 text-yellow-700";
    if (s === "failed" || s === "canceled" || s === "cancelled") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-600";
  }

  // ── Payment detail ──────────────────────────────────────────────────
  async function handleViewPayment(paymentId) {
    setDetailError(null);
    setDetailLoading(true);
    setDetailPayment(null);
    try {
      const data = await getPayment(paymentId);
      setDetailPayment(data);
    } catch (err) {
      setDetailError(err.data?.detail || err.message || "Failed to load payment details");
    } finally {
      setDetailLoading(false);
    }
  }

  // ── Create payment ──────────────────────────────────────────────────
  async function handleCreatePayment(e) {
    e.preventDefault();
    setCreateError(null);
    if (!createForm.amount || Number(createForm.amount) <= 0) {
      setCreateError("Please enter a valid amount");
      return;
    }
    setCreateLoading(true);
    try {
      await createPayment({
        amount: Number(createForm.amount),
        currency: createForm.currency || "usd",
      });
      setShowCreate(false);
      setCreateForm({ amount: "", currency: "usd" });
      flash("Payment created successfully!");
      await loadData();
    } catch (err) {
      setCreateError(
        err.data?.detail ||
          err.data?.amount?.[0] ||
          err.data?.currency?.[0] ||
          err.data?.non_field_errors?.[0] ||
          err.message ||
          "Failed to create payment",
      );
    } finally {
      setCreateLoading(false);
    }
  }

  // ── Add payment method ──────────────────────────────────────────────
  async function handleAddMethod(e) {
    e.preventDefault();
    setMethodError(null);
    setMethodLoading(true);
    try {
      const payload = { type: methodForm.type || "card" };
      if (methodForm.payment_method_id) {
        payload.payment_method_id = methodForm.payment_method_id;
      }
      if (methodForm.card_number) payload.card_number = methodForm.card_number;
      if (methodForm.exp_month) payload.exp_month = methodForm.exp_month;
      if (methodForm.exp_year) payload.exp_year = methodForm.exp_year;
      if (methodForm.cvc) payload.cvc = methodForm.cvc;
      await addPaymentMethod(payload);
      setShowAddMethod(false);
      setMethodForm({
        payment_method_id: "",
        type: "card",
        card_number: "",
        exp_month: "",
        exp_year: "",
        cvc: "",
      });
      flash("Payment method added successfully!");
      await loadData();
    } catch (err) {
      setMethodError(
        err.data?.detail ||
          err.data?.non_field_errors?.[0] ||
          err.data?.payment_method_id?.[0] ||
          err.data?.card_number?.[0] ||
          err.message ||
          "Failed to add payment method",
      );
    } finally {
      setMethodLoading(false);
    }
  }

  // ── Delete payment method ────────────────────────────────────────────
  async function handleDeleteMethod(methodId) {
    setDeleteLoading(methodId);
    setError(null);
    try {
      await deletePaymentMethod(methodId);
      flash("Payment method removed.");
      await loadData();
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to delete payment method");
    } finally {
      setDeleteLoading(null);
    }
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
      <div>
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Payments</h1>
        <p className="mt-1 text-[15px] text-[#666]">Manage your payment history and methods.</p>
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

      {/* Payment History */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
            <Wallet className="size-5 text-[#D24726]" />
            Payment History
          </h2>
          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D24726] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#b83d1f]"
          >
            <Plus className="size-3.5" />
            New Payment
          </button>
        </div>

        {payments.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <Wallet className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-3 text-[15px] font-medium text-[#1a1a1a]">No payments yet</p>
            <p className="mt-1 text-[14px] text-[#888]">Your payment history will appear here.</p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e5e5e5] text-left text-[13px] font-semibold text-[#666]">
                  <th className="pb-2 pr-4">Amount</th>
                  <th className="pb-2 pr-4">Status</th>
                  <th className="pb-2 pr-4">Date</th>
                  <th className="pb-2 pr-4">Description</th>
                  <th className="pb-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id} className="border-b border-[#f0f0f0] text-[14px]">
                    <td className="py-3 pr-4 font-semibold text-[#1a1a1a]">
                      {formatAmount(payment)}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${getStatusColor(
                          payment.status,
                        )}`}
                      >
                        {payment.status || "—"}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-[#888]">
                      {formatDate(payment.created_date || payment.created_at || payment.date)}
                    </td>
                    <td className="py-3 pr-4 text-[#888]">
                      {payment.description || payment.id?.slice(0, 8) || "—"}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleViewPayment(payment.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#e5e5e5] px-3 py-1.5 text-[12px] font-semibold text-[#666] transition-colors hover:border-[#D24726] hover:text-[#D24726]"
                      >
                        <Eye className="size-3" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Payment Methods */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
            <CreditCard className="size-5 text-[#D24726]" />
            Payment Methods
          </h2>
          <button
            onClick={() => setShowAddMethod(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D24726] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#b83d1f]"
          >
            <Plus className="size-3.5" />
            Add Method
          </button>
        </div>

        {methods.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <CreditCard className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-3 text-[15px] font-medium text-[#1a1a1a]">No payment methods</p>
            <p className="mt-1 text-[14px] text-[#888]">Add a payment method to get started.</p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {methods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] p-4"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="size-5 text-[#888]" />
                  <div>
                    <p className="text-[15px] font-semibold text-[#1a1a1a]">
                      {getMethodLabel(method)}
                    </p>
                    {method.exp_month && method.exp_year && (
                      <p className="text-[13px] text-[#888]">
                        Exp: {method.exp_month}/{method.exp_year}
                      </p>
                    )}
                    {method.is_default && (
                      <span className="ml-2 inline-flex rounded-full bg-[#FDF0EC] px-2 py-0.5 text-[11px] font-semibold text-[#D24726]">
                        Default
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteMethod(method.id)}
                  disabled={deleteLoading === method.id}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#666] transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                >
                  {deleteLoading === method.id ? (
                    <Loader2 className="size-3 animate-spin" />
                  ) : (
                    <Trash2 className="size-3" />
                  )}
                  {deleteLoading === method.id ? "Removing…" : "Remove"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Create Payment Modal ─────────────────────────────────────────── */}
      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#1a1a1a]">Create Payment</h3>
              <button
                onClick={() => setShowCreate(false)}
                className="text-[#888] hover:text-[#1a1a1a]"
              >
                <X className="size-5" />
              </button>
            </div>

            {createError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                <AlertCircle className="size-4 shrink-0" />
                {createError}
              </div>
            )}

            <form onSubmit={handleCreatePayment} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Amount</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#888]" />
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={createForm.amount}
                    onChange={(e) => setCreateForm((p) => ({ ...p, amount: e.target.value }))}
                    required
                    placeholder="0.00"
                    className="w-full rounded-lg border border-[#e5e5e5] bg-white py-2.5 pl-10 pr-4 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                  Currency
                </label>
                <select
                  value={createForm.currency}
                  onChange={(e) => setCreateForm((p) => ({ ...p, currency: e.target.value }))}
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                >
                  <option value="usd">USD ($)</option>
                  <option value="eur">EUR (€)</option>
                  <option value="gbp">GBP (£)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="rounded-full border border-[#e5e5e5] px-4 py-2 text-[14px] font-medium text-[#666] transition-colors hover:bg-[#f5f5f5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={createLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
                >
                  {createLoading && <Loader2 className="size-4 animate-spin" />}
                  {createLoading ? "Creating…" : "Create Payment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Add Payment Method Modal ─────────────────────────────────────── */}
      {showAddMethod && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowAddMethod(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#1a1a1a]">Add Payment Method</h3>
              <button
                onClick={() => setShowAddMethod(false)}
                className="text-[#888] hover:text-[#1a1a1a]"
              >
                <X className="size-5" />
              </button>
            </div>

            {methodError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                <AlertCircle className="size-4 shrink-0" />
                {methodError}
              </div>
            )}

            <form onSubmit={handleAddMethod} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Type</label>
                <select
                  value={methodForm.type}
                  onChange={(e) => setMethodForm((p) => ({ ...p, type: e.target.value }))}
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                >
                  <option value="card">Card</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                  Card Number
                </label>
                <input
                  type="text"
                  value={methodForm.card_number}
                  onChange={(e) => setMethodForm((p) => ({ ...p, card_number: e.target.value }))}
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                    Month
                  </label>
                  <input
                    type="text"
                    value={methodForm.exp_month}
                    onChange={(e) => setMethodForm((p) => ({ ...p, exp_month: e.target.value }))}
                    placeholder="MM"
                    maxLength={2}
                    className="w-full rounded-lg border border-[#e5e5e5] bg-white px-3 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">Year</label>
                  <input
                    type="text"
                    value={methodForm.exp_year}
                    onChange={(e) => setMethodForm((p) => ({ ...p, exp_year: e.target.value }))}
                    placeholder="YY"
                    maxLength={2}
                    className="w-full rounded-lg border border-[#e5e5e5] bg-white px-3 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">CVC</label>
                  <input
                    type="text"
                    value={methodForm.cvc}
                    onChange={(e) => setMethodForm((p) => ({ ...p, cvc: e.target.value }))}
                    placeholder="123"
                    maxLength={4}
                    className="w-full rounded-lg border border-[#e5e5e5] bg-white px-3 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-[14px] font-semibold text-[#333]">
                  Stripe Payment Method ID (optional)
                </label>
                <input
                  type="text"
                  value={methodForm.payment_method_id}
                  onChange={(e) =>
                    setMethodForm((p) => ({ ...p, payment_method_id: e.target.value }))
                  }
                  placeholder="pm_xxxxxxxxxxxx"
                  className="w-full rounded-lg border border-[#e5e5e5] bg-white px-4 py-2.5 text-[15px] text-[#1a1a1a] outline-none transition-colors focus:border-[#D24726] focus:ring-2 focus:ring-[#D24726]/10"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMethod(false)}
                  className="rounded-full border border-[#e5e5e5] px-4 py-2 text-[14px] font-medium text-[#666] transition-colors hover:bg-[#f5f5f5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={methodLoading}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D24726] px-5 py-2 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
                >
                  {methodLoading && <Loader2 className="size-4 animate-spin" />}
                  {methodLoading ? "Adding…" : "Add Method"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Payment Detail Modal ──────────────────────────────────────────── */}
      {(detailPayment || detailLoading) && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => {
            setDetailPayment(null);
            setDetailError(null);
          }}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-[#1a1a1a]">Payment Details</h3>
              <button
                onClick={() => {
                  setDetailPayment(null);
                  setDetailError(null);
                }}
                className="text-[#888] hover:text-[#1a1a1a]"
              >
                <X className="size-5" />
              </button>
            </div>

            {detailError && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
                <AlertCircle className="size-4 shrink-0" />
                {detailError}
              </div>
            )}

            {detailLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="size-6 animate-spin text-[#D24726]" />
              </div>
            ) : detailPayment ? (
              <div className="space-y-3">
                <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                  <span className="text-[14px] text-[#888]">Amount</span>
                  <span className="text-[15px] font-bold text-[#1a1a1a]">
                    {formatAmount(detailPayment)}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                  <span className="text-[14px] text-[#888]">Currency</span>
                  <span className="text-[15px] font-semibold text-[#1a1a1a]">
                    {(detailPayment.currency || "usd").toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                  <span className="text-[14px] text-[#888]">Status</span>
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${getStatusColor(
                      detailPayment.status,
                    )}`}
                  >
                    {detailPayment.status || "—"}
                  </span>
                </div>
                <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                  <span className="text-[14px] text-[#888]">Date</span>
                  <span className="text-[15px] text-[#1a1a1a]">
                    {formatDate(
                      detailPayment.created_date || detailPayment.created_at || detailPayment.date,
                    )}
                  </span>
                </div>
                {detailPayment.description && (
                  <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                    <span className="text-[14px] text-[#888]">Description</span>
                    <span className="text-[15px] text-[#1a1a1a]">{detailPayment.description}</span>
                  </div>
                )}
                {detailPayment.payment_method && (
                  <div className="flex justify-between border-b border-[#f0f0f0] pb-2">
                    <span className="text-[14px] text-[#888]">Method</span>
                    <span className="text-[15px] text-[#1a1a1a]">
                      {typeof detailPayment.payment_method === "string"
                        ? detailPayment.payment_method
                        : getMethodLabel(detailPayment.payment_method)}
                    </span>
                  </div>
                )}
                {detailPayment.id && (
                  <div className="flex justify-between">
                    <span className="text-[14px] text-[#888]">Payment ID</span>
                    <span className="text-[13px] text-[#888]">{detailPayment.id}</span>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
