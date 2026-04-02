"use client";

import { useState } from "react";
import ParentNavbar from "@/components/parent/Navbar";
import { getStudentInvoices, formatCurrency, getPct } from "@/lib/data";
import { cn, generateRef, sleep } from "@/lib/utils";

const STUDENT_ID = "s1";
type Method = "card" | "bank_transfer" | "ussd";

const METHODS: { id: Method; label: string; desc: string }[] = [
  { id: "card",          label: "Debit / Credit Card",  desc: "Visa, Mastercard, Verve"   },
  { id: "bank_transfer", label: "Bank Transfer",         desc: "NIBSS instant payment"      },
  { id: "ussd",          label: "USSD",                  desc: "Dial *737# or *901#"        },
];

export default function PaymentsPage() {
  const invoices = getStudentInvoices(STUDENT_ID).filter((i) => i.balance > 0);
  const [selInv,  setSelInv]  = useState(invoices[0]?.id ?? "");
  const [method,  setMethod]  = useState<Method>("card");
  const [amount,  setAmount]  = useState("");
  const [step,    setStep]    = useState<"form" | "confirm" | "success">("form");
  const [busy,    setBusy]    = useState(false);
  const [ref,     setRef]     = useState("");

  const invoice = invoices.find((i) => i.id === selInv);
  const pct     = invoice ? getPct(invoice.amountPaid, invoice.totalAmount) : 0;

  const handleConfirm = async () => {
    setBusy(true);
    await sleep(1800);
    setRef(generateRef());
    setBusy(false);
    setStep("success");
  };

  if (step === "success") return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Payment" subtitle="Confirmation" />
      <div className="p-6 max-w-md mx-auto flex flex-col items-center justify-center min-h-[70vh] text-center">
        <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-5 animate-fade-up">
          <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-display font-bold text-2xl mb-2 animate-fade-up delay-1">Payment Successful</h2>
        <p className="text-zinc-500 font-body mb-5 animate-fade-up delay-2">
          {formatCurrency(Number(amount))} recorded for {invoice?.invoiceNumber}.
        </p>
        <div className="w-full bg-white border border-zinc-100 rounded-2xl p-4 text-left mb-5 animate-fade-up delay-3 space-y-2">
          {[
            { k: "Reference", v: ref },
            { k: "Amount",    v: formatCurrency(Number(amount)) },
            { k: "Invoice",   v: invoice?.invoiceNumber ?? "" },
            { k: "Method",    v: METHODS.find((m) => m.id === method)?.label ?? "" },
            { k: "Status",    v: "Successful" },
          ].map(({ k, v }) => (
            <div key={k} className="flex justify-between text-sm">
              <span className="text-zinc-400">{k}</span>
              <span className="font-display font-semibold font-mono text-xs">{v}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 w-full animate-fade-up delay-4">
          <button onClick={() => { setStep("form"); setAmount(""); }}
            className="flex-1 py-3 border border-black font-display font-semibold rounded-xl hover:bg-black hover:text-white transition-all duration-200">
            New Payment
          </button>
          <button className="flex-1 py-3 bg-orange-500 text-white font-display font-semibold rounded-xl hover:bg-orange-600 transition-colors">
            Download Receipt
          </button>
        </div>
      </div>
    </div>
  );

  if (step === "confirm") return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Confirm Payment" subtitle="Review before proceeding" />
      <div className="p-6 max-w-md mx-auto space-y-4">
        <div className="bg-white border border-zinc-100 rounded-2xl p-5 animate-fade-up space-y-2">
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">Payment Summary</p>
          {[
            { k: "Student",  v: "Chidi Okafor (JSS2)" },
            { k: "Invoice",  v: invoice?.invoiceNumber ?? "" },
            { k: "Term",     v: `${invoice?.term} · ${invoice?.session}` },
            { k: "Amount",   v: formatCurrency(Number(amount)) },
            { k: "Method",   v: METHODS.find((m) => m.id === method)?.label ?? "" },
          ].map(({ k, v }) => (
            <div key={k} className="flex justify-between text-sm border-b border-zinc-50 pb-2 last:border-0">
              <span className="text-zinc-400">{k}</span>
              <span className="font-display font-semibold">{v}</span>
            </div>
          ))}
        </div>
        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 text-sm text-orange-700 font-body animate-fade-up delay-1">
          By proceeding, you authorise this payment. Ensure the amount is correct.
        </div>
        <div className="flex gap-3 animate-fade-up delay-2">
          <button onClick={() => setStep("form")}
            className="flex-1 py-3 border border-zinc-300 font-display font-semibold rounded-xl hover:border-black transition-all">Back</button>
          <button onClick={handleConfirm} disabled={busy}
            className="flex-1 py-3 bg-black text-white font-display font-semibold rounded-xl hover:bg-orange-500 transition-all disabled:opacity-60">
            {busy ? "Processing…" : "Confirm & Pay"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Make a Payment" subtitle="Secure payment portal" />
      <div className="p-6 max-w-2xl mx-auto space-y-5">

        {/* Invoice selector */}
        <div className="animate-fade-up">
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">Select Invoice</p>
          {invoices.length === 0 ? (
            <div className="bg-white border border-zinc-100 rounded-2xl p-8 text-center">
              <p className="text-2xl mb-2">🎉</p>
              <p className="font-display font-bold">All fees cleared!</p>
            </div>
          ) : invoices.map((inv) => (
            <button key={inv.id} onClick={() => setSelInv(inv.id)}
              className={cn("w-full flex items-center justify-between p-4 rounded-2xl border text-left mb-2 transition-all duration-200",
                selInv === inv.id ? "border-black bg-black text-white" : "border-zinc-200 bg-white hover:border-zinc-400")}>
              <div>
                <p className="font-display font-semibold text-sm">{inv.invoiceNumber}</p>
                <p className={cn("text-xs mt-0.5", selInv === inv.id ? "text-white/60" : "text-zinc-400")}>
                  {inv.term} · {inv.session} · {inv.class}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-sm">{formatCurrency(inv.balance)}</p>
                <p className={cn("text-xs", selInv === inv.id ? "text-white/60" : "text-zinc-400")}>Balance</p>
              </div>
            </button>
          ))}
        </div>

        {invoice && (<>
          {/* Progress */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-5 animate-fade-up delay-1">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-display font-semibold">Payment Progress</span>
              <span className="text-sm font-display font-bold text-orange-500">{pct}%</span>
            </div>
            <div className="h-2 bg-zinc-100 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-orange-500 rounded-full progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between text-xs text-zinc-400 font-body">
              <span>Paid: {formatCurrency(invoice.amountPaid)}</span>
              <span>Remaining: {formatCurrency(invoice.balance)}</span>
            </div>
          </div>

          {/* Amount */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-5 animate-fade-up delay-2">
            <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">Amount to Pay (₦)</p>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
              placeholder="0" min={1} max={invoice.balance}
              className="w-full text-3xl font-display font-bold text-black outline-none placeholder-zinc-200
                         border-b-2 border-zinc-100 focus:border-orange-500 pb-2 mb-4 transition-colors bg-transparent" />
            <div className="flex gap-2 flex-wrap">
              {[invoice.balance, Math.ceil(invoice.balance * 0.6), Math.ceil(invoice.balance * 0.5)].map((v, i) => (
                <button key={i} onClick={() => setAmount(String(v))}
                  className="px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs font-display font-semibold
                             hover:border-orange-400 hover:bg-orange-50 transition-all duration-150">
                  {i === 0 ? "Full" : formatCurrency(v)}
                </button>
              ))}
            </div>
          </div>

          {/* Method */}
          <div className="animate-fade-up delay-3">
            <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">Payment Method</p>
            {METHODS.map((m) => (
              <button key={m.id} onClick={() => setMethod(m.id)}
                className={cn("w-full flex items-center gap-4 p-4 rounded-2xl border text-left mb-2 transition-all duration-200",
                  method === m.id ? "border-black bg-black text-white" : "border-zinc-200 bg-white hover:border-zinc-400")}>
                <div>
                  <p className="font-display font-semibold text-sm">{m.label}</p>
                  <p className={cn("text-xs", method === m.id ? "text-white/60" : "text-zinc-400")}>{m.desc}</p>
                </div>
                <div className={cn("ml-auto w-4 h-4 rounded-full border-2 flex items-center justify-center",
                  method === m.id ? "border-orange-500 bg-orange-500" : "border-zinc-300")}>
                  {method === m.id && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </button>
            ))}
          </div>

          <button onClick={() => setStep("confirm")} disabled={!amount || Number(amount) <= 0}
            className="w-full py-4 bg-black text-white font-display font-bold text-base rounded-2xl
                       hover:bg-orange-500 active:scale-[0.98] transition-all duration-200
                       disabled:opacity-40 disabled:cursor-not-allowed animate-fade-up delay-4">
            Proceed — {amount ? formatCurrency(Number(amount)) : "Enter Amount"}
          </button>
        </>)}
      </div>
    </div>
  );
}
