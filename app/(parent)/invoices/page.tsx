"use client";

import { useState } from "react";
import ParentNavbar from "@/components/parent/Navbar";
import Badge from "@/components/ui/Badge";
import { getStudentInvoices, formatCurrency } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import type { Invoice } from "@/types";

const STUDENT_ID = "s1";

export default function InvoicesPage() {
  const invoices = getStudentInvoices(STUDENT_ID);
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [filter, setFilter]     = useState<"all" | "paid" | "unpaid" | "partial">("all");

  const filtered = invoices.filter((inv) => filter === "all" || inv.paymentStatus === filter);

  return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Invoices" subtitle="All fee invoices for your children" />
      <div className="p-6 max-w-5xl mx-auto">
        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap animate-fade-up">
          {(["all","paid","partial","unpaid"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn("px-4 py-2 rounded-xl text-sm font-display font-semibold capitalize transition-all duration-150",
                filter === f ? "bg-black text-white" : "bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-400")}>
              {f === "all" ? `All (${invoices.length})` : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* List */}
          <div className="space-y-3">
            {filtered.map((inv, i) => (
              <button key={inv.id} onClick={() => setSelected(inv)}
                className={cn("w-full text-left p-5 rounded-2xl border transition-all duration-200 animate-fade-up",
                  `delay-${i + 1}`,
                  selected?.id === inv.id ? "border-black bg-black text-white" : "border-zinc-200 bg-white hover:border-zinc-400")}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className={cn("text-[10px] font-display font-semibold uppercase tracking-widest mb-1",
                      selected?.id === inv.id ? "text-white/50" : "text-zinc-400")}>
                      {inv.term} · {inv.session}
                    </p>
                    <p className="font-display font-bold text-sm">{inv.invoiceNumber}</p>
                    <p className={cn("text-xs mt-0.5", selected?.id === inv.id ? "text-white/60" : "text-zinc-500")}>{inv.class}</p>
                  </div>
                  <Badge status={inv.paymentStatus} size="sm" />
                </div>
                <div className="flex justify-between text-sm">
                  <span className={selected?.id === inv.id ? "text-white/60" : "text-zinc-400"}>
                    Total: {formatCurrency(inv.totalAmount)}
                  </span>
                  <span className={cn("font-display font-bold",
                    inv.balance > 0 ? (selected?.id === inv.id ? "text-orange-300" : "text-orange-500") : "")}>
                    {inv.balance > 0 ? `Bal: ${formatCurrency(inv.balance)}` : "Fully Paid"}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          {selected ? (
            <div className="bg-white border border-zinc-200 rounded-2xl p-6 h-fit sticky top-20 animate-fade-up">
              <div className="flex items-center justify-between mb-1">
                <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400">Invoice</p>
                <Badge status={selected.status} />
              </div>
              <h2 className="font-display font-bold text-xl mb-0.5">{selected.invoiceNumber}</h2>
              <p className="text-zinc-500 text-sm mb-4">{selected.term} · {selected.session}</p>

              <div className="flex justify-between text-sm mb-4 bg-zinc-50 rounded-xl p-3">
                <div>
                  <p className="text-zinc-400 text-xs mb-0.5">Student</p>
                  <p className="font-display font-semibold">{selected.studentName}</p>
                  <p className="text-zinc-500 text-xs">{selected.class}</p>
                </div>
                <div className="text-right">
                  <p className="text-zinc-400 text-xs mb-0.5">Due</p>
                  <p className="font-display font-semibold">{formatDate(selected.dueDate)}</p>
                </div>
              </div>

              <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-2">Fee Breakdown</p>
              <div className="space-y-2 mb-4">
                {selected.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm py-1.5 border-b border-zinc-50">
                    <span className="text-zinc-600">{item.label}</span>
                    <span className="font-display font-semibold">{formatCurrency(item.amount)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm pt-1 font-bold">
                  <span>Total</span><span>{formatCurrency(selected.totalAmount)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-zinc-50 rounded-xl p-3 text-center">
                  <p className="text-[9px] text-zinc-400 font-display font-semibold uppercase tracking-wider mb-1">Paid</p>
                  <p className="font-display font-bold">{formatCurrency(selected.amountPaid)}</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-3 text-center">
                  <p className="text-[9px] text-orange-400 font-display font-semibold uppercase tracking-wider mb-1">Balance</p>
                  <p className="font-display font-bold text-orange-600">{formatCurrency(selected.balance)}</p>
                </div>
              </div>

              <div className="flex gap-2">
                {selected.balance > 0 && (
                  <button className="flex-1 py-2.5 bg-black text-white text-sm font-display font-semibold rounded-xl hover:bg-orange-500 transition-colors">Pay Now</button>
                )}
                <button className="flex-1 py-2.5 border border-black text-sm font-display font-semibold rounded-xl hover:bg-black hover:text-white transition-all">Download PDF</button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-dashed border-zinc-300 rounded-2xl p-10 flex flex-col items-center justify-center text-center h-64">
              <p className="text-3xl mb-3">👆</p>
              <p className="font-display font-bold text-zinc-600">Select an invoice</p>
              <p className="text-sm text-zinc-400 mt-1">Click any invoice to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
