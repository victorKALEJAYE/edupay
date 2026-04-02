"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { schools, verifyStudent } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import Logo from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

type Step = "school" | "verify" | "details" | "password" | "done";

export default function RegisterPage() {
  const { selectSchool } = useAuth();
  const router = useRouter();

  const [step, setStep]           = useState<Step>("school");
  const [schoolSearch, setSchoolSearch] = useState("");
  const [schoolId, setSchoolId]   = useState("");
  const [studentId, setStudentId] = useState("");
  const [dob, setDob]             = useState("");
  const [role, setRole]           = useState<"parent" | "student">("parent");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [pw, setPw]               = useState("");
  const [pw2, setPw2]             = useState("");
  const [terms, setTerms]         = useState(false);
  const [error, setError]         = useState("");
  const [busy, setBusy]           = useState(false);
  const [verified, setVerified]   = useState<ReturnType<typeof verifyStudent>>(null);
  const [pwStrength, setPwStrength] = useState(0);

  const chosenSchool = schools.find((s) => s.id === schoolId);
  const filteredSchools = schools.filter((s) =>
    !schoolSearch || s.name.toLowerCase().includes(schoolSearch.toLowerCase()) ||
    s.id.toLowerCase().includes(schoolSearch.toLowerCase())
  );

  const checkPwStrength = (p: string) => {
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    setPwStrength(score);
  };

  const goVerify = async () => {
    if (!studentId) { setError("Please enter your Student ID."); return; }
    if (!dob)       { setError("Please enter your date of birth."); return; }
    setError(""); setBusy(true);
    await new Promise((r) => setTimeout(r, 800));
    const student = verifyStudent(studentId, dob, schoolId);
    if (!student) {
      setError("Student ID or date of birth did not match our records. Contact your school admin.");
      setBusy(false); return;
    }
    setVerified(student);
    setBusy(false);
    setStep("details");
  };

  const goPassword = () => {
    if (!email || !email.includes("@")) { setError("Please enter a valid email."); return; }
    if (!phone) { setError("Please enter your phone number."); return; }
    setError(""); setStep("password");
  };

  const doSignup = async () => {
    if (pw.length < 8)  { setError("Password must be at least 8 characters."); return; }
    if (pw !== pw2)     { setError("Passwords do not match."); return; }
    if (!terms)         { setError("Please agree to the Terms of Service."); return; }
    setError(""); setBusy(true);
    await new Promise((r) => setTimeout(r, 1000));
    selectSchool(schoolId);
    setBusy(false);
    setStep("done");
  };

  const STEP_NUMS: Record<Step, number> = { school: 1, verify: 2, details: 3, password: 4, done: 5 };
  const currentNum = STEP_NUMS[step];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[38%] bg-black flex-col justify-between p-10">
        <Logo dark size="sm" />
        <div>
          <div className="w-8 h-1 bg-orange-500 rounded mb-5" />
          <h2 className="font-display font-bold text-3xl text-white leading-[1.2] mb-4">
            Join your school's<br />fee portal.
          </h2>
          <p className="text-white/40 text-sm leading-relaxed mb-6 font-body">
            Your school uploads the student roster to EduPay. Registration verifies you're enrolled before creating your account.
          </p>
          {/* Progress steps */}
          <div className="space-y-3">
            {[
              { n: 1, label: "Select school" },
              { n: 2, label: "Verify enrollment" },
              { n: 3, label: "Your details" },
              { n: 4, label: "Set password" },
            ].map((s) => (
              <div key={s.n} className="flex items-center gap-3">
                <div className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center text-xs font-display font-bold flex-shrink-0",
                  currentNum > s.n ? "bg-orange-500 text-white" :
                  currentNum === s.n ? "bg-white text-black" :
                  "bg-white/10 text-white/30",
                )}>
                  {currentNum > s.n ? "✓" : s.n}
                </div>
                <span className={cn("text-sm font-body", currentNum >= s.n ? "text-white/80" : "text-white/25")}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-white/15 text-xs font-body">© 2024 EduPay · Multi-School Platform</p>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Logo size="sm" /></div>

          {/* STEP: School */}
          {step === "school" && (
            <div className="animate-fade-up">
              <h1 className="font-display font-bold text-3xl mb-1">Select your school</h1>
              <p className="text-zinc-500 text-sm font-body mb-5">Search for your school or enter the unique School ID.</p>
              <input type="text" value={schoolSearch} onChange={(e) => setSchoolSearch(e.target.value)}
                placeholder="Search school…" className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
              <div className="grid grid-cols-2 gap-2 mb-4 max-h-60 overflow-y-auto">
                {filteredSchools.map((s) => (
                  <button key={s.id} onClick={() => { setSchoolId(s.id); setError(""); }}
                    className={cn("text-left p-3 rounded-xl border transition-all duration-150",
                      schoolId === s.id ? "border-black bg-black" : "border-zinc-200 bg-white hover:border-zinc-400")}>
                    <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center font-display font-bold text-xs mb-2",
                      schoolId === s.id ? "bg-orange-500 text-white" : "bg-zinc-100 text-zinc-600")}>
                      {s.name.slice(0, 2).toUpperCase()}
                    </div>
                    <p className={cn("font-display font-semibold text-xs leading-tight", schoolId === s.id ? "text-white" : "text-black")}>{s.name}</p>
                    <p className={cn("text-[9px] font-mono mt-1", schoolId === s.id ? "text-white/30" : "text-zinc-300")}>{s.id}</p>
                  </button>
                ))}
              </div>
              {error && <p className="text-orange-600 text-sm font-body mb-3">{error}</p>}
              <button onClick={() => { if (!schoolId) { setError("Please select a school."); return; } selectSchool(schoolId); setError(""); setStep("verify"); }}
                className="w-full py-3 bg-black text-white font-display font-bold rounded-xl hover:bg-orange-500 transition-all duration-200">
                Continue →
              </button>
              <p className="text-center text-sm text-zinc-400 mt-5 font-body">
                Already registered? <Link href="/login" className="text-black font-display font-semibold hover:text-orange-500 transition-colors">Sign in →</Link>
              </p>
            </div>
          )}

          {/* STEP: Verify */}
          {step === "verify" && (
            <div className="animate-fade-up">
              <button onClick={() => setStep("school")} className="text-xs text-zinc-400 hover:text-black font-body mb-4 flex items-center gap-1">← Back</button>
              {chosenSchool && (
                <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-xl p-3 mb-5">
                  <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
                    <span className="text-xs font-display font-bold text-white">{chosenSchool.name.slice(0,2).toUpperCase()}</span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm">{chosenSchool.name}</p>
                    <p className="text-[10px] text-zinc-400 font-mono">{chosenSchool.id}</p>
                  </div>
                </div>
              )}
              <h1 className="font-display font-bold text-3xl mb-1">Verify enrollment</h1>
              <p className="text-zinc-500 text-sm font-body mb-5">Enter the Student ID issued by your school and your date of birth. These must match what your school uploaded.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Student ID</label>
                  <input type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="e.g. SCH/2024/001"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Date of birth</label>
                  <input type="date" value={dob} onChange={(e) => setDob(e.target.value)}
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                </div>
              </div>
              <p className="text-xs text-zinc-400 font-body mt-3 mb-4">Demo: ID <strong>SCH/2024/001</strong> · DOB <strong>2011-03-14</strong></p>
              {error && <p className="text-orange-600 text-sm font-body mb-3">{error}</p>}
              <button onClick={goVerify} disabled={busy}
                className="w-full py-3 bg-black text-white font-display font-bold rounded-xl hover:bg-orange-500 transition-all duration-200 disabled:opacity-50">
                {busy ? "Verifying…" : "Verify Student ID →"}
              </button>
            </div>
          )}

          {/* STEP: Details */}
          {step === "details" && verified && (
            <div className="animate-fade-up">
              <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-sm font-display font-semibold text-black">Student verified</p>
                </div>
                {[
                  { k: "Name",       v: `${verified.firstName} ${verified.lastName}` },
                  { k: "Class",      v: verified.class },
                  { k: "Student ID", v: verified.studentId },
                  { k: "School",     v: chosenSchool?.name ?? "" },
                ].map(({ k, v }) => (
                  <div key={k} className="flex justify-between text-sm border-b border-zinc-100 py-1.5 last:border-0">
                    <span className="text-zinc-400">{k}</span>
                    <span className="font-display font-semibold text-black">{v}</span>
                  </div>
                ))}
              </div>
              <h1 className="font-display font-bold text-2xl mb-1">Your details</h1>
              <p className="text-zinc-500 text-sm font-body mb-5">Who is creating this account?</p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {(["parent", "student"] as const).map((r) => (
                  <button key={r} onClick={() => setRole(r)}
                    className={cn("p-3 rounded-xl border text-left transition-all duration-150 capitalize",
                      role === r ? "border-black bg-black text-white" : "border-zinc-200 text-zinc-700 hover:border-zinc-400")}>
                    <p className="font-display font-semibold text-sm">{r === "parent" ? "Parent / Guardian" : "Student"}</p>
                    <p className={cn("text-xs mt-0.5", role === r ? "text-white/50" : "text-zinc-400")}>
                      {r === "parent" ? "Manage child's fees" : "View my own fees"}
                    </p>
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Email address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Phone number</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="080 XXXX XXXX"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                </div>
              </div>
              {error && <p className="text-orange-600 text-sm font-body mt-3">{error}</p>}
              <button onClick={goPassword} className="w-full py-3 mt-4 bg-black text-white font-display font-bold rounded-xl hover:bg-orange-500 transition-all duration-200">
                Continue →
              </button>
            </div>
          )}

          {/* STEP: Password */}
          {step === "password" && (
            <div className="animate-fade-up">
              <h1 className="font-display font-bold text-3xl mb-1">Set your password</h1>
              <p className="text-zinc-500 text-sm font-body mb-5">Almost done. Choose a strong password for your account.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Password</label>
                  <input type="password" value={pw} onChange={(e) => { setPw(e.target.value); checkPwStrength(e.target.value); }} placeholder="Min. 8 characters"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                  <div className="flex gap-1.5 mt-2">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-200",
                        pwStrength >= i
                          ? pwStrength === 1 ? "bg-red-400"
                          : pwStrength === 2 ? "bg-orange-400"
                          : pwStrength === 3 ? "bg-yellow-400"
                          : "bg-green-500"
                        : "bg-zinc-100"
                      )} />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-400 font-body mt-1">
                    {pwStrength === 0 ? "Min. 8 characters" : pwStrength === 1 ? "Weak" : pwStrength === 2 ? "Fair" : pwStrength === 3 ? "Good" : "Strong"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider mb-1.5">Confirm password</label>
                  <input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder="Re-enter password"
                    className="w-full px-4 py-3 border border-zinc-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-orange-500 transition" />
                </div>
              </div>
              <div className="flex items-start gap-2 mt-4">
                <input type="checkbox" id="terms" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-1 accent-orange-500" />
                <label htmlFor="terms" className="text-xs text-zinc-500 font-body leading-relaxed">
                  I agree to EduPay's Terms of Service and Privacy Policy
                </label>
              </div>
              {error && <p className="text-orange-600 text-sm font-body mt-3">{error}</p>}
              <button onClick={doSignup} disabled={busy}
                className="w-full py-3 mt-4 bg-black text-white font-display font-bold rounded-xl hover:bg-orange-500 transition-all duration-200 disabled:opacity-50">
                {busy ? "Creating account…" : "Create Account"}
              </button>
            </div>
          )}

          {/* STEP: Done */}
          {step === "done" && (
            <div className="text-center animate-fade-up">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="font-display font-bold text-3xl mb-2">Account created!</h1>
              <p className="text-zinc-500 text-sm font-body mb-2">
                Welcome to <strong>{chosenSchool?.name}</strong>'s fee portal.
              </p>
              <p className="text-zinc-400 text-sm font-body mb-6">
                A verification email has been sent to <strong>{email}</strong>.
              </p>
              <button onClick={() => router.push("/login")}
                className="px-8 py-3 bg-black text-white font-display font-bold rounded-xl hover:bg-orange-500 transition-all duration-200">
                Go to Sign In →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
