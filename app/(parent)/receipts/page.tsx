"use client";

import { useState } from "react";
import ParentNavbar from "@/components/parent/Navbar";
import Receipt from "@/components/shared/Receipt";
import InstallmentTracker from "@/components/shared/InstallmentTracker";
import {
  students, getStudentInvoices, installmentSchedules,
  getSchoolById,
} from "@/lib/data";

const STUDENT    = students[0]; // Chidi Okafor
const SCHOOL_ID  = "SCH-NG-0001";

export default function ReceiptsPage() {
  const invoices = getStudentInvoices(STUDENT.id);
  const school   = getSchoolById(SCHOOL_ID)!;
  const [activeInvId, setActiveInvId] = useState(invoices[0]?.id ?? "");

  const activeInv     = invoices.find((i) => i.id === activeInvId);
  const schedules     = activeInvId ? (installmentSchedules[activeInvId] ?? []) : [];
  const hasInstallment = schedules.length > 0;

  return (
    <div className="min-h-screen bg-zinc-50">
      <ParentNavbar title="Receipts" subtitle="View, print and track your installment progress" />
      <div className="p-6 max-w-5xl mx-auto">

        {/* Invoice selector tabs */}
        <div className="flex gap-2 flex-wrap mb-6 animate-fade-up">
          {invoices.map((inv) => (
            <button key={inv.id} onClick={() => setActiveInvId(inv.id)}
              className={`px-4 py-2 rounded-xl text-sm font-display font-semibold transition-all duration-150 ${
                activeInvId === inv.id ? "bg-black text-white" : "bg-white border border-zinc-200 text-zinc-500 hover:border-zinc-400"
              }`}>
              {inv.invoiceNumber} · {inv.term}
            </button>
          ))}
        </div>

        <div className={`grid gap-6 ${hasInstallment ? "lg:grid-cols-2" : "lg:grid-cols-1 max-w-2xl"}`}>
          {/* Receipt */}
          {activeInv && (
            <div className="animate-fade-up delay-1">
              <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                Official Receipt
              </p>
              <Receipt
                invoice={activeInv}
                student={STUDENT}
                school={school}
                onPrint={() => window.print()}
              />
            </div>
          )}

          {/* Installment tracker */}
          {hasInstallment && activeInv && (
            <div className="animate-fade-up delay-2">
              <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-3">
                Installment Tracker
              </p>
              <InstallmentTracker
                invoice={activeInv}
                schedules={schedules}
                examThreshold={60}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
