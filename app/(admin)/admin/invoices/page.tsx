"use client";

import { useState } from "react";
import AdminNavbar from "@/components/admin/Navbar";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import {
  invoices as allInvoices,
  students,
  formatCurrency,
  PRIMARY_CLASSES,
  SECONDARY_CLASSES,
  generateInvoiceNumber,
  TERMS,
  SESSIONS,
} from "@/lib/data";
import { formatDate, cn, sleep } from "@/lib/utils";
import type { Invoice } from "@/types";

interface FeeRow { label: string; amount: string; }

export default function AdminInvoicesPage() {
  const [statusFilter, setStatusFilter] = useState("");
  const [classFilter,  setClassFilter]  = useState("");
  const [search,       setSearch]       = useState("");
  const [selected,     setSelected]     = useState<Invoice | null>(null);
  const [showCreate,   setShowCreate]   = useState(false);
  const [busy,         setBusy]         = useState(false);
  const [successMsg,   setSuccessMsg]   = useState("");

  // Create invoice form state
  const [invStudent, setInvStudent] = useState("");
  const [invTerm,    setInvTerm]    = useState("First Term");
  const [invSession, setInvSession] = useState("2024/2025");
  const [invPlan,    setInvPlan]    = useState("");
  const [feeRows,    setFeeRows]    = useState<FeeRow[]>([
    { label: "Tuition Fee",      amount: "" },
    { label: "Development Levy", amount: "" },
  ]);
  const [invErr, setInvErr] = useState("");

  const filtered = allInvoices.filter((inv) => {
    const sm = statusFilter === "" || inv.paymentStatus === statusFilter;
    const cm = classFilter  === "" || inv.class === classFilter;
    const qm = !search || (inv.invoiceNumber + inv.studentName).toLowerCase().includes(search.toLowerCase());
    return sm && cm && qm;
  });

  const total = feeRows.reduce((s, r) => s + (parseFloat(r.amount) || 0), 0);

  const addRow = () => setFeeRows((r) => [...r, { label: "", amount: "" }]);
  const removeRow = (i: number) => setFeeRows((r) => r.filter((_, idx) => idx !== i));
  const updateRow = (i: number, field: keyof FeeRow, val: string) =>
    setFeeRows((r) => r.map((row, idx) => idx === i ? { ...row, [field]: val } : row));

  const handleCreate = async () => {
    if (!invStudent) { setInvErr("Please select a student."); return; }
    if (total <= 0)  { setInvErr("Add at least one fee item with an amount."); return; }
    setInvErr("");
    setBusy(true);
    await sleep(1000);
    setBusy(false);
    setShowCreate(false);
    setSuccessMsg(`Invoice sent to ${invStudent} — ${formatCurrency(total)}`);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <AdminNavbar
        title="Invoices"
        subtitle={`${filtered.length} invoices · First Term 2024/2025`}
        actions={
          <button
            onClick={() => setShowCreate(true)}
            className="px-4 py-2 bg-black text-white text-sm font-display font-semibold rounded-xl
                       hover:bg-orange-500 transition-colors duration-200"
          >
            + Create Invoice
          </button>
        }
      />

      {/* Create Invoice Modal */}
      <Modal open={showCreate} onClose={() => setShowCreate(false)} title="Create Invoice" width="max-w-xl">
        {invErr && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 mb-4">
            <p className="text-orange-600 text-sm font-body">{invErr}</p>
          </div>
        )}

        <div className="space-y-4">
          {/* Student */}
          <div>
            <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
              Student
            </label>
            <select
              value={invStudent}
              onChange={(e) => setInvStudent(e.target.value)}
              className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body
                         focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
            >
              <option value="">— Select student —</option>
              {students.map((s) => (
                <option key={s.id} value={`${s.firstName} ${s.lastName}`}>
                  {s.firstName} {s.lastName} · {s.class} · {s.studentId}
                </option>
              ))}
            </select>
          </div>

          {/* Term + Session */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Term</label>
              <select value={invTerm} onChange={(e) => setInvTerm(e.target.value)}
                className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white">
                {TERMS.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Session</label>
              <select value={invSession} onChange={(e) => setInvSession(e.target.value)}
                className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white">
                {SESSIONS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Fee items */}
          <div>
            <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-2">
              Fee Items
            </label>
            <div className="space-y-2 mb-2">
              {feeRows.map((row, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={row.label}
                    onChange={(e) => updateRow(i, "label", e.target.value)}
                    placeholder="e.g. Tuition Fee"
                    className="flex-1 px-3 py-2 border border-zinc-200 rounded-xl text-sm font-body
                               focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white"
                  />
                  <input
                    type="number"
                    value={row.amount}
                    onChange={(e) => updateRow(i, "amount", e.target.value)}
                    placeholder="Amount"
                    className="w-28 px-3 py-2 border border-zinc-200 rounded-xl text-sm font-body
                               focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white"
                  />
                  {feeRows.length > 1 && (
                    <button onClick={() => removeRow(i)}
                      className="w-8 h-8 flex items-center justify-center border border-zinc-200 rounded-lg
                                 text-zinc-400 hover:border-orange-400 hover:text-orange-500 transition-colors flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button onClick={addRow}
              className="w-full py-2 border border-dashed border-zinc-300 rounded-xl text-sm font-display
                         font-semibold text-zinc-400 hover:border-orange-400 hover:text-orange-500 transition-all">
              + Add Fee Item
            </button>
          </div>

          {/* Total */}
          <div className="flex justify-between items-center bg-zinc-50 rounded-xl p-4">
            <span className="font-display font-semibold text-sm">Invoice Total</span>
            <span className="font-display font-bold text-lg">{formatCurrency(total)}</span>
          </div>

          {/* Payment plan */}
          <div>
            <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
              Payment Plan (optional)
            </label>
            <select value={invPlan} onChange={(e) => setInvPlan(e.target.value)}
              className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body
                         focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white">
              <option value="">None — full payment required</option>
              <option value="pp2">2-Installment Plan</option>
              <option value="pp3">3-Installment Plan</option>
            </select>
          </div>

          {/* School logo upload */}
          <div>
            <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
              School Logo (appears on receipt)
            </label>
            <div className="border border-dashed border-zinc-300 rounded-xl p-4 text-center hover:border-orange-400 cursor-pointer transition-all">
              <p className="text-sm font-body text-zinc-400">Click to upload PNG or JPG</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-5 pt-4 border-t border-zinc-100">
          <button onClick={() => setShowCreate(false)}
            className="flex-1 py-2.5 border border-zinc-200 font-display font-semibold rounded-xl
                       text-sm hover:border-black transition-all">
            Cancel
          </button>
          <button onClick={handleCreate} disabled={busy}
            className="flex-1 py-2.5 bg-black text-white font-display font-semibold rounded-xl
                       text-sm hover:bg-orange-500 transition-all disabled:opacity-50">
            {busy ? "Sending…" : "Send Invoice"}
          </button>
        </div>
      </Modal>

      <div className="p-6 max-w-7xl mx-auto space-y-5">
        {/* Success banner */}
        {successMsg && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 animate-fade-up">
            <p className="text-green-700 text-sm font-body flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {successMsg}
            </p>
          </div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 animate-fade-up">
          <div className="flex rounded-xl overflow-hidden border border-zinc-200 bg-white">
            {[
              { v: "",        l: "All" },
              { v: "paid",    l: "Paid" },
              { v: "partial", l: "Partial" },
              { v: "unpaid",  l: "Unpaid" },
            ].map((f) => (
              <button key={f.v} onClick={() => setStatusFilter(f.v)}
                className={cn("px-4 py-2 text-sm font-display font-semibold transition-all",
                  statusFilter === f.v ? "bg-black text-white" : "text-zinc-500 hover:text-black")}>
                {f.l}
              </button>
            ))}
          </div>

          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-display font-semibold
                       text-zinc-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer">
            <option value="">All classes</option>
            <optgroup label="Primary">
              {PRIMARY_CLASSES.map((c) => <option key={c}>{c}</option>)}
            </optgroup>
            <optgroup label="Secondary">
              {SECONDARY_CLASSES.map((c) => <option key={c}>{c}</option>)}
            </optgroup>
          </select>

          <div className="relative flex-1 min-w-[200px]">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search invoice or student…"
              className="w-full pl-9 pr-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-body
                         focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>
        </div>

        {/* Table + detail */}
        <div className={cn("grid gap-5", selected ? "lg:grid-cols-3" : "")}>
          <div className={selected ? "lg:col-span-2" : ""}>
            <div className="bg-white border border-zinc-100 rounded-2xl overflow-hidden animate-fade-up delay-1">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-zinc-100 bg-zinc-50">
                      {["Invoice","Student","Class","Total","Paid","Balance","Plan","Status",""].map((h) => (
                        <th key={h} className="px-4 py-3.5 text-left text-[10px] font-display font-semibold
                                               uppercase tracking-wider text-zinc-400 whitespace-nowrap">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="px-4 py-12 text-center text-zinc-400 font-body">
                          No invoices match your filters.
                        </td>
                      </tr>
                    ) : filtered.map((inv, i) => (
                      <tr key={inv.id}
                        className={cn("border-b border-zinc-50 last:border-0 transition-colors",
                          i % 2 === 1 && "bg-zinc-50/40",
                          selected?.id === inv.id && "bg-orange-50")}>
                        <td className="px-4 py-3.5 font-display font-semibold text-xs whitespace-nowrap">{inv.invoiceNumber}</td>
                        <td className="px-4 py-3.5 font-body whitespace-nowrap">{inv.studentName}</td>
                        <td className="px-4 py-3.5 text-zinc-500">{inv.class}</td>
                        <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{formatCurrency(inv.totalAmount)}</td>
                        <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{formatCurrency(inv.amountPaid)}</td>
                        <td className={cn("px-4 py-3.5 font-display font-semibold whitespace-nowrap",
                          inv.balance > 0 ? "text-orange-500" : "text-zinc-400")}>
                          {formatCurrency(inv.balance)}
                        </td>
                        <td className="px-4 py-3.5 text-zinc-400 text-xs whitespace-nowrap">
                          {inv.paymentPlanName ?? "Full"}
                        </td>
                        <td className="px-4 py-3.5"><Badge status={inv.paymentStatus} size="sm" /></td>
                        <td className="px-4 py-3.5">
                          <button
                            onClick={() => setSelected(selected?.id === inv.id ? null : inv)}
                            className={cn("px-3 py-1.5 text-xs font-display font-semibold rounded-lg transition-all",
                              selected?.id === inv.id
                                ? "bg-orange-500 text-white"
                                : "border border-zinc-200 text-zinc-600 hover:border-black hover:text-black")}>
                            {selected?.id === inv.id ? "Close" : "View"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Detail panel */}
          {selected && (
            <div className="bg-white border border-zinc-100 rounded-2xl p-5 h-fit sticky top-20 animate-fade-up">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-100">
                <div>
                  <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Invoice</p>
                  <h3 className="font-display font-bold text-base">{selected.invoiceNumber}</h3>
                </div>
                <Badge status={selected.status} />
              </div>

              <div className="space-y-2 mb-4">
                {[
                  { k: "Student", v: selected.studentName },
                  { k: "Class",   v: selected.class },
                  { k: "Term",    v: selected.term },
                  { k: "Session", v: selected.session },
                  { k: "Issued",  v: formatDate(selected.issuedDate) },
                  { k: "Due",     v: formatDate(selected.dueDate) },
                  { k: "Plan",    v: selected.paymentPlanName ?? "Full payment" },
                ].map(({ k, v }) => (
                  <div key={k} className="flex justify-between text-sm border-b border-zinc-50 pb-2">
                    <span className="text-zinc-400">{k}</span>
                    <span className="font-display font-semibold text-right">{v}</span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-2">Fee Breakdown</p>
              <div className="space-y-1.5 mb-4">
                {selected.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-zinc-500">{item.label}</span>
                    <span className="font-display font-semibold">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm font-bold border-t border-zinc-100 pt-2">
                  <span>Total</span><span>{formatCurrency(selected.totalAmount)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-zinc-50 rounded-xl p-3 text-center">
                  <p className="text-[9px] text-zinc-400 font-display font-semibold uppercase tracking-wider mb-1">Paid</p>
                  <p className="font-display font-bold text-sm">{formatCurrency(selected.amountPaid)}</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-3 text-center">
                  <p className="text-[9px] text-orange-400 font-display font-semibold uppercase tracking-wider mb-1">Balance</p>
                  <p className="font-display font-bold text-sm text-orange-600">{formatCurrency(selected.balance)}</p>
                </div>
              </div>

              <div className="mb-4">
                <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full progress-fill"
                    style={{ width: `${Math.round(selected.amountPaid / selected.totalAmount * 100)}%` }} />
                </div>
                <p className="text-xs text-zinc-400 mt-1 font-body">
                  {Math.round(selected.amountPaid / selected.totalAmount * 100)}% collected
                </p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2.5 bg-black text-white text-xs font-display font-semibold rounded-xl
                                   hover:bg-orange-500 transition-colors">Send Reminder</button>
                <button className="flex-1 py-2.5 border border-zinc-200 text-xs font-display font-semibold rounded-xl
                                   hover:border-black transition-colors">Download PDF</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
