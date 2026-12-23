"use client";

import { useState, type FormEvent } from "react";

type AdminTab =
  | "overview"
  | "products"
  | "orders"
  | "support"
  | "campaigns"
  | "reports";

interface DashboardPayload {
  ok: boolean;
  admin?: { email?: string; role?: string };
  overview: {
    totalProducts: number;
    totalOrders: number;
    retainedOrders: number;
    openSupportTickets: number;
    activeSubscribers: number;
  };
  analytics: {
    totalOrders: number;
    retainedOrders: number;
    refundedOrders: number;
    disputedOrders: number;
    byCurrency: Array<{
      currency: string;
      totalOrders: number;
      retainedOrders: number;
      refundedOrders: number;
      disputedOrders: number;
      grossSalesMinor: number;
      refundTotalsMinor: number;
      retainedSalesMinor: number;
      averageOrderValueMinor: number | null;
    }>;
    netPayoutsNote: string;
  };
  products: Array<{
    id: string;
    product_code: string;
    name: string;
    status: string;
    gumroad_permalink: string | null;
    price_minor: number;
    currency: string;
  }>;
  orders: Array<{
    id: string;
    gumroad_sale_id: string;
    buyer_email_masked: string;
    payment_status: string;
    amount_minor: number;
    currency: string;
    purchased_at: string | null;
  }>;
  supportTickets: Array<{
    id: string;
    email_masked: string;
    subject: string;
    status: string;
    created_at: string;
  }>;
  campaigns: Array<{
    id: string;
    name: string;
    channel: string;
    utm_campaign: string | null;
    status: string;
  }>;
  recentWebhooks: Array<{
    id: string;
    event_key: string;
    processing_status: string;
    received_at: string;
  }>;
}

function formatMinor(minor: number, currency: string): string {
  const major = (minor / 100).toFixed(2);
  return `${currency} ${major}`;
}

export default function AdminDashboardPage() {
  const [token, setToken] = useState("");
  const [tab, setTab] = useState<AdminTab>("overview");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState<DashboardPayload | null>(null);

  async function handleSignIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token.trim()) {
      setError("Enter a valid Supabase Admin Bearer JWT to load dashboard records.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token.trim()}` },
      });
      const json = (await res.json()) as DashboardPayload & { error?: string };
      if (!res.ok || !json.ok) {
        setData(null);
        setError(json.error ?? `Access denied (HTTP ${res.status})`);
        return;
      }
      setData(json);
    } catch {
      setError("Network error while contacting /api/admin/dashboard.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 border-b border-[#BFDBFE]/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            Restricted Operations Console
          </p>
          <h1 className="mt-1 font-[family-name:var(--font-dm-sans)] text-3xl font-bold text-[#172554]">
            StudyFlow Lab Admin Dashboard
          </h1>
        </div>
        {data?.admin?.email && (
          <span className="rounded-full bg-[#16A34A]/15 px-3 py-1 text-xs font-semibold text-[#16A34A]">
            Verified {data.admin.role}: {data.admin.email}
          </span>
        )}
      </div>

      {!data ? (
        <div className="mt-8 max-w-xl rounded-2xl border border-[#BFDBFE] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-bold text-[#172554]">
            Server-Side Administrator Verification Required
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            All admin data is enforced server-side via Supabase Auth +{" "}
            <code className="rounded bg-[#FAFAF7] px-1 py-0.5 text-xs">
              public.admin_users
            </code>
            . No business records or customer data are exposed without a
            verified administrator session.
          </p>
          <form onSubmit={handleSignIn} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-token"
                className="block text-xs font-semibold text-[#172554]"
              >
                Supabase Admin Access Token (Bearer JWT)
              </label>
              <input
                id="admin-token"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste verified Supabase session JWT"
                className="mt-1.5 w-full rounded-xl border border-[#BFDBFE] bg-[#FAFAF7] px-4 py-2.5 text-sm text-[#172554] focus:border-[#172554] focus:bg-white focus:outline-none"
              />
            </div>
            {error && (
              <p role="alert" className="text-xs font-semibold text-red-700">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e3a8a] disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify & Load Real Records"}
            </button>
          </form>
        </div>
      ) : (
        <div className="mt-6">
          <div role="tablist" aria-label="Admin sections" className="flex flex-wrap gap-2">
            {(
              [
                ["overview", "Overview"],
                ["products", "Products"],
                ["orders", "Orders"],
                ["support", "Customer Support"],
                ["campaigns", "Campaigns"],
                ["reports", "Reports & Analytics"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  tab === id
                    ? "bg-[#172554] text-white"
                    : "border border-[#BFDBFE] bg-white text-[#475569] hover:text-[#172554]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "overview" && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ["Products", data.overview.totalProducts],
                ["Total Orders", data.overview.totalOrders],
                ["Retained Sales", data.overview.retainedOrders],
                ["Open Support", data.overview.openSupportTickets],
                ["Active Subscribers", data.overview.activeSubscribers],
              ].map(([label, value]) => (
                <div key={String(label)} className="rounded-2xl border border-[#BFDBFE] bg-white p-5">
                  <p className="text-xs font-medium text-[#475569]">{label}</p>
                  <p className="mt-2 text-2xl font-bold text-[#172554]">{value}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "products" && (
            <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-white p-6">
              {data.products.length === 0 ? (
                <p className="text-sm text-[#475569]">No products found in Supabase yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#BFDBFE] text-[#475569]">
                        <th className="py-2 pr-4">Code</th>
                        <th className="py-2 pr-4">Name</th>
                        <th className="py-2 pr-4">Status</th>
                        <th className="py-2 pr-4">Price</th>
                        <th className="py-2">Gumroad Permalink</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#BFDBFE]/50">
                      {data.products.map((p) => (
                        <tr key={p.id}>
                          <td className="py-2.5 pr-4 font-semibold">{p.product_code}</td>
                          <td className="py-2.5 pr-4">{p.name}</td>
                          <td className="py-2.5 pr-4">{p.status}</td>
                          <td className="py-2.5 pr-4">{formatMinor(p.price_minor, p.currency)}</td>
                          <td className="py-2.5">{p.gumroad_permalink ?? "Not configured"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "orders" && (
            <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-white p-6">
              {data.orders.length === 0 ? (
                <p className="text-sm text-[#475569]">No verified Gumroad orders recorded yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#BFDBFE] text-[#475569]">
                        <th className="py-2 pr-4">Gumroad Sale ID</th>
                        <th className="py-2 pr-4">Buyer (Masked)</th>
                        <th className="py-2 pr-4">Status</th>
                        <th className="py-2 pr-4">Amount</th>
                        <th className="py-2">Purchased At</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#BFDBFE]/50">
                      {data.orders.map((o) => (
                        <tr key={o.id}>
                          <td className="py-2.5 pr-4 font-mono">{o.gumroad_sale_id}</td>
                          <td className="py-2.5 pr-4">{o.buyer_email_masked}</td>
                          <td className="py-2.5 pr-4 font-semibold">{o.payment_status}</td>
                          <td className="py-2.5 pr-4">{formatMinor(o.amount_minor, o.currency)}</td>
                          <td className="py-2.5">{o.purchased_at ?? "Unavailable"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === "support" && (
            <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-white p-6">
              {data.supportTickets.length === 0 ? (
                <p className="text-sm text-[#475569]">No support tickets logged yet.</p>
              ) : (
                <ul className="divide-y divide-[#BFDBFE]/60 text-xs">
                  {data.supportTickets.map((t) => (
                    <li key={t.id} className="flex items-center justify-between py-3">
                      <div>
                        <p className="font-semibold text-[#172554]">{t.subject}</p>
                        <p className="text-[#475569]">{t.email_masked}</p>
                      </div>
                      <span className="rounded-full bg-[#BFDBFE]/50 px-2.5 py-0.5 font-semibold text-[#172554]">
                        {t.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === "campaigns" && (
            <div className="mt-6 rounded-2xl border border-[#BFDBFE] bg-white p-6">
              {data.campaigns.length === 0 ? (
                <p className="text-sm text-[#475569]">
                  No campaign records created yet. See{" "}
                  <code>04-MARKETING/social-posts/CONTENT-CALENDAR.md</code> for
                  drafted launch campaigns.
                </p>
              ) : (
                <ul className="divide-y divide-[#BFDBFE]/60 text-xs">
                  {data.campaigns.map((c) => (
                    <li key={c.id} className="flex items-center justify-between py-3">
                      <span className="font-semibold text-[#172554]">
                        {c.name} ({c.channel})
                      </span>
                      <span className="text-[#475569]">{c.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === "reports" && (
            <div className="mt-6 space-y-4 rounded-2xl border border-[#BFDBFE] bg-white p-6">
              <h2 className="text-base font-bold text-[#172554]">
                Revenue &amp; Refund Summary (Task 09)
              </h2>
              <p className="text-xs text-[#475569]">{data.analytics.netPayoutsNote}</p>
              {data.analytics.byCurrency.length === 0 ? (
                <p className="text-sm text-[#475569]">
                  No verified sales data available yet. Missing metrics are shown
                  as unavailable rather than fabricated.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {data.analytics.byCurrency.map((row) => (
                    <div key={row.currency} className="rounded-xl bg-[#FAFAF7] p-4 text-xs ring-1 ring-[#BFDBFE]/70">
                      <p className="font-bold text-[#172554]">{row.currency} Summary</p>
                      <p className="mt-2">Gross Sales: {formatMinor(row.grossSalesMinor, row.currency)}</p>
                      <p>Refund Totals: {formatMinor(row.refundTotalsMinor, row.currency)}</p>
                      <p>Retained Sales (Excl. Refunds/Disputes): {formatMinor(row.retainedSalesMinor, row.currency)}</p>
                      <p>
                        Average Order Value:{" "}
                        {row.averageOrderValueMinor !== null
                          ? formatMinor(row.averageOrderValueMinor, row.currency)
                          : "Unavailable"}
                      </p>
                      <p className="mt-1 text-[#475569]">Net Payouts: Unavailable (pending payout sync)</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
