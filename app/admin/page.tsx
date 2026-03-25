import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminIndexPage() {
  const supabase = await createClient();

  const [users, subs, draws, proofs] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase
      .from("user_subscriptions")
      .select("id", { count: "exact", head: true })
      .eq("status", "active"),
    supabase.from("draws").select("id", { count: "exact", head: true }),
    supabase.from("winner_proofs").select("id", { count: "exact", head: true }),
  ]);

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold">Admin Home</h1>
        <p className="mt-2 text-neutral-300">
          Central hub for draws, winners, charities, and reports.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-neutral-400">Total Users</p>
            <p className="mt-2 text-2xl font-semibold">{users.count ?? 0}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-neutral-400">Active Subs</p>
            <p className="mt-2 text-2xl font-semibold">{subs.count ?? 0}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-neutral-400">Total Draws</p>
            <p className="mt-2 text-2xl font-semibold">{draws.count ?? 0}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-neutral-400">Proofs</p>
            <p className="mt-2 text-2xl font-semibold">{proofs.count ?? 0}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/admin/draws"
            className="rounded-xl bg-emerald-400 px-4 py-3 font-semibold text-black"
          >
            Manage Draws
          </Link>
          <Link
            href="/admin/winners"
            className="rounded-xl border border-white/20 px-4 py-3 font-semibold"
          >
            Verify Winners
          </Link>
          <Link
            href="/admin/reports"
            className="rounded-xl border border-white/20 px-4 py-3 font-semibold"
          >
            Reports
          </Link>
          <Link
            href="/admin/charities"
            className="rounded-xl border border-white/20 px-4 py-3 font-semibold"
          >
            Manage Charities
          </Link>
        </div>
      </div>
    </main>
  );
}
