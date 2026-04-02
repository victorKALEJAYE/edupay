"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { schools } from "@/lib/data";
import Logo from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const { login, selectSchool, selectedSchoolId } = useAuth();
  const router = useRouter();

  const [step, setStep]         = useState<"school" | "login">("school");
  const [schoolSearch, setSchoolSearch] = useState("");
  const [chosenSchoolId, setChosenSchoolId] = useState(selectedSchoolId ?? "");
  const [studentId, setStudentId] = useState("SCH/2024/001");
  const [password, setPassword]   = useState("parent123");
  const [error, setError]         = useState("");
  const [busy, setBusy]           = useState(false);

  const filteredSchools = schools.filter((s) =>
    !schoolSearch || s.name.toLowerCase().includes(schoolSearch.toLowerCase()) ||
    s.id.toLowerCase().includes(schoolSearch.toLowerCase())
  );

  const chosenSchool = schools.find((s) => s.id === chosenSchoolId);

  const goToLogin = () => {
    if (!chosenSchoolId) { setError("Please select a school."); return; }
    selectSchool(chosenSchoolId);
    setError("");
    setStep("login");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setBusy(true);
    const ok = await login("parent", studentId, password);
    if (ok) router.push("/dashboard");
    else setError("Invalid credentials. Demo: SCH/2024/001 / parent123");
    setBusy(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[42%] bg-black flex-col justify-between p-10 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-orange-500/8" />
        <div className="absolute -bottom-14 -left-14 w-44 h-44 rounded-full bg-orange-500/5" />
        <Logo dark size="md" />
        <div className="relative z-10">
          <div className="w-8 h-1 bg-orange-500 rounded mb-4" />
          <h2 className="font-display font-bold text-4xl text-white leading-[1.15] mb-5">
            School fees,<br />finally simple.
          </h2>
          <p className="text-white/45 text-sm leading-relaxed mb-8 font-body">
            Track payments, view invoices, and stay on top of your children's fee status — across any school on EduPay.
          </p>
          {[
            "Real-time payment tracking",
            "Exam eligibility at a glance",
            "Installment plan management",
            "Instant receipt downloads",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 mb-3">
              <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-white/60 text-sm font-body">{item}</span>
            </div>
          ))}
        </div>
        <p className="text-white/15 text-xs font-body relative z-10">© 2024 EduPay · Multi-School Platform</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Logo size="sm" /></div>

          {step === "school" && (
            <div className="animate-fade-up">
              <span className="inline-block text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 bg-zinc-100 rounded-full px-3 py-1 mb-4">
                Step 1 of 2 — Select school
              </span>
              <h1 className="font-display font-bold text-3xl text-black mb-1">Which school?</h1>
              <p className="text-zinc-500 text-sm font-body mb-6">Search by school name or enter the unique School ID given to you.</p>

              {/* Search */}
              <input
                type="text"
                value={schoolSearch}
                onChange={(e) => setSchoolSearch(e.target.value)}
                placeholder="Search school name or School ID…"
                className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body mb-3
                           focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
              />

              {/* School grid */}
              <div className="grid grid-cols-2 gap-2 mb-4 max-h-64 overflow-y-auto">
                {filteredSchools.map((school) => (
                  <button
                    key={school.id}
                    onClick={() => { setChosenSchoolId(school.id); setError(""); }}
                    className={cn(
                      "text-left p-3 rounded-xl border transition-all duration-150",
                      chosenSchoolId === school.id
                        ? "border-black bg-black"
                        : "border-zinc-200 bg-white hover:border-zinc-400",
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-xs mb-2",
                      chosenSchoolId === school.id ? "bg-orange-500 text-white" : "bg-zinc-100 text-zinc-600",
                    )}>
                      {school.name.slice(0, 2).toUpperCase()}
                    </div>
                    <p className={cn("font-display font-semibold text-xs leading-tight",
                      chosenSchoolId === school.id ? "text-white" : "text-black")}>
                      {school.name}
                    </p>
                    <p className={cn("text-[10px] mt-0.5",
                      chosenSchoolId === school.id ? "text-white/50" : "text-zinc-400")}>
                      {school.state} · {school.type}
                    </p>
                    <p className={cn("text-[9px] font-mono mt-1",
                      chosenSchoolId === school.id ? "text-white/30" : "text-zinc-300")}>
                      {school.id}
                    </p>
                  </button>
                ))}
              </div>

              {error && <p className="text-orange-600 text-sm font-body mb-3">{error}</p>}

              <button
                onClick={goToLogin}
                className="w-full py-3 bg-black text-white font-display font-bold rounded-xl
                           hover:bg-orange-500 active:scale-[0.98] transition-all duration-200"
              >
                Continue →
              </button>

              <p className="text-center text-sm text-zinc-400 mt-5 font-body">
                Admin?{" "}
                <Link href="/admin/login" className="text-black font-display font-semibold hover:text-orange-500 transition-colors">
                  Admin login →
                </Link>
              </p>
            </div>
          )}

          {step === "login" && (
            <div className="animate-fade-up">
              <button onClick={() => setStep("school")}
                className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-black font-body mb-4 transition-colors">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Change school
              </button>

              {/* Selected school pill */}
              {chosenSchool && (
                <div className="flex items-center gap-2.5 bg-zinc-50 border border-zinc-200 rounded-xl p-3 mb-5">
                  <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xs font-display font-bold text-white">
                      {chosenSchool.name.slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-black">{chosenSchool.name}</p>
                    <p className="text-[10px] text-zinc-400 font-mono">{chosenSchool.id}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    <span className="text-[10px] text-orange-500 font-display font-semibold">Selected</span>
                  </div>
                </div>
              )}

              <span className="inline-block text-[10px] font-display font-semibold uppercase tracking-widest text-zinc-400 bg-zinc-100 rounded-full px-3 py-1 mb-4">
                Step 2 of 2 — Sign in
              </span>
              <h1 className="font-display font-bold text-3xl text-black mb-1">Welcome back</h1>
              <p className="text-zinc-500 text-sm font-body mb-6">Sign in with your Student ID or parent email.</p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Student ID or Email</label>
                  <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)}
                    placeholder="SCH/2024/001"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body
                               focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Password</label>
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body
                               focus:outline-none focus:ring-2 focus:ring-orange-500 transition" required />
                </div>
                {error && <p className="text-orange-600 text-sm font-body">{error}</p>}
                <button type="submit" disabled={busy}
                  className="w-full py-3 bg-black text-white font-display font-bold rounded-xl
                             hover:bg-orange-500 active:scale-[0.98] transition-all duration-200 disabled:opacity-50">
                  {busy ? "Signing in…" : "Sign In"}
                </button>
              </form>

              <div className="mt-5 p-3 bg-zinc-50 border border-zinc-100 rounded-xl">
                <p className="text-xs font-body text-zinc-400">Demo: <strong className="text-zinc-700">SCH/2024/001</strong> / <strong className="text-zinc-700">parent123</strong></p>
              </div>
              <p className="text-center text-sm text-zinc-400 mt-5 font-body">
                No account?{" "}
                <Link href="/register" className="text-black font-display font-semibold hover:text-orange-500 transition-colors">
                  Register →
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
