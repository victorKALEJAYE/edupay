"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ParentNavbar from "@/components/parent/Navbar";
import FeeCard from "@/components/shared/FeeCard";
import StatCard from "@/components/ui/StatCard";
import { students, getStudentInvoices, formatCurrency, getPct } from "@/lib/data";
import { cn } from "@/lib/utils";

const MY_STUDENTS = [students[0], students[3]]; // Chidi + Ngozi

export default function ParentDashboard() {
  const router = useRouter();
  const [activeId, setActiveId] = useState(MY_STUDENTS[0].id);

  const active   = MY_STUDENTS.find((s) => s.id === activeId)!;
  const invoices = getStudentInvoices(active.id);
  const current  = invoices[0];
  const pct      = current ? getPct(current.amountPaid, current.totalAmount) : 0;
  const eligible = pct >= 60;

  return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Dashboard" subtitle="Welcome back, Emmanuel"
        actions={<span className="text-xs text-zinc-400 font-body">First Term · 2024/2025</span>}
      />
      <div className="p-6 max-w-5xl mx-auto space-y-6">

        {/* Student tabs */}
        <div>
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">Select child</p>
          <div className="flex gap-3 flex-wrap">
            {MY_STUDENTS.map((s) => (
              <button key={s.id} onClick={() => setActiveId(s.id)}
                className={cn("flex items-center gap-3 px-4 py-3 rounded-2xl border text-left transition-all duration-200",
                  activeId === s.id ? "bg-black text-white border-black" : "bg-white border-zinc-200 hover:border-zinc-400")}>
                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-sm flex-shrink-0",
                  activeId === s.id ? "bg-orange-500 text-white" : "bg-zinc-100 text-zinc-600")}>
                  {s.avatarInitials}
                </div>
                <div>
                  <p className="text-sm font-display font-semibold leading-tight">{s.firstName} {s.lastName}</p>
                  <p className={cn("text-xs", activeId === s.id ? "text-white/60" : "text-zinc-400")}>{s.class} · {s.studentId}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Eligibility banner */}
        <div className={cn("rounded-2xl p-5 flex items-center justify-between animate-fade-up",
          eligible ? "bg-black text-white" : "bg-orange-500 text-white")}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl">
              {eligible ? "🎓" : "⚠️"}
            </div>
            <div>
              <p className="font-display font-bold text-base">
                {eligible ? "Exam Eligible" : "Not Yet Eligible for Exams"}
              </p>
              <p className="text-white/70 text-sm font-body mt-0.5">
                {eligible
                  ? `${active.firstName} has paid ${pct}% — cleared for examinations.`
                  : `${pct}% paid. At least 60% required for exam eligibility.`}
              </p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <p className="font-display font-bold text-2xl">{pct}%</p>
            <p className="text-white/60 text-xs">Paid</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total Fees"     value={current ? formatCurrency(current.totalAmount) : "—"} delay="delay-1" />
          <StatCard label="Amount Paid"    value={current ? formatCurrency(current.amountPaid)  : "—"} delay="delay-2" />
          <StatCard label="Balance Due"    value={current ? formatCurrency(current.balance)     : "—"} delay="delay-3" accent />
          <StatCard label="Payment Status" value={current?.paymentStatus.toUpperCase() ?? "—"}          delay="delay-4" />
        </div>

        {/* Current invoice */}
        {current && (
          <div className="animate-fade-up delay-3">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400">Current Term Invoice</p>
              <button onClick={() => router.push("/invoices")}
                className="text-xs font-display font-semibold text-orange-500 hover:text-black transition-colors">
                View All →
              </button>
            </div>
            <FeeCard invoice={current} onPay={() => router.push("/payments")} />
          </div>
        )}

        {/* Quick actions */}
        <div className="animate-fade-up delay-4">
          <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">Quick Actions</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Make Payment",     icon: "💳", href: "/payments" },
              { label: "View Invoices",    icon: "🧾", href: "/invoices" },
              { label: "Print Receipt",    icon: "🖨️", href: "/receipts" },
              { label: "Payment History",  icon: "🕐", href: "/history"  },
            ].map((a) => (
              <button key={a.label} onClick={() => router.push(a.href)}
                className="bg-white border border-zinc-200 rounded-2xl p-4 text-left
                           hover:border-orange-300 hover:bg-orange-50 transition-all duration-200 active:scale-[0.97]">
                <span className="text-2xl block mb-2">{a.icon}</span>
                <p className="text-sm font-display font-semibold text-black leading-tight">{a.label}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
