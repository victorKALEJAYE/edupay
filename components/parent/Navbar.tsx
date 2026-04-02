"use client";
import { ReactNode } from "react";

interface Props { title: string; subtitle?: string; actions?: ReactNode; }

export default function ParentNavbar({ title, subtitle, actions }: Props) {
  return (
    <header className="h-16 bg-white border-b border-zinc-100 flex items-center justify-between px-6 sticky top-0 z-20">
      <div>
        <h1 className="font-display font-bold text-lg text-black leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-zinc-400 font-body mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </header>
  );
}
