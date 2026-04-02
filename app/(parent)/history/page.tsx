"use client";

import { useState } from "react";
import ParentNavbar from "@/components/parent/Navbar";
import Badge from "@/components/ui/Badge";
import { getStudentPayments, formatCurrency } from "@/lib/data";
import { formatDate } from "@/lib/utils";

const METHOD_LABELS: Record<string, string> = {
  bank_transfer: "Bank Transfer", card: "Card", cash: "Cash", pos: "POS", ussd: "USSD",
};

export default function HistoryPage() {
  const all = getStudentPayments("s1");
  const [search, setSearch] = useState("");
  const payments = all.filter((p) =>
    !search || (p.reference + p.invoiceNumber + p.term + p.session).toLowerCase().includes(search.toLowerCase())
  );
  const totalPaid = all.filter((p) => p.status === "successful").reduce((s, p) => s + p.amount, 0);

  return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Payment History" subtitle="All recorded transactions" />
      <div className="p-6 max-w-4xl mx-auto space-y-5">
        <div className="grid grid-cols-3 gap-4 animate-fade-up">
          {[
            { label: "Total Transactions", value: String(all.length) },
            { label: "Total Paid",          value: formatCurrency(totalPaid) },
            { label: "Successful",          value: String(all.filter((p) => p.status === "successful").length), dark: true },
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-4 border ${s.dark ? "bg-black border-black text-white" : "bg-white border-zinc-100"}`}>
              <p className={`text-[10px] font-display font-semibold uppercase tracking-widest mb-1 ${s.dark ? "text-white/50" : "text-zinc-400"}`}>{s.label}</p>
              <p className="font-display font-bold text-xl">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="relative animate-fade-up delay-1">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by reference, invoice, term…"
            className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-200 rounded-2xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-400" />
        </div>
        <div className="space-y-3 animate-fade-up delay-2">
          {payments.map((p, i) => (
            <div key={p.id} className={`bg-white border border-zinc-200 rounded-2xl p-4 hover:border-zinc-300 transition-all animate-fade-up delay-${i + 1}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                    {p.method === "card" ? "💳" : p.method === "bank_transfer" ? "🏦" : p.method === "ussd" ? "📱" : "💵"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="font-display font-bold text-sm">{p.invoiceNumber}</p>
                      <Badge status={p.status} size="sm" />
                      {p.installmentNumber && (
                        <span className="text-[9px] font-display font-semibold bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full">
                          Inst. {p.installmentNumber}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-400">{p.term} · {p.session}</p>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{p.reference}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display font-bold text-base">{formatCurrency(p.amount)}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{formatDate(p.date)}</p>
                  <p className="text-xs text-zinc-400">{METHOD_LABELS[p.method]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
