"use client";

import AdminNavbar from "@/components/admin/Navbar";
import StatCard from "@/components/ui/StatCard";
import Badge from "@/components/ui/Badge";
import { adminStats, invoices, formatCurrency } from "@/lib/data";
import { formatCurrencyShort, cn } from "@/lib/utils";

const revenueTotal = adminStats.totalRevenue + adminStats.totalOutstanding;
const revenuePct   = Math.round((adminStats.totalRevenue / revenueTotal) * 100);

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <AdminNavbar title="Dashboard" subtitle="2024/2025 · First Term · Greenfield Academy"
        actions={
          <button className="px-4 py-2 bg-black text-white text-sm font-display font-semibold rounded-xl hover:bg-orange-500 transition-colors">
            Export Report
          </button>
        }
      />
      <div className="p-6 max-w-6xl mx-auto space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Students" value={adminStats.totalStudents} sub={`${adminStats.primaryCount} primary · ${adminStats.secondaryCount} secondary`} delay="delay-1" />
          <StatCard label="Fully Paid"     value={adminStats.totalPaid}     sub={`${Math.round(adminStats.totalPaid/adminStats.totalStudents*100)}% of students`} delay="delay-2" />
          <StatCard label="Installment"    value={adminStats.installmentCount} sub="Partial plans active" delay="delay-3" accent />
          <StatCard label="No Payment"     value={adminStats.totalUnpaid}   sub="Outstanding balances"  delay="delay-4" accent />
        </div>

        <div className="grid lg:grid-cols-3 gap-5 animate-fade-up delay-2">
          {/* Revenue */}
          <div className="lg:col-span-2 bg-white border border-zinc-100 rounded-2xl p-6">
            <div className="flex items-start justify-between mb-5">
              <div>
                <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-1">Revenue vs Outstanding</p>
                <p className="font-display font-bold text-2xl">{formatCurrency(adminStats.totalRevenue)}</p>
                <p className="text-sm text-zinc-400 font-body">collected this term</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-orange-400 mb-1">Outstanding</p>
                <p className="font-display font-bold text-xl text-orange-600">{formatCurrency(adminStats.totalOutstanding)}</p>
              </div>
            </div>
            <div className="h-3 bg-zinc-100 rounded-full overflow-hidden flex mb-3">
              <div className="h-full bg-black rounded-l-full progress-fill" style={{ width: `${revenuePct}%` }} />
              <div className="h-full bg-orange-400" style={{ width: `${100 - revenuePct}%` }} />
            </div>
            <div className="flex gap-5 text-xs font-body">
              <span className="flex items-center gap-1.5 text-zinc-500">
                <span className="w-2.5 h-2.5 rounded-sm bg-black inline-block" />Collected ({revenuePct}%)
              </span>
              <span className="flex items-center gap-1.5 text-zinc-500">
                <span className="w-2.5 h-2.5 rounded-sm bg-orange-400 inline-block" />Outstanding ({100 - revenuePct}%)
              </span>
            </div>
          </div>

          {/* Split */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-6">
            <p className="text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 mb-5">Students by level</p>
            {[
              { label: "Primary",   count: adminStats.primaryCount,   color: "bg-black" },
              { label: "Secondary", count: adminStats.secondaryCount, color: "bg-orange-500" },
            ].map((item) => {
              const pct = Math.round(item.count / adminStats.totalStudents * 100);
              return (
                <div key={item.label} className="mb-4">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-display font-semibold">{item.label}</span>
                    <span className="font-display font-bold">{item.count}</span>
                  </div>
                  <div className="h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full progress-fill", item.color)} style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 font-body">{pct}% of total</p>
                </div>
              );
            })}
            <div className="border-t border-zinc-50 pt-3 space-y-2 mt-2">
              {[
                { label: "Paid",    count: adminStats.totalPaid,        color: "bg-black" },
                { label: "Partial", count: adminStats.installmentCount, color: "bg-orange-500" },
                { label: "Unpaid",  count: adminStats.totalUnpaid,      color: "bg-zinc-200" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-zinc-500 font-body">
                    <span className={cn("w-2 h-2 rounded-full", item.color)} />{item.label}
                  </span>
                  <span className="font-display font-semibold">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent invoices */}
        <div className="bg-white border border-zinc-100 rounded-2xl animate-fade-up delay-3">
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-50">
            <p className="font-display font-bold text-base">Recent Invoices</p>
            <a href="/admin/invoices" className="text-xs font-display font-semibold text-orange-500 hover:text-black transition-colors">View All →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-50">
                  {["Invoice","Student","Class","Total","Paid","Status"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-[10px] font-display font-semibold uppercase tracking-wider text-zinc-400">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invoices.slice(0, 5).map((inv, i) => (
                  <tr key={inv.id} className={cn("border-b border-zinc-50 last:border-0", i % 2 === 1 && "bg-zinc-50/50")}>
                    <td className="px-5 py-3.5 font-display font-semibold text-xs">{inv.invoiceNumber}</td>
                    <td className="px-5 py-3.5 font-body">{inv.studentName}</td>
                    <td className="px-5 py-3.5 text-zinc-500">{inv.class}</td>
                    <td className="px-5 py-3.5 font-display font-semibold">{formatCurrency(inv.totalAmount)}</td>
                    <td className="px-5 py-3.5 font-display font-semibold text-orange-600">{formatCurrency(inv.amountPaid)}</td>
                    <td className="px-5 py-3.5"><Badge status={inv.paymentStatus} size="sm" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
