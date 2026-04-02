"use client";

import { useState, useRef } from "react";
import AdminNavbar from "@/components/admin/Navbar";
import Badge from "@/components/ui/Badge";
import { students, invoices, PRIMARY_CLASSES, SECONDARY_CLASSES } from "@/lib/data";
import { cn, sleep } from "@/lib/utils";
import type { Student } from "@/types";

function getStatus(studentId: string) {
  const inv = invoices.find((i) => i.studentId === studentId);
  return inv ? inv.paymentStatus : "unpaid" as const;
}

export default function StudentsPage() {
  const [level,      setLevel]      = useState<"all" | "primary" | "secondary">("all");
  const [cls,        setCls]        = useState("");
  const [search,     setSearch]     = useState("");
  const [detail,     setDetail]     = useState<Student | null>(null);
  const [uploading,  setUploading]  = useState(false);
  const [uploadPct,  setUploadPct]  = useState(0);
  const [uploaded,   setUploaded]   = useState(false);

  const classes = level === "primary" ? PRIMARY_CLASSES : level === "secondary" ? SECONDARY_CLASSES : [...PRIMARY_CLASSES, ...SECONDARY_CLASSES];

  const filtered = students.filter((s) => {
    const lm = level === "all" || s.level === level;
    const cm = !cls   || s.class === cls;
    const sm = !search || `${s.firstName} ${s.lastName} ${s.studentId}`.toLowerCase().includes(search.toLowerCase());
    return lm && cm && sm;
  });

  const detailInv = detail ? invoices.find((i) => i.studentId === detail.id) : null;

  const fakeUpload = async () => {
    setUploading(true); setUploadPct(0); setUploaded(false);
    for (let p = 0; p <= 100; p += 10) {
      await sleep(120);
      setUploadPct(p);
    }
    setUploading(false); setUploaded(true);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <AdminNavbar title="Students" subtitle={`${filtered.length} students`}
        actions={<button onClick={fakeUpload} className="px-4 py-2 bg-black text-white text-sm font-display font-semibold rounded-xl hover:bg-orange-500 transition-colors">Upload CSV</button>}
      />
      <div className="p-6 max-w-7xl mx-auto space-y-5">

        {/* Upload zone */}
        <div className="bg-white border border-zinc-100 rounded-2xl p-5 animate-fade-up">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-display font-bold text-sm">Student roster upload</p>
              <p className="text-xs text-zinc-400 font-body mt-0.5">CSV format: StudentID, FirstName, LastName, Class, DateOfBirth</p>
            </div>
            <button className="text-xs font-display font-semibold text-zinc-500 hover:text-black transition-colors border border-zinc-200 px-3 py-1.5 rounded-lg">
              Download Template
            </button>
          </div>
          {uploading ? (
            <div>
              <div className="flex justify-between text-xs font-body text-zinc-500 mb-1.5"><span>Importing students…</span><span>{uploadPct}%</span></div>
              <div className="h-2 bg-zinc-100 rounded-full overflow-hidden"><div className="h-full bg-orange-500 rounded-full progress-fill" style={{ width: `${uploadPct}%` }} /></div>
            </div>
          ) : uploaded ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-700 font-body flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
              248 students imported successfully.
            </div>
          ) : (
            <div onClick={fakeUpload}
              className="border border-dashed border-zinc-300 rounded-xl p-6 text-center cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-all duration-200">
              <svg className="w-8 h-8 text-zinc-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 16V4m0 0L8 8m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>
              </svg>
              <p className="text-sm font-display font-semibold text-zinc-500">Click to upload CSV</p>
              <p className="text-xs text-zinc-400 font-body mt-1">students_2024.csv · Max 10,000 rows</p>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 animate-fade-up delay-1">
          <div className="flex rounded-xl overflow-hidden border border-zinc-200 bg-white">
            {(["all","primary","secondary"] as const).map((l) => (
              <button key={l} onClick={() => { setLevel(l); setCls(""); }}
                className={cn("px-4 py-2 text-sm font-display font-semibold capitalize transition-all",
                  level === l ? "bg-black text-white" : "text-zinc-500 hover:text-black")}>
                {l === "all" ? "All" : l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            ))}
          </div>
          <select value={cls} onChange={(e) => setCls(e.target.value)}
            className="px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-display font-semibold text-zinc-700 focus:outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer">
            <option value="">All classes</option>
            {classes.map((c) => <option key={c}>{c}</option>)}
          </select>
          <div className="relative flex-1 min-w-[200px]">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or ID…"
              className="w-full pl-9 pr-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>
        </div>

        <div className={cn("grid gap-4", detail ? "lg:grid-cols-3" : "")}>
          <div className={detail ? "lg:col-span-2" : ""}>
            <div className="bg-white border border-zinc-100 rounded-2xl overflow-hidden animate-fade-up delay-2">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-100 bg-zinc-50">
                    {["Student","ID","Class","Level","Fee Status",""].map((h) => (
                      <th key={h} className="px-5 py-3.5 text-left text-[10px] font-display font-semibold uppercase tracking-wider text-zinc-400">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={6} className="px-5 py-10 text-center text-zinc-400 font-body">No students match your filters.</td></tr>
                  ) : filtered.map((s, i) => (
                    <tr key={s.id} className={cn("border-b border-zinc-50 last:border-0 transition-colors", i % 2 === 1 && "bg-zinc-50/50", detail?.id === s.id && "bg-orange-50")}>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center font-display font-bold text-xs flex-shrink-0">{s.avatarInitials}</div>
                          <span className="font-display font-semibold">{s.firstName} {s.lastName}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-400 font-mono text-xs">{s.studentId}</td>
                      <td className="px-5 py-3.5 font-body">{s.class}</td>
                      <td className="px-5 py-3.5"><Badge status={s.level} size="sm" /></td>
                      <td className="px-5 py-3.5"><Badge status={getStatus(s.id)} size="sm" /></td>
                      <td className="px-5 py-3.5">
                        <button onClick={() => setDetail(detail?.id === s.id ? null : s)}
                          className={cn("px-3 py-1.5 text-xs font-display font-semibold rounded-lg transition-all",
                            detail?.id === s.id ? "bg-orange-500 text-white" : "border border-zinc-200 text-zinc-600 hover:border-black hover:text-black")}>
                          {detail?.id === s.id ? "Close" : "View"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {detail && (
            <div className="bg-white border border-zinc-100 rounded-2xl p-5 h-fit sticky top-20 animate-fade-up">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-zinc-100">
                <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center font-display font-bold text-base">{detail.avatarInitials}</div>
                <div>
                  <h3 className="font-display font-bold text-base">{detail.firstName} {detail.lastName}</h3>
                  <p className="text-zinc-400 text-xs font-mono">{detail.studentId}</p>
                  <p className="text-zinc-500 text-xs mt-0.5">{detail.class} · {detail.level}</p>
                </div>
              </div>
              {detailInv ? (
                <div className="space-y-2 mb-4">
                  {[
                    { k: "Invoice", v: detailInv.invoiceNumber },
                    { k: "Term",    v: `${detailInv.term} · ${detailInv.session}` },
                    { k: "Total",   v: `₦${detailInv.totalAmount.toLocaleString()}` },
                    { k: "Paid",    v: `₦${detailInv.amountPaid.toLocaleString()}` },
                    { k: "Balance", v: `₦${detailInv.balance.toLocaleString()}` },
                  ].map(({ k, v }) => (
                    <div key={k} className="flex justify-between text-sm border-b border-zinc-50 pb-2">
                      <span className="text-zinc-400">{k}</span><span className="font-display font-semibold">{v}</span>
                    </div>
                  ))}
                  <div className="pt-1"><Badge status={detailInv.paymentStatus} /></div>
                  <div>
                    <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden mt-2">
                      <div className="h-full bg-orange-500 rounded-full progress-fill"
                        style={{ width: `${Math.round(detailInv.amountPaid/detailInv.totalAmount*100)}%` }} />
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">{Math.round(detailInv.amountPaid/detailInv.totalAmount*100)}% paid</p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-zinc-400 font-body mb-4">No invoice found.</p>
              )}
              <div className="flex gap-2 pt-3 border-t border-zinc-100">
                <button className="flex-1 py-2 bg-black text-white text-xs font-display font-semibold rounded-xl hover:bg-orange-500 transition-colors">Send Reminder</button>
                <button className="flex-1 py-2 border border-zinc-200 text-xs font-display font-semibold rounded-xl hover:border-black transition-colors">View History</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
