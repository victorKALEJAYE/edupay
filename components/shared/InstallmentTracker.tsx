"use client";
import { formatCurrency, getPct } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";
import type { Invoice, InstallmentSchedule } from "@/types";

interface Props {
  invoice: Invoice;
  schedules: InstallmentSchedule[];
  examThreshold?: number;
}

export default function InstallmentTracker({ invoice, schedules, examThreshold = 60 }: Props) {
  const pct      = getPct(invoice.amountPaid, invoice.totalAmount);
  const eligible = pct >= examThreshold;
  const paidCount = schedules.filter((s) => s.paid).length;

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-zinc-50 rounded-xl p-4">
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Total Fees</p>
          <p className="font-display font-bold text-lg">{formatCurrency(invoice.totalAmount)}</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-4">
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-orange-400 mb-1">Remaining</p>
          <p className="font-display font-bold text-lg text-orange-600">{formatCurrency(invoice.balance)}</p>
        </div>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-display font-semibold text-black">
            {paidCount} of {schedules.length} installments paid
          </span>
          <span className={cn(
            "text-xs font-display font-semibold px-2 py-1 rounded-full",
            eligible ? "bg-black text-white" : "bg-orange-100 text-orange-700",
          )}>
            {eligible ? "✓ Exam Eligible" : `${pct}% — not yet eligible`}
          </span>
        </div>
        <ProgressBar value={pct} color={eligible ? "green" : "orange"} size="md" />
      </div>

      {/* Installment rows */}
      <div className="space-y-2">
        <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400">
          Installment Schedule
        </p>
        {schedules.map((inst) => (
          <div
            key={inst.installmentNumber}
            className={cn(
              "flex items-center gap-3 p-3 rounded-xl border",
              inst.paid ? "bg-zinc-50 border-zinc-100" : "bg-white border-zinc-200",
            )}
          >
            {/* Status dot */}
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
              inst.paid ? "bg-black" : "bg-zinc-100",
            )}>
              {inst.paid ? (
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <span className="text-xs font-display font-bold text-zinc-400">{inst.installmentNumber}</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-display font-semibold">
                Installment {inst.installmentNumber} — {formatCurrency(inst.amount)}
              </p>
              <p className="text-xs text-zinc-400 font-body">
                Due: {formatDate(inst.dueDate)}
                {inst.paidDate && ` · Paid: ${formatDate(inst.paidDate)}`}
              </p>
              {inst.reference && (
                <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{inst.reference}</p>
              )}
            </div>

            <span className={cn(
              "text-[9px] font-display font-semibold uppercase tracking-wider px-2 py-1 rounded-full flex-shrink-0",
              inst.paid ? "bg-black text-white" : "bg-orange-100 text-orange-700",
            )}>
              {inst.paid ? "Paid" : "Pending"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
