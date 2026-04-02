"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import Logo from "@/components/shared/Logo";

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router    = useRouter();
  const [email, setEmail] = useState("admin@school.ng");
  const [pw, setPw]       = useState("admin123");
  const [error, setError] = useState("");
  const [busy, setBusy]   = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setBusy(true);
    const ok = await login("admin", email, pw);
    if (ok) router.push("/admin/dashboard");
    else setError("Invalid credentials. Demo: admin@school.ng / admin123");
    setBusy(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[42%] bg-black flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-orange-500/8" />
        <Logo dark size="sm" />
        <div className="relative z-10">
          <div className="inline-block bg-orange-500/20 text-orange-400 text-xs font-display font-semibold uppercase tracking-wider rounded-full px-3 py-1 mb-5">
            School Admin
          </div>
          <h2 className="font-display font-bold text-4xl text-white leading-[1.15] mb-5">
            Full control.<br />Full visibility.
          </h2>
          <p className="text-white/40 text-sm font-body leading-relaxed mb-8">
            Manage students, track all payments, send invoices, and configure payment plans for your school.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Students", value: "248" },
              { label: "Collected", value: "₦8.4M" },
              { label: "Paid", value: "57%" },
              { label: "Active plans", value: "3" },
            ].map((s) => (
              <div key={s.label} className="bg-white/5 rounded-xl p-3">
                <p className="text-[10px] text-white/30 font-display font-semibold uppercase tracking-wider mb-1">{s.label}</p>
                <p className="font-display font-bold text-lg text-white">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="text-white/15 text-xs font-body relative z-10">© 2024 EduPay · Multi-School Platform</p>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Logo size="sm" /></div>
          <div className="inline-block text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 bg-zinc-100 rounded-full px-3 py-1 mb-5">
            Administrator
          </div>
          <h1 className="font-display font-bold text-3xl text-black mb-1">Admin Sign In</h1>
          <p className="text-zinc-500 text-sm font-body mb-6">Access your school's management console.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Admin Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@school.ng"
                className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
            </div>
            <div>
              <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Password</label>
              <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••"
                className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
            </div>
            {error && <p className="text-orange-600 text-sm font-body">{error}</p>}
            <button type="submit" disabled={busy}
              className="w-full py-3 bg-black text-white font-display font-bold rounded-xl hover:bg-orange-500 active:scale-[0.98] transition-all duration-200 disabled:opacity-50">
              {busy ? "Signing in…" : "Sign In as Admin"}
            </button>
          </form>

          <div className="mt-5 p-3 bg-zinc-50 border border-zinc-100 rounded-xl">
            <p className="text-xs text-zinc-400 font-body">Demo: <strong className="text-zinc-700">admin@school.ng</strong> / <strong className="text-zinc-700">admin123</strong></p>
          </div>
          <p className="text-center text-sm text-zinc-400 mt-5 font-body">
            Parent or student?{" "}
            <Link href="/login" className="text-black font-display font-semibold hover:text-orange-500 transition-colors">
              Parent login →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
