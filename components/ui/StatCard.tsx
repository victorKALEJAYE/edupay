import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface Props {
  label: string;
  value: string | number;
  sub?: string;
  accent?: boolean;
  icon?: ReactNode;
  delay?: string;
}

export default function StatCard({ label, value, sub, accent, icon, delay }: Props) {
  return (
    <div className={cn(
      "rounded-2xl p-5 border animate-fade-up",
      delay,
      accent ? "bg-orange-50 border-orange-100" : "bg-white border-zinc-100",
    )}>
      {icon && <div className="mb-3">{icon}</div>}
      <p className={cn(
        "text-[10px] font-display font-semibold uppercase tracking-widest mb-2",
        accent ? "text-orange-400" : "text-zinc-400",
      )}>
        {label}
      </p>
      <p className={cn(
        "font-display font-bold text-2xl",
        accent ? "text-orange-600" : "text-black",
      )}>
        {value}
      </p>
      {sub && <p className="text-xs text-zinc-400 font-body mt-1">{sub}</p>}
    </div>
  );
}
