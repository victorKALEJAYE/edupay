"use client";
import { formatCurrency, getPct } from "@/lib/data";
import { formatDate, cn } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";
import type { Invoice, Student, School } from "@/types";

interface Props {
  invoice: Invoice;
  student: Student;
  school: School;
  onPrint?: () => void;
}

export default function Receipt({ invoice, student, school, onPrint }: Props) {
  const pct = getPct(invoice.amountPaid, invoice.totalAmount);

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
      {/* Orange top bar — school branding */}
      <div className="h-1.5 bg-orange-500" />

      <div className="p-6">
        {/* School header */}
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-zinc-100">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="font-display font-bold text-white text-base">
              {school.name.slice(0, 1)}
            </span>
          </div>
          <div>
            <p className="font-display font-bold text-base text-black">{school.name}</p>
            <p className="text-xs text-zinc-400 font-body">{school.id} · {school.state}</p>
            <p className="text-xs text-zinc-400 font-body">{school.email}</p>
          </div>
          <div className="ml-auto text-right">
            <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400">Official Receipt</p>
            <p className="font-display font-bold text-sm text-black mt-0.5">{invoice.invoiceNumber}</p>
          </div>
        </div>

        {/* Student info */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-zinc-50 rounded-xl p-3">
            <p className="text-[9px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Student</p>
            <p className="font-display font-semibold text-sm text-black">{student.firstName} {student.lastName}</p>
            <p className="text-xs text-zinc-500 font-body">{student.studentId}</p>
            <p className="text-xs text-zinc-500 font-body">{student.class}</p>
          </div>
          <div className="bg-zinc-50 rounded-xl p-3">
            <p className="text-[9px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Period</p>
            <p className="font-display font-semibold text-sm text-black">{invoice.term}</p>
            <p className="text-xs text-zinc-500 font-body">{invoice.session}</p>
            {invoice.paymentPlanName && (
              <p className="text-xs text-orange-500 font-body mt-0.5">{invoice.paymentPlanName}</p>
            )}
          </div>
        </div>

        {/* Fee breakdown */}
        <div className="mb-4">
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-2">Fee Breakdown</p>
          <div className="border border-zinc-100 rounded-xl overflow-hidden">
            {invoice.items.map((item, i) => (
              <div key={item.id} className={cn(
                "flex justify-between items-center px-4 py-2.5 text-sm border-b border-zinc-50 last:border-0",
                i % 2 === 1 && "bg-zinc-50/50",
              )}>
                <span className="text-zinc-600 font-body">{item.label}</span>
                <span className="font-display font-semibold">{formatCurrency(item.amount)}</span>
              </div>
            ))}
            <div className="flex justify-between items-center px-4 py-3 bg-zinc-50 border-t border-zinc-200">
              <span className="font-display font-bold text-sm">Total</span>
              <span className="font-display font-bold text-sm">{formatCurrency(invoice.totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Payment summary */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-3 bg-zinc-50 rounded-xl">
            <p className="text-[9px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Total</p>
            <p className="font-display font-bold text-sm">{formatCurrency(invoice.totalAmount)}</p>
          </div>
          <div className="text-center p-3 bg-zinc-50 rounded-xl">
            <p className="text-[9px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Paid</p>
            <p className="font-display font-bold text-sm text-black">{formatCurrency(invoice.amountPaid)}</p>
          </div>
          <div className={cn("text-center p-3 rounded-xl", invoice.balance > 0 ? "bg-orange-50" : "bg-zinc-50")}>
            <p className={cn("text-[9px] font-display font-semibold uppercase tracking-widest mb-1",
              invoice.balance > 0 ? "text-orange-400" : "text-zinc-400")}>Balance</p>
            <p className={cn("font-display font-bold text-sm", invoice.balance > 0 ? "text-orange-600" : "text-zinc-400")}>
              {formatCurrency(invoice.balance)}
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs font-body text-zinc-500 mb-1.5">
            <span>{pct}% paid</span>
            <span className={pct >= 60 ? "text-black font-semibold" : "text-orange-500"}>
              {pct >= 60 ? "✓ Exam Eligible" : "Not yet exam eligible"}
            </span>
          </div>
          <ProgressBar value={pct} color={pct >= 100 ? "black" : pct >= 60 ? "green" : "orange"} />
        </div>

        {/* Footer */}
        <div className="border-t border-zinc-100 pt-3 flex items-center justify-between">
          <p className="text-[10px] text-zinc-400 font-body">
            Generated: {formatDate(new Date().toISOString())} · EduPay verified
          </p>
          {onPrint && (
            <button
              onClick={onPrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-black text-white text-xs font-display
                         font-semibold rounded-lg hover:bg-orange-500 transition-colors duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Print
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
