"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import AppShell from "./AppShell";

type Customer = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  address: string;
  notes: string;
  createdAt: string;
};

const emptyForm = { name: "", company: "", email: "", phone: "", address: "", notes: "" };

export default function CustomersPage() {
  const searchParams = useSearchParams();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("terrain-one-customers");
      setCustomers(saved ? JSON.parse(saved) : []);
    } catch {
      setCustomers([]);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (searchParams.get("new") === "1") setShowForm(true);
  }, [searchParams]);

  useEffect(() => {
    if (loaded) localStorage.setItem("terrain-one-customers", JSON.stringify(customers));
  }, [customers, loaded]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return customers;
    return customers.filter((customer) =>
      [customer.name, customer.company, customer.email, customer.phone, customer.address]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [customers, search]);

  function submitCustomer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim()) return;

    if (editingId) {
      setCustomers((current) => current.map((c) => (c.id === editingId ? { ...c, ...form } : c)));
    } else {
      setCustomers((current) => [
        { id: crypto.randomUUID(), ...form, createdAt: new Date().toISOString() },
        ...current,
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function editCustomer(customer: Customer) {
    setForm({
      name: customer.name,
      company: customer.company,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      notes: customer.notes,
    });
    setEditingId(customer.id);
    setShowForm(true);
  }

  function deleteCustomer(id: string) {
    if (window.confirm("Delete this customer?")) {
      setCustomers((current) => current.filter((c) => c.id !== id));
    }
  }

  return (
    <AppShell pageTitle="Customers">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold">Customer CRM</h3>
          <p className="mt-1 text-sm text-slate-500">Manage homeowners, builders and business contacts.</p>
        </div>
        <button onClick={() => { setForm(emptyForm); setEditingId(null); setShowForm(true); }} className="rounded-lg bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900">
          + New customer
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, company, phone, email or address"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-emerald-700"
        />
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="font-semibold text-slate-700">No customers found</p>
            <p className="mt-1 text-sm text-slate-500">Add your first customer to begin.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Contact</th>
                  <th className="px-6 py-4 font-semibold">Address</th>
                  <th className="px-6 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filtered.map((customer) => (
                  <tr key={customer.id}>
                    <td className="px-6 py-4">
                      <p className="font-semibold">{customer.name}</p>
                      <p className="text-slate-500">{customer.company || "Private customer"}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p>{customer.phone || "—"}</p>
                      <p className="text-slate-500">{customer.email || "—"}</p>
                    </td>
                    <td className="max-w-xs px-6 py-4 text-slate-600">{customer.address || "—"}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => editCustomer(customer)} className="mr-3 font-semibold text-emerald-800 hover:underline">Edit</button>
                      <button onClick={() => deleteCustomer(customer.id)} className="font-semibold text-red-700 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <h3 className="text-xl font-bold">{editingId ? "Edit customer" : "New customer"}</h3>
              <button onClick={() => setShowForm(false)} className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100">✕</button>
            </div>

            <form onSubmit={submitCustomer} className="space-y-5 p-6">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-semibold">Customer name *
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal" />
                </label>
                <label className="text-sm font-semibold">Company / builder
                  <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal" />
                </label>
                <label className="text-sm font-semibold">Phone
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal" />
                </label>
                <label className="text-sm font-semibold">Email
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal" />
                </label>
              </div>
              <label className="block text-sm font-semibold">Site / postal address
                <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal" />
              </label>
              <label className="block text-sm font-semibold">Notes
                <textarea rows={4} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal" />
              </label>
              <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
                <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold">Cancel</button>
                <button type="submit" className="rounded-lg bg-emerald-800 px-5 py-2.5 font-semibold text-white hover:bg-emerald-900">Save customer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AppShell>
  );
}
