"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import Logo from "@/components/shared/Logo";

const NAV = [
  { href: "/admin/dashboard",     label: "Dashboard",
    icon: <><rect x="3" y="3" width="7" height="7" rx="1" strokeWidth={1.8}/><rect x="14" y="3" width="7" height="7" rx="1" strokeWidth={1.8}/><rect x="3" y="14" width="7" height="7" rx="1" strokeWidth={1.8}/><rect x="14" y="14" width="7" height="7" rx="1" strokeWidth={1.8}/></> },
  { href: "/admin/students",      label: "Students",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /> },
  { href: "/admin/invoices",      label: "Invoices",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /> },
  { href: "/admin/payment-plans", label: "Payment Plans",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /> },
  { href: "/admin/receipts",      label: "Receipts",
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 min-h-screen bg-black flex flex-col fixed left-0 top-0 z-30">
      {/* Logo + school bar */}
      <div className="px-5 py-5 border-b border-white/10">
        <Logo dark size="sm" />
        <p className="text-[9px] text-white/30 font-display font-semibold uppercase tracking-widest mt-2">
          Admin Console
        </p>
        {user?.schoolName && (
          <div className="mt-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
            <p className="text-[10px] text-white/60 font-body truncate">{user.schoolName}</p>
          </div>
        )}
        {user?.schoolId && (
          <p className="text-[9px] text-white/25 font-mono mt-0.5">{user.schoolId}</p>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all duration-150",
                active ? "bg-orange-500 text-white" : "text-white/50 hover:text-white hover:bg-white/5",
              )}>
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {item.icon}
              </svg>
              {item.label}
              {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70" />}
            </Link>
          );
        })}
      </nav>

      {/* School stats bar */}
      <div className="mx-3 mb-3 bg-white/5 rounded-xl px-3 py-2.5 space-y-1.5">
        <p className="text-[9px] font-display font-semibold uppercase tracking-widest text-white/30">Quick stats</p>
        {[
          { label: "Students", value: "248" },
          { label: "Collected", value: "₦8.4M" },
          { label: "Outstanding", value: "₦3.2M" },
        ].map((s) => (
          <div key={s.label} className="flex justify-between items-center">
            <span className="text-[10px] text-white/40 font-body">{s.label}</span>
            <span className="text-[10px] text-white/70 font-display font-semibold">{s.value}</span>
          </div>
        ))}
      </div>

      {/* User */}
      <div className="px-3 pb-4 border-t border-white/10 pt-3">
        <div className="flex items-center gap-3 px-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-display font-bold text-white">AD</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-display font-semibold text-white truncate">{user?.name ?? "Admin"}</p>
            <p className="text-[10px] text-white/40 font-body">Bursar</p>
          </div>
        </div>
        <button onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-white/40
                     hover:text-white hover:bg-white/5 rounded-xl transition-all duration-150 font-body">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
