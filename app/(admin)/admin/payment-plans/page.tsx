"use client";

import { useState } from "react";
import AdminNavbar from "@/components/admin/Navbar";
import Modal from "@/components/ui/Modal";
import {
  paymentPlans as initialPlans,
  PRIMARY_CLASSES,
  SECONDARY_CLASSES,
  students,
  invoices,
  formatCurrency,
  getPct,
} from "@/lib/data";
import { formatDate, cn, sleep } from "@/lib/utils";
import type { PaymentPlan, StudentClass } from "@/types";

export default function PaymentPlansPage() {
  const [plans, setPlans]       = useState<PaymentPlan[]>(initialPlans);
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState<PaymentPlan | undefined>();
  const [successMsg, setSuccessMsg]   = useState("");

  // Form state
  const [fName,    setFName]    = useState("");
  const [fDesc,    setFDesc]    = useState("");
  const [fInst,    setFInst]    = useState(2);
  const [fThresh,  setFThresh]  = useState(60);
  const [fAll,     setFAll]     = useState(true);
  const [fClasses, setFClasses] = useState<StudentClass[]>([]);
  const [fBusy,    setFBusy]    = useState(false);
  const [fErr,     setFErr]     = useState("");

  const openCreate = () => {
    setEditingPlan(undefined);
    setFName(""); setFDesc(""); setFInst(2); setFThresh(60); setFAll(true); setFClasses([]); setFErr("");
    setShowModal(true);
  };

  const openEdit = (plan: PaymentPlan) => {
    setEditingPlan(plan);
    setFName(plan.name);
    setFDesc(plan.description);
    setFInst(plan.installments);
    setFThresh(plan.minPercentageForExam);
    setFAll(plan.appliesTo === "all");
    setFClasses(plan.appliesTo === "all" ? [] : plan.appliesTo as StudentClass[]);
    setFErr("");
    setShowModal(true);
  };

  const toggleClass = (cls: StudentClass) =>
    setFClasses((prev) =>
      prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls]
    );

  const handleSave = async () => {
    if (!fName.trim()) { setFErr("Plan name is required."); return; }
    setFErr(""); setFBusy(true);
    await sleep(800);
    setFBusy(false);

    const data: Omit<PaymentPlan, "id" | "createdAt"> = {
      schoolId: "SCH-NG-0001",
      name: fName.trim(),
      description: fDesc.trim() || fName.trim(),
      installments: fInst,
      minPercentageForExam: fThresh,
      appliesTo: fAll ? "all" : fClasses,
      allowPartialPayment: true,
    };

    if (editingPlan) {
      setPlans((ps) => ps.map((p) => p.id === editingPlan.id ? { ...p, ...data } : p));
      setSuccessMsg("Plan updated successfully.");
    } else {
      setPlans((ps) => [...ps, { ...data, id: `pp${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) }]);
      setSuccessMsg("Payment plan created.");
    }
    setShowModal(false);
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const handleDelete = (id: string) => {
    setPlans((ps) => ps.filter((p) => p.id !== id));
    setSuccessMsg("Plan deleted.");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  // Students on installment plans
  const installmentStudents = students.filter((s) => {
    const inv = invoices.find((i) => i.studentId === s.id);
    return inv && inv.paymentPlanId && inv.paymentPlanId !== "pp1" && inv.balance > 0;
  });

  // Installment preview
  const installmentExample = 60000;
  const each = Math.round(installmentExample / fInst);

  return (
    <div className="min-h-screen bg-zinc-50">
      <AdminNavbar
        title="Payment Plans"
        subtitle="Configure installment rules and exam eligibility thresholds"
        actions={
          <button onClick={openCreate}
            className="px-4 py-2 bg-black text-white text-sm font-display font-semibold rounded-xl
                       hover:bg-orange-500 transition-colors duration-200">
            + New Plan
          </button>
        }
      />

      {/* Create/Edit Modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editingPlan ? "Edit Payment Plan" : "Create Payment Plan"}
        width="max-w-lg"
      >
        {fErr && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 mb-4">
            <p className="text-orange-600 text-sm font-body">{fErr}</p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Plan Name</label>
            <input type="text" value={fName} onChange={(e) => setFName(e.target.value)}
              placeholder="e.g. 2-Installment Plan"
              className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body
                         focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white" />
          </div>

          <div>
            <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Description</label>
            <textarea value={fDesc} onChange={(e) => setFDesc(e.target.value)}
              placeholder="Describe this payment policy…" rows={2}
              className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body
                         focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                Installments
              </label>
              <select value={fInst} onChange={(e) => setFInst(Number(e.target.value))}
                className="w-full px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-body
                           focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white">
                <option value={1}>1 — Full payment</option>
                <option value={2}>2 installments</option>
                <option value={3}>3 installments</option>
                <option value={4}>4 installments</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">
                Exam threshold — <span className="text-orange-500">{fThresh}%</span>
              </label>
              <input type="range" min={0} max={100} step={5} value={fThresh}
                onChange={(e) => setFThresh(Number(e.target.value))}
                className="w-full accent-orange-500 mt-1" />
              <div className="flex justify-between text-[10px] text-zinc-400 font-body mt-0.5">
                <span>0%</span><span>50%</span><span>100%</span>
              </div>
            </div>
          </div>

          {/* Schedule preview */}
          <div className="bg-zinc-50 rounded-xl p-3">
            <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-2">
              Schedule preview — ₦60,000 total
            </p>
            <div className="space-y-1.5">
              {Array.from({ length: fInst }, (_, i) => {
                const amt = i === fInst - 1 ? installmentExample - each * (fInst - 1) : each;
                const months = ["Sep", "Oct", "Nov", "Dec"];
                return (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-zinc-500 font-body">Installment {i + 1} — {months[i]}</span>
                    <span className="font-display font-semibold">{formatCurrency(amt)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Applies to */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider">Applies to</label>
              <button onClick={() => setFAll(!fAll)}
                className={cn("text-xs font-display font-semibold px-3 py-1 rounded-lg transition-all",
                  fAll ? "bg-black text-white" : "border border-zinc-200 text-zinc-500 hover:border-black")}>
                {fAll ? "✓ All Classes" : "Select classes"}
              </button>
            </div>
            {!fAll && (
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-zinc-400 font-body mb-2">Primary</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PRIMARY_CLASSES.map((cls) => (
                      <button key={cls} onClick={() => toggleClass(cls as StudentClass)}
                        className={cn("px-2.5 py-1 rounded-lg text-xs font-display font-semibold transition-all",
                          fClasses.includes(cls as StudentClass)
                            ? "bg-black text-white" : "border border-zinc-200 text-zinc-500 hover:border-zinc-400")}>
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-zinc-400 font-body mb-2">Secondary</p>
                  <div className="flex flex-wrap gap-1.5">
                    {SECONDARY_CLASSES.map((cls) => (
                      <button key={cls} onClick={() => toggleClass(cls as StudentClass)}
                        className={cn("px-2.5 py-1 rounded-lg text-xs font-display font-semibold transition-all",
                          fClasses.includes(cls as StudentClass)
                            ? "bg-black text-white" : "border border-zinc-200 text-zinc-500 hover:border-zinc-400")}>
                        {cls}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3 mt-5 pt-4 border-t border-zinc-100">
          <button onClick={() => setShowModal(false)}
            className="flex-1 py-2.5 border border-zinc-200 font-display font-semibold rounded-xl text-sm hover:border-black transition-all">
            Cancel
          </button>
          <button onClick={handleSave} disabled={fBusy}
            className="flex-1 py-2.5 bg-black text-white font-display font-semibold rounded-xl text-sm
                       hover:bg-orange-500 transition-all disabled:opacity-50">
            {fBusy ? "Saving…" : editingPlan ? "Save Changes" : "Create Plan"}
          </button>
        </div>
      </Modal>

      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Success banner */}
        {successMsg && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 animate-fade-up">
            <p className="text-green-700 text-sm font-body">{successMsg}</p>
          </div>
        )}

        {/* Info banner */}
        <div className="bg-black text-white rounded-2xl p-5 flex items-start gap-4 animate-fade-up">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="font-display font-bold text-sm mb-1">How payment plans work</p>
            <p className="text-white/55 text-xs font-body leading-relaxed">
              Plans define how students pay their fees. The exam threshold is the minimum percentage a student must pay to
              sit end-of-term exams. Attach a plan when creating an invoice — students on installment plans see their
              remaining balance and schedule on their dashboard.
            </p>
          </div>
        </div>

        {/* Plans grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {plans.map((plan, i) => {
            const classes = Array.isArray(plan.appliesTo)
              ? plan.appliesTo.join(", ")
              : "All Classes";
            return (
              <div key={plan.id}
                className={cn(
                  "bg-white border border-zinc-100 rounded-2xl overflow-hidden animate-fade-up",
                  `delay-${i + 1}`,
                  "hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
                )}>
                {/* Top orange bar */}
                <div className="h-1 bg-orange-500" />
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display font-bold text-[15px] leading-tight flex-1 pr-3">{plan.name}</h3>
                    <div className="w-11 h-11 bg-orange-500 text-white rounded-xl flex items-center justify-center font-display font-bold text-base flex-shrink-0">
                      {plan.installments}x
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 font-body leading-relaxed mb-4">{plan.description}</p>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-zinc-50 rounded-xl p-3">
                      <p className="text-[9px] font-display font-semibold uppercase tracking-wider text-zinc-400 mb-1">Installments</p>
                      <p className="font-display font-bold text-sm">{plan.installments}</p>
                    </div>
                    <div className="bg-zinc-50 rounded-xl p-3">
                      <p className="text-[9px] font-display font-semibold uppercase tracking-wider text-zinc-400 mb-1">Exam threshold</p>
                      <p className="font-display font-bold text-sm">{plan.minPercentageForExam}%</p>
                    </div>
                  </div>

                  {/* Threshold bar */}
                  <div className="mb-4">
                    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 rounded-full progress-fill"
                        style={{ width: `${plan.minPercentageForExam}%` }} />
                    </div>
                    <p className="text-[10px] text-zinc-400 font-body mt-1">
                      Must pay {plan.minPercentageForExam}% to sit exams
                    </p>
                  </div>

                  {/* Classes */}
                  <div className="mb-4">
                    <p className="text-[9px] font-display font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">Applies to</p>
                    <div className="flex flex-wrap gap-1">
                      {plan.appliesTo === "all" ? (
                        <span className="px-2 py-0.5 bg-black text-white text-[10px] font-display font-semibold rounded-lg">All Classes</span>
                      ) : (
                        (plan.appliesTo as string[]).map((cls) => (
                          <span key={cls} className="px-2 py-0.5 bg-zinc-100 text-zinc-600 text-[10px] font-display font-semibold rounded-lg">{cls}</span>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-zinc-50">
                    <span className="text-[10px] text-zinc-400 font-body">Created {formatDate(plan.createdAt)}</span>
                    <div className="flex gap-2">
                      <button onClick={() => openEdit(plan)}
                        className="px-3 py-1.5 border border-zinc-200 text-xs font-display font-semibold rounded-lg
                                   hover:border-black hover:text-black transition-all">Edit</button>
                      <button onClick={() => handleDelete(plan.id)}
                        className="px-3 py-1.5 border border-orange-200 text-orange-500 text-xs font-display font-semibold rounded-lg
                                   hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add new card */}
          <button onClick={openCreate}
            className="bg-white border-2 border-dashed border-zinc-200 rounded-2xl p-5 flex flex-col
                       items-center justify-center text-center min-h-[260px]
                       hover:border-orange-400 hover:bg-orange-50 transition-all duration-200 animate-fade-up">
            <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center mb-3">
              <svg className="w-5 h-5 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="font-display font-bold text-zinc-500 text-sm">Create New Plan</p>
            <p className="text-xs text-zinc-400 font-body mt-1">Define a custom payment policy</p>
          </button>
        </div>

        {/* Installment tracker */}
        <div className="bg-white border border-zinc-100 rounded-2xl animate-fade-up">
          <div className="px-6 py-4 border-b border-zinc-50">
            <h2 className="font-display font-bold text-base">Students on installment plans</h2>
            <p className="text-xs text-zinc-400 font-body mt-0.5">Live progress · outstanding balances</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-50 bg-zinc-50">
                  {["Student","Class","Plan","Installment","Paid","Remaining","Progress","Exam Eligible"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-display font-semibold uppercase tracking-wider text-zinc-400 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {installmentStudents.length === 0 ? (
                  <tr><td colSpan={8} className="px-5 py-8 text-center text-zinc-400 font-body">No students on installment plans.</td></tr>
                ) : installmentStudents.map((s, i) => {
                  const inv = invoices.find((inv) => inv.studentId === s.id)!;
                  const pct = getPct(inv.amountPaid, inv.totalAmount);
                  const parts = plans.find((p) => p.id === inv.paymentPlanId)?.installments ?? 2;
                  const thresh = plans.find((p) => p.id === inv.paymentPlanId)?.minPercentageForExam ?? 60;
                  const eligible = pct >= thresh;
                  const paidInst = Math.min(Math.ceil(inv.amountPaid / (inv.totalAmount / parts)), parts);

                  return (
                    <tr key={s.id} className={cn("border-b border-zinc-50 last:border-0", i % 2 === 1 && "bg-zinc-50/50")}>
                      <td className="px-5 py-3.5 font-display font-semibold">{s.firstName} {s.lastName}</td>
                      <td className="px-5 py-3.5 text-zinc-500">{s.class}</td>
                      <td className="px-5 py-3.5 text-xs text-zinc-400">{inv.paymentPlanName}</td>
                      <td className="px-5 py-3.5 text-sm font-body">{paidInst} of {parts}</td>
                      <td className="px-5 py-3.5 font-display font-semibold">{formatCurrency(inv.amountPaid)}</td>
                      <td className="px-5 py-3.5 font-display font-semibold text-orange-500">{formatCurrency(inv.balance)}</td>
                      <td className="px-5 py-3.5 w-28">
                        <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden mb-1">
                          <div className={cn("h-full rounded-full progress-fill", eligible ? "bg-black" : "bg-orange-500")}
                            style={{ width: `${pct}%` }} />
                        </div>
                        <p className="text-[10px] text-zinc-400">{pct}%</p>
                      </td>
                      <td className="px-5 py-3.5">
                        {eligible
                          ? <span className="text-[10px] font-display font-semibold bg-black text-white px-2 py-1 rounded-full">Yes</span>
                          : <span className="text-[10px] font-display font-semibold bg-orange-100 text-orange-700 px-2 py-1 rounded-full">No</span>}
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
