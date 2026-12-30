"use client";

import { useEffect, useState, useCallback } from "react";
import {
  CreditCard,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Calendar,
  X,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import {
  listPlans,
  getMySubscriptions,
  subscribeToPlan,
  cancelSubscription,
} from "@/lib/subscriptions";

export default function DashboardSubscriptionPage() {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [plansData, subsData] = await Promise.all([listPlans(), getMySubscriptions()]);
      setPlans(Array.isArray(plansData) ? plansData : plansData?.results || []);
      setSubscriptions(Array.isArray(subsData) ? subsData : subsData?.results || []);
    } catch (err) {
      setError(err.data?.detail || err.message || "Failed to load subscription data");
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

  // ── Subscribe to a plan ──────────────────────────────────────────────
  async function handleSubscribe(planId) {
    setActionLoading(`subscribe-${planId}`);
    setError(null);
    setSuccessMsg(null);
    try {
      await subscribeToPlan(planId);
      flash("Subscription activated successfully!");
      await loadData();
    } catch (err) {
      setError(
        err.data?.detail ||
          err.data?.plan?.[0] ||
          err.data?.non_field_errors?.[0] ||
          err.message ||
          "Failed to subscribe to plan",
      );
    } finally {
      setActionLoading(null);
    }
  }

  // ── Cancel a subscription ────────────────────────────────────────────
  async function handleCancel(subId) {
    setActionLoading(`cancel-${subId}`);
    setError(null);
    setSuccessMsg(null);
    try {
      await cancelSubscription(subId);
      flash("Subscription cancelled.");
      await loadData();
    } catch (err) {
      setError(
        err.data?.detail ||
          err.data?.non_field_errors?.[0] ||
          err.message ||
          "Failed to cancel subscription",
      );
    } finally {
      setActionLoading(null);
    }
  }

  // ── Helpers ──────────────────────────────────────────────────────────
  function isPlanActive(sub) {
    const status = (sub.status || "").toLowerCase();
    return status === "active" || status === "trialing";
  }

  function getActiveSubForPlan(planId) {
    return subscriptions.find(
      (sub) => (sub.plan === planId || sub.plan_id === planId) && isPlanActive(sub),
    );
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function formatPrice(plan) {
    const price = plan.price || plan.amount || 0;
    const currency = (plan.currency || "usd").toUpperCase();
    const interval = plan.interval || plan.billing_interval || "month";
    const symbol =
      currency === "USD" ? "$" : currency === "EUR" ? "€" : currency === "GBP" ? "£" : "";
    return `${symbol}${Number(price).toFixed(2)}/${interval === "year" ? "yr" : "mo"}`;
  }

  function getPlanName(sub) {
    if (sub.plan_name) return sub.plan_name;
    const matchedPlan = plans.find((p) => p.id === sub.plan || p.id === sub.plan_id);
    return matchedPlan?.name || "Unknown Plan";
  }

  // ── Render ────────────────────────────────────────────────────────────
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
        <h1 className="text-2xl font-bold text-[#1a1a1a]">Subscription</h1>
        <p className="mt-1 text-[15px] text-[#666]">Manage your subscription plan and billing.</p>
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

      {/* Current Subscriptions */}
      <div className="rounded-xl border border-[#e5e5e5] bg-white p-6">
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
          <CreditCard className="size-5 text-[#D24726]" />
          Current Subscriptions
        </h2>

        {subscriptions.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <CreditCard className="mx-auto size-8 text-[#ccc]" />
            <p className="mt-3 text-[15px] font-medium text-[#1a1a1a]">No active subscriptions</p>
            <p className="mt-1 text-[14px] text-[#888]">Choose a plan below to get started.</p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {subscriptions.map((sub) => {
              const active = isPlanActive(sub);
              return (
                <div
                  key={sub.id}
                  className="flex flex-col gap-4 rounded-lg border border-[#f0f0f0] bg-[#f8f8f8] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#1a1a1a]">
                        {getPlanName(sub)}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                          active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {active ? (
                          <CheckCircle2 className="size-3" />
                        ) : (
                          <XCircle className="size-3" />
                        )}
                        {sub.status || "unknown"}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#888]">
                      {sub.start_date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="size-3" />
                          Started: {formatDate(sub.start_date)}
                        </span>
                      )}
                      {sub.current_period_end && (
                        <span className="flex items-center gap-1">
                          <Calendar className="size-3" />
                          Renews: {formatDate(sub.current_period_end)}
                        </span>
                      )}
                      {sub.cancel_at_period_end && (
                        <span className="text-red-500">Cancels at period end</span>
                      )}
                    </div>
                  </div>
                  {active && !sub.cancel_at_period_end && (
                    <button
                      onClick={() => handleCancel(sub.id)}
                      disabled={actionLoading === `cancel-${sub.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#e5e5e5] bg-white px-4 py-2 text-[13px] font-semibold text-[#666] transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-60"
                    >
                      {actionLoading === `cancel-${sub.id}` ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <X className="size-3.5" />
                      )}
                      {actionLoading === `cancel-${sub.id}` ? "Cancelling…" : "Cancel"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Available Plans */}
      <div>
        <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#1a1a1a]">
          <Sparkles className="size-5 text-[#D24726]" />
          Available Plans
        </h2>

        {plans.length === 0 ? (
          <div className="mt-4 rounded-lg border border-dashed border-[#e5e5e5] bg-[#f8f8f8] px-6 py-10 text-center">
            <p className="text-[14px] text-[#888]">
              No subscription plans are available at this time.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => {
              const activeSub = getActiveSubForPlan(plan.id);
              const isSubscribed = !!activeSub;
              const isCurrentPlan =
                isSubscribed &&
                (user?.plan?.toLowerCase() === (plan.name || "").toLowerCase() ||
                  user?.subscription_plan === plan.id);

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col rounded-xl border bg-white p-6 transition-shadow hover:shadow-sm ${
                    isCurrentPlan ? "border-[#D24726] ring-1 ring-[#D24726]/20" : "border-[#e5e5e5]"
                  }`}
                >
                  {/* Plan header */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-[17px] font-bold text-[#1a1a1a]">{plan.name}</h3>
                      {isCurrentPlan && (
                        <span className="rounded-full bg-[#FDF0EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#D24726]">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[28px] font-bold text-[#1a1a1a]">{formatPrice(plan)}</p>
                    {plan.description && (
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#666]">
                        {plan.description}
                      </p>
                    )}
                  </div>

                  {/* Plan features */}
                  {plan.features && (
                    <ul className="mt-4 space-y-2">
                      {Array.isArray(plan.features)
                        ? plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2 text-[13px] text-[#444]">
                              <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#D24726]" />
                              {typeof feature === "string"
                                ? feature
                                : feature.label || feature.name || JSON.stringify(feature)}
                            </li>
                          ))
                        : Object.entries(plan.features).map(([key, value], i) => (
                            <li key={i} className="flex items-start gap-2 text-[13px] text-[#444]">
                              <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-[#D24726]" />
                              <span>
                                <span className="font-medium">{key}:</span> {value}
                              </span>
                            </li>
                          ))}
                    </ul>
                  )}

                  {/* Metadata */}
                  {plan.conversions_per_month != null && (
                    <div className="mt-4 space-y-1.5 text-[13px] text-[#888]">
                      {plan.conversions_per_month != null && (
                        <p>
                          {plan.conversions_per_month === 0 || plan.conversions_per_month === -1
                            ? "Unlimited conversions"
                            : `${plan.conversions_per_month} conversions / month`}
                        </p>
                      )}
                      {plan.max_file_size && <p>Max file size: {plan.max_file_size}</p>}
                    </div>
                  )}

                  {/* Action button */}
                  <div className="mt-auto pt-5">
                    {isSubscribed ? (
                      <button
                        disabled
                        className="w-full cursor-default rounded-full border border-[#e5e5e5] bg-[#f8f8f8] px-5 py-2.5 text-[14px] font-semibold text-[#888]"
                      >
                        {isCurrentPlan ? "Current Plan" : "Subscribed"}
                        {isCurrentPlan && <CheckCircle2 className="ml-1 inline size-3.5" />}
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSubscribe(plan.id)}
                        disabled={actionLoading === `subscribe-${plan.id}`}
                        className="w-full rounded-full bg-[#D24726] px-5 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#b83d1f] disabled:opacity-70"
                      >
                        {actionLoading === `subscribe-${plan.id}` ? (
                          <Loader2 className="mx-auto size-4 animate-spin" />
                        ) : (
                          `Subscribe to ${plan.name}`
                        )}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
