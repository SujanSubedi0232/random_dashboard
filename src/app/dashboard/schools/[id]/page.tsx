import Link from "next/link";
import { notFound } from "next/navigation";
import { formatInt, formatMoney, schools } from "@/lib/dashboard-data";

export default async function SchoolDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const schoolId = Number(id);
  const school = schools.find((item) => item.id === schoolId);

  if (!school) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,_#ccfbf1_0%,_#f8fafc_45%,_#fff7ed_100%)]">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">School Profile</p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900">{school.name}</h1>
              <p className="mt-1 text-sm text-slate-600">{school.city}</p>
            </div>
            <div className="flex gap-2">
              <Link href="/dashboard/schools" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                Back to Schools
              </Link>
              <Link href="/dashboard/billing" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                Open Billing
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Students</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{formatInt(school.students)}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Teachers</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{formatInt(school.teachers)}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Subscription Plan</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{school.plan}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Revenue</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{formatMoney(school.revenue)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
