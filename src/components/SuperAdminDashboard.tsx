"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  activities,
  formatInt,
  formatMoney,
  MONTHS,
  monthEnrollments,
  monthRevenue,
  planMix,
  schools,
  type Plan,
  type SchoolStatus,
} from "@/lib/dashboard-data";

export type DashboardSection = "overview" | "schools" | "billing";

function MetricCard({ title, value, detail, tone }: { title: string; value: string; detail: string; tone: "teal" | "orange" | "blue" | "rose" }) {
  const toneMap: Record<typeof tone, string> = {
    teal: "from-teal-500/20 to-cyan-500/10 border-teal-500/30",
    orange: "from-orange-500/20 to-amber-500/10 border-orange-500/30",
    blue: "from-sky-500/20 to-blue-500/10 border-sky-500/30",
    rose: "from-rose-500/20 to-red-500/10 border-rose-500/30",
  };

  return (
    <div className={`rounded-2xl border bg-gradient-to-br p-5 shadow-sm ${toneMap[tone]}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{title}</p>
      <p className="mt-3 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{detail}</p>
    </div>
  );
}

function SectionShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/85 shadow-sm backdrop-blur">
      <div className="border-b border-slate-200/80 px-6 py-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      <div className="p-6">{children}</div>
    </section>
  );
}

function StatusBadge({ status }: { status: SchoolStatus }) {
  const map: Record<SchoolStatus, string> = {
    active: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    inactive: "bg-rose-50 text-rose-700 ring-rose-200",
    trial: "bg-amber-50 text-amber-700 ring-amber-200",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ${map[status]}`}>{status}</span>;
}

function DashboardNav({ section }: { section: DashboardSection }) {
  const items: Array<{ label: string; href: string; key: DashboardSection; icon: string }> = [
    { label: "Overview", href: "/dashboard/overview", key: "overview", icon: "O" },
    { label: "Schools", href: "/dashboard/schools", key: "schools", icon: "S" },
    { label: "Billing", href: "/dashboard/billing", key: "billing", icon: "B" },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          aria-current={section === item.key ? "page" : undefined}
          className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
            section === item.key ? "bg-slate-900 text-white shadow" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-slate-100 text-[10px] font-bold text-slate-700">{item.icon}</span>
            <span>{item.label}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

function QuickActions({ section }: { section: DashboardSection }) {
  return (
    <div className="mt-4 grid gap-3 rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-sm sm:grid-cols-3">
      <Link href="/dashboard/overview" className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
        Open Overview
      </Link>
      <Link href="/dashboard/schools" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
        Manage Schools
      </Link>
      <Link href="/dashboard/billing" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
        Check Billing
      </Link>
      <p className="text-xs text-slate-500 sm:col-span-3">
        You are in <span className="font-semibold capitalize text-slate-700">{section}</span>. Use shortcuts to move quickly between folders.
      </p>
    </div>
  );
}

function OverviewPanel() {
  const totalRevenue = monthRevenue.reduce((sum, item) => sum + item, 0);
  const totalStudents = schools.reduce((sum, item) => sum + item.students, 0);
  const activeSchools = schools.filter((school) => school.status === "active").length;
  const peakRevenue = Math.max(...monthRevenue);

  return (
    <>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Schools" value={formatInt(schools.length)} detail={`${activeSchools} active campuses`} tone="teal" />
        <MetricCard title="Active Students" value={formatInt(totalStudents)} detail="Live enrollment snapshot" tone="blue" />
        <MetricCard title="Annual Revenue" value={formatMoney(totalRevenue)} detail="Current fiscal year" tone="orange" />
        <MetricCard title="Open Alerts" value="5" detail="2 need immediate attention" tone="rose" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <SectionShell title="Revenue Trend" subtitle="Monthly collection trajectory">
          <div className="space-y-3">
            {monthRevenue.map((value, index) => {
              const width = Math.max(8, Math.round((value / peakRevenue) * 100));
              return (
                <div key={MONTHS[index]} className="grid grid-cols-[40px_1fr_auto] items-center gap-3">
                  <span className="text-xs font-medium text-slate-500">{MONTHS[index]}</span>
                  <div className="h-2.5 rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-sky-500 transition-all" style={{ width: `${width}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-700">{formatMoney(value)}</span>
                </div>
              );
            })}
          </div>
        </SectionShell>

        <SectionShell title="Plan Distribution" subtitle="Subscription mix across schools">
          <div className="space-y-4">
            {(Object.entries(planMix) as Array<[Plan, number]>).map(([plan, count]) => {
              const percent = Math.round((count / schools.length) * 100);
              return (
                <div key={plan} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{plan}</span>
                    <span className="text-slate-500">{count} schools</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-500" style={{ width: `${Math.max(8, percent)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </SectionShell>
      </div>
    </>
  );
}

function SchoolsPanel() {
  const [query, setQuery] = useState<string>("");
  const visibleSchools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return schools;
    return schools.filter((school) => school.name.toLowerCase().includes(q) || school.city.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="mt-6 space-y-6">
      <SectionShell title="School Directory" subtitle="Click actions to open school details or billing page">
        <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by school or city"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
          />
          <div className="flex gap-2">
            {query ? (
              <button type="button" onClick={() => setQuery("")} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                Clear Search
              </button>
            ) : null}
            <Link href="/dashboard/overview" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white">
              Back to Overview
            </Link>
          </div>
        </div>

        <p className="mb-3 text-xs text-slate-500">Showing {visibleSchools.length} schools.</p>

        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr>
                <th className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">School</th>
                <th className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">City</th>
                <th className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Students</th>
                <th className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Plan</th>
                <th className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Status</th>
                <th className="border-b border-slate-200 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleSchools.map((school) => (
                <tr key={school.id} className="hover:bg-slate-50/70">
                  <td className="border-b border-slate-100 px-3 py-3 font-medium text-slate-800">{school.name}</td>
                  <td className="border-b border-slate-100 px-3 py-3 text-slate-600">{school.city}</td>
                  <td className="border-b border-slate-100 px-3 py-3 text-slate-700">{formatInt(school.students)}</td>
                  <td className="border-b border-slate-100 px-3 py-3 text-slate-700">{school.plan}</td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <StatusBadge status={school.status} />
                  </td>
                  <td className="border-b border-slate-100 px-3 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/dashboard/schools/${school.id}`} className="inline-flex rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-teal-700">
                        View
                      </Link>
                      <Link href="/dashboard/billing" className="inline-flex rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50">
                        Billing
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {visibleSchools.length === 0 ? <p className="py-6 text-center text-sm text-slate-500">No schools match your search.</p> : null}
        </div>
      </SectionShell>
    </div>
  );
}

function BillingPanel() {
  const totalRevenue = monthRevenue.reduce((sum, item) => sum + item, 0);
  const collected = Math.round(totalRevenue * 0.9);
  const pending = totalRevenue - collected;
  const peakEnrollment = Math.max(...monthEnrollments);

  return (
    <div className="mt-6 space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard title="Collected" value={formatMoney(collected)} detail="Paid subscriptions" tone="teal" />
        <MetricCard title="Pending" value={formatMoney(pending)} detail="Follow-up required" tone="rose" />
        <MetricCard title="Collection Rate" value="90%" detail="Healthy payment trend" tone="blue" />
      </div>

      <SectionShell title="Collection Operations" subtitle="Use actions to navigate quickly">
        <div className="grid gap-3 sm:grid-cols-3">
          <Link href="/dashboard/schools" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Open School Billing List
          </Link>
          <Link href="/dashboard/overview" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
            View Revenue Overview
          </Link>
          <Link href="/dashboard/schools/1" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
            Open Priority Account
          </Link>
        </div>
      </SectionShell>

      <SectionShell title="Enrollment Momentum" subtitle="Monthly growth vs peak">
        <div className="space-y-3">
          {monthEnrollments.map((value, index) => (
            <div key={MONTHS[index]} className="grid grid-cols-[40px_1fr_auto] items-center gap-3">
              <span className="text-xs font-medium text-slate-500">{MONTHS[index]}</span>
              <div className="h-2.5 rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-500" style={{ width: `${Math.max(8, Math.round((value / peakEnrollment) * 100))}%` }} />
              </div>
              <span className="text-xs font-semibold text-slate-700">{formatInt(value)}</span>
            </div>
          ))}
        </div>
      </SectionShell>
    </div>
  );
}

function ActivityPanel() {
  return (
    <SectionShell title="Recent Activity" subtitle="Latest platform events">
      <ul className="space-y-3">
        {activities.map((activity) => (
          <li key={activity.id} className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="text-sm font-medium text-slate-800">{activity.title}</p>
            <div className="mt-1 flex items-center justify-between text-xs">
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium capitalize text-slate-600">{activity.kind}</span>
              <span className="text-slate-500">{activity.when}</span>
            </div>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}

export default function SuperAdminDashboard({ section = "overview" }: { section?: DashboardSection }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#ccfbf1_0%,_#f8fafc_45%,_#fff7ed_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/80 px-6 py-6 shadow-sm backdrop-blur">
          <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full bg-teal-300/35 blur-3xl" />
          <div className="absolute -left-10 -bottom-12 h-40 w-40 rounded-full bg-orange-300/30 blur-3xl" />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Control Center</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Superadmin Dashboard</h1>
              <p className="mt-2 text-sm text-slate-600">Click navigation tabs to move into different folders and workflows.</p>
            </div>
            <DashboardNav section={section} />
          </div>
        </header>

        <QuickActions section={section} />

        {section === "overview" ? (
          <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_1fr]">
            <div>
              <OverviewPanel />
            </div>
            <div className="pt-6 xl:pt-0">
              <ActivityPanel />
            </div>
          </div>
        ) : null}

        {section === "schools" ? <SchoolsPanel /> : null}

        {section === "billing" ? <BillingPanel /> : null}
      </div>
    </div>
  );
}
