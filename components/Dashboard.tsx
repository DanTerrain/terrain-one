"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AppShell from "./AppShell";

type Customer = { id: string };

export default function Dashboard() {
  const [customerCount, setCustomerCount] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("terrain-one-customers");
      const customers: Customer[] = saved ? JSON.parse(saved) : [];
      setCustomerCount(customers.length);
    } catch {
      setCustomerCount(0);
    }
  }, []);

  const cards = [
    { title: "Customers", value: String(customerCount), note: "Total customer records" },
    { title: "Active Jobs", value: "0", note: "Jobs currently underway" },
    { title: "Quotes", value: "0", note: "Quotes awaiting approval" },
    { title: "Outstanding Invoices", value: "NZ$0", note: "Total amount outstanding" },
  ];

  return (
    <AppShell pageTitle="Dashboard">
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{card.title}</p>
            <p className="mt-3 text-4xl font-bold">{card.value}</p>
            <p className="mt-2 text-sm text-slate-500">{card.note}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <h3 className="text-lg font-bold">Recent Activity</h3>
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center">
            <p className="font-medium text-slate-600">No recent activity yet</p>
            <p className="mt-1 text-sm text-slate-500">New customer and job activity will appear here.</p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold">Quick Actions</h3>
          <div className="mt-5 space-y-3">
            <Link href="/customers?new=1" className="block w-full rounded-lg bg-emerald-800 px-4 py-3 font-semibold text-white hover:bg-emerald-900">
              + Add customer
            </Link>
            <button disabled className="w-full cursor-not-allowed rounded-lg border border-slate-300 px-4 py-3 text-left font-semibold text-slate-400">
              + Create job (coming next)
            </button>
            <button disabled className="w-full cursor-not-allowed rounded-lg border border-slate-300 px-4 py-3 text-left font-semibold text-slate-400">
              + Create quote (coming later)
            </button>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
