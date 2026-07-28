"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  { name: "Dashboard", href: "/", icon: "⌂" },
  { name: "Customers", href: "/customers", icon: "👥" },
  { name: "Jobs", href: "/jobs", icon: "📋" },
  { name: "Quotes", href: "/quotes", icon: "📄" },
  { name: "Products", href: "/products", icon: "▦" },
  { name: "Schedule", href: "/schedule", icon: "📅" },
  { name: "Inventory", href: "/inventory", icon: "📦" },
  { name: "Invoices", href: "/invoices", icon: "$" },
  { name: "Reports", href: "/reports", icon: "📊" },
  { name: "Settings", href: "/settings", icon: "⚙" },
];

export default function AppShell({
  children,
  pageTitle,
}: {
  children: ReactNode;
  pageTitle: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col bg-emerald-950 text-white">
        <div className="border-b border-emerald-800 px-6 py-6">
          <h1 className="text-2xl font-bold">Terrain One</h1>
          <p className="mt-1 text-sm text-emerald-200">Flooring Management</p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {navigation.map((item) => {
            const active = pathname === item.href;
            const ready = item.href === "/" || item.href === "/customers";

            return ready ? (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-emerald-700 text-white"
                    : "text-emerald-50 hover:bg-emerald-800"
                }`}
              >
                <span className="w-5 text-center">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            ) : (
              <div
                key={item.name}
                title="Coming in a later update"
                className="flex cursor-not-allowed items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-emerald-400"
              >
                <span className="w-5 text-center">{item.icon}</span>
                <span>{item.name}</span>
                <span className="ml-auto text-[10px] uppercase">Soon</span>
              </div>
            );
          })}
        </nav>

        <div className="border-t border-emerald-800 px-5 py-4">
          <p className="text-sm font-semibold">Daniel</p>
          <p className="text-xs text-emerald-300">Administrator</p>
        </div>
      </aside>

      <div className="ml-64 min-h-screen">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div>
            <p className="text-sm text-slate-500">Terrain Timber Flooring</p>
            <h2 className="text-2xl font-bold">{pageTitle}</h2>
          </div>
          <div className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-900">
            Alpha 1
          </div>
        </header>
        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}
