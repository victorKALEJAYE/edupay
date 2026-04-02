"use client";
import { formatCurrency, getPct } from "@/lib/data";
import { cn } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import ProgressBar from "@/components/ui/ProgressBar";
import type { Invoice } from "@/types";

interface Props {
  invoice: Invoice;
  onPay?: () => void;
  examThreshold?: number;
}

export default function FeeCard({ invoice, onPay, examThreshold = 60 }: Props) {
  const pct      = getPct(invoice.amountPaid, invoice.totalAmount);
  const eligible = pct >= examThreshold;

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-5 animate-fade-up hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">
            {invoice.term} · {invoice.session}
          </p>
          <h3 className="font-display font-bold text-[15px] text-black">{invoice.invoiceNumber}</h3>
          <p className="text-sm text-zinc-500 mt-0.5">{invoice.class}</p>
          {invoice.paymentPlanName && (
            <p className="text-xs text-orange-500 mt-0.5 font-body">{invoice.paymentPlanName}</p>
          )}
        </div>
        <Badge status={invoice.paymentStatus} />
      </div>

      {/* Amounts */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: "Total",   value: formatCurrency(invoice.totalAmount), accent: false },
          { label: "Paid",    value: formatCurrency(invoice.amountPaid),  accent: false },
          { label: "Balance", value: formatCurrency(invoice.balance),     accent: true  },
        ].map((item) => (
          <div key={item.label} className={cn("rounded-xl p-3", item.accent ? "bg-orange-50" : "bg-zinc-50")}>
            <p className={cn("text-[9px] uppercase tracking-wider font-display font-semibold mb-1",
              item.accent ? "text-orange-400" : "text-zinc-400")}>{item.label}</p>
            <p className={cn("text-xs font-bold font-display", item.accent ? "text-orange-600" : "text-black")}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-zinc-500 font-body">{pct}% paid</span>
          <span className={cn("text-[11px] font-display font-semibold", eligible ? "text-black" : "text-orange-500")}>
            {eligible ? "✓ Exam Eligible" : `Need ${examThreshold - pct}% more`}
          </span>
        </div>
        <ProgressBar value={pct} color={pct >= 100 ? "black" : "orange"} />
      </div>

      {onPay && invoice.balance > 0 && (
        <button
          onClick={onPay}
          className="w-full py-2.5 bg-black text-white text-sm font-display font-semibold rounded-xl
                     hover:bg-orange-500 active:scale-[0.98] transition-all duration-200"
        >
          Make Payment
        </button>
      )}
    </div>
  );
}
