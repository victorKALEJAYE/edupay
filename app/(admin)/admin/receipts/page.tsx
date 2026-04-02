"use client";

import { useState } from "react";
import AdminNavbar from "@/components/admin/Navbar";
import Receipt from "@/components/shared/Receipt";
import InstallmentTracker from "@/components/shared/InstallmentTracker";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/ui/Badge";
import {
  invoices,
  students,
  installmentSchedules,
  getSchoolById,
  formatCurrency,
  getPct,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Invoice } from "@/types";

const SCHOOL = getSchoolById("SCH-NG-0001")!;

export default function AdminReceiptsPage() {
  const [search,     setSearch]     = useState("");
  const [termFilter, setTermFilter] = useState("");
  const [selected,   setSelected]   = useState<Invoice | null>(null);
  const [showModal,  setShowModal]   = useState(false);

  const filtered = invoices.filter((inv) => {
    const sm = !search || (inv.studentName + inv.invoiceNumber).toLowerCase().includes(search.toLowerCase());
    const tm = !termFilter || inv.term === termFilter;
    return sm && tm;
  });

  const selectedStudent   = selected ? students.find((s) => s.id === selected.studentId) : null;
  const selectedSchedules = selected ? (installmentSchedules[selected.id] ?? []) : [];
  const hasInstallment    = selectedSchedules.length > 0;

  const openReceipt = (inv: Invoice) => {
    if (inv.amountPaid === 0) return;
    setSelected(inv);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <AdminNavbar
        title="Receipts"
        subtitle="Issue and print payment receipts · Track installment progress"
      />

      {/* Receipt Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={`Receipt — ${selected?.invoiceNumber ?? ""}`}
        width="max-w-xl"
      >
        {selected && selectedStudent && (
          <div className={cn("grid gap-5", hasInstallment ? "grid-cols-1" : "")}>
            <Receipt
              invoice={selected}
              student={selectedStudent}
              school={SCHOOL}
              onPrint={() => window.print()}
            />
            {hasInstallment && (
              <div>
                <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                  Installment Schedule
                </p>
                <InstallmentTracker
                  invoice={selected}
                  schedules={selectedSchedules}
                  examThreshold={60}
                />
              </div>
            )}
          </div>
        )}
      </Modal>

      <div className="p-6 max-w-7xl mx-auto space-y-5">

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 animate-fade-up">
          {[
            { label: "Total Invoices",   value: String(invoices.length),                                     dark: false },
            { label: "With Receipts",    value: String(invoices.filter((i) => i.amountPaid > 0).length),     dark: false },
            { label: "On Installments",  value: String(invoices.filter((i) => i.paymentPlanId && i.paymentPlanId !== "pp1").length), dark: true },
          ].map((s) => (
            <div key={s.label}
              className={cn("rounded-2xl p-4 border", s.dark ? "bg-black border-black text-white" : "bg-white border-zinc-100")}>
              <p className={cn("text-[10px] font-display font-semibold uppercase tracking-widest mb-1",
                s.dark ? "text-white/50" : "text-zinc-400")}>{s.label}</p>
              <p className="font-display font-bold text-2xl">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap animate-fade-up delay-1">
          <div className="relative flex-1 min-w-[200px]">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student name or invoice number…"
              className="w-full pl-9 pr-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-body
                         focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>
          <select value={termFilter} onChange={(e) => setTermFilter(e.target.value)}
            className="px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-display font-semibold
                       text-zinc-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer">
            <option value="">All terms</option>
            <option>First Term</option>
            <option>Second Term</option>
            <option>Third Term</option>
          </select>
        </div>

        {/* Main table */}
        <div className="bg-white border border-zinc-100 rounded-2xl overflow-hidden animate-fade-up delay-2">
          <div className="px-5 py-4 border-b border-zinc-50 flex items-center justify-between">
            <p className="font-display font-bold text-base">All Invoices & Receipts</p>
            <p className="text-xs text-zinc-400 font-body">{filtered.length} records</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-50 bg-zinc-50">
                  {["Student","Class","Invoice","Plan","Total","Paid","Balance","Status","Receipt"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-[10px] font-display font-semibold uppercase tracking-wider text-zinc-400 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={9} className="px-4 py-10 text-center text-zinc-400 font-body">No records found.</td></tr>
                ) : filtered.map((inv, i) => {
                  const hasPaid = inv.amountPaid > 0;
                  return (
                    <tr key={inv.id} className={cn("border-b border-zinc-50 last:border-0 transition-colors",
                      i % 2 === 1 && "bg-zinc-50/40")}>
                      <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{inv.studentName}</td>
                      <td className="px-4 py-3.5 text-zinc-500">{inv.class}</td>
                      <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap">{inv.invoiceNumber}</td>
                      <td className="px-4 py-3.5 text-zinc-400 text-xs whitespace-nowrap">
                        {inv.paymentPlanName ?? "Full"}
                      </td>
                      <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{formatCurrency(inv.totalAmount)}</td>
                      <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{formatCurrency(inv.amountPaid)}</td>
                      <td className={cn("px-4 py-3.5 font-display font-semibold whitespace-nowrap",
                        inv.balance > 0 ? "text-orange-500" : "text-zinc-400")}>
                        {formatCurrency(inv.balance)}
                      </td>
                      <td className="px-4 py-3.5"><Badge status={inv.paymentStatus} size="sm" /></td>
                      <td className="px-4 py-3.5">
                        {hasPaid ? (
                          <button onClick={() => openReceipt(inv)}
                            className="px-3 py-1.5 bg-black text-white text-xs font-display font-semibold rounded-lg
                                       hover:bg-orange-500 transition-colors">
                            Print Receipt
                          </button>
                        ) : (
                          <span className="text-xs text-zinc-300 font-body">No payment yet</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Installment progress tracker */}
        <div className="bg-white border border-zinc-100 rounded-2xl animate-fade-up delay-3">
          <div className="px-5 py-4 border-b border-zinc-50">
            <h2 className="font-display font-bold text-base">Installment progress tracker</h2>
            <p className="text-xs text-zinc-400 font-body mt-0.5">Students on payment plans — remaining balance at a glance</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-50 bg-zinc-50">
                  {["Student","Class","Plan","Paid","Remaining","Progress","Exam Eligible","Receipt"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-[10px] font-display font-semibold uppercase tracking-wider text-zinc-400 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invoices
                  .filter((inv) => inv.paymentPlanId && inv.paymentPlanId !== "pp1")
                  .map((inv, i) => {
                    const pct = getPct(inv.amountPaid, inv.totalAmount);
                    const eligible = pct >= 60;
                    const sch = installmentSchedules[inv.id] ?? [];
                    const paidInst = sch.filter((s) => s.paid).length;

                    return (
                      <tr key={inv.id}
                        className={cn("border-b border-zinc-50 last:border-0", i % 2 === 1 && "bg-zinc-50/40")}>
                        <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{inv.studentName}</td>
                        <td className="px-4 py-3.5 text-zinc-500">{inv.class}</td>
                        <td className="px-4 py-3.5 text-xs text-zinc-400 whitespace-nowrap">{inv.paymentPlanName}</td>
                        <td className="px-4 py-3.5 font-display font-semibold whitespace-nowrap">{formatCurrency(inv.amountPaid)}</td>
                        <td className="px-4 py-3.5 font-display font-semibold text-orange-500 whitespace-nowrap">{formatCurrency(inv.balance)}</td>
                        <td className="px-4 py-3.5 w-32">
                          <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden mb-1">
                            <div className={cn("h-full rounded-full progress-fill", eligible ? "bg-black" : "bg-orange-500")}
                              style={{ width: `${pct}%` }} />
                          </div>
                          <p className="text-[10px] text-zinc-400 font-body">{pct}% · {paidInst}/{sch.length} paid</p>
                        </td>
                        <td className="px-4 py-3.5">
                          {eligible
                            ? <span className="text-[10px] font-display font-semibold bg-black text-white px-2 py-1 rounded-full">Yes</span>
                            : <span className="text-[10px] font-display font-semibold bg-orange-100 text-orange-700 px-2 py-1 rounded-full">No</span>}
                        </td>
                        <td className="px-4 py-3.5">
                          {inv.amountPaid > 0 ? (
                            <button onClick={() => openReceipt(inv)}
                              className="px-3 py-1.5 bg-black text-white text-xs font-display font-semibold rounded-lg
                                         hover:bg-orange-500 transition-colors whitespace-nowrap">
                              Print
                            </button>
                          ) : (
                            <span className="text-xs text-zinc-300">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
