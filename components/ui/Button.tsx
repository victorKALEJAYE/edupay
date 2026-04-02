"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: ReactNode;
}

export default function Button({
  variant = "primary", size = "md", loading, children, className, disabled, ...rest
}: Props) {
  const base = "inline-flex items-center justify-center font-display font-semibold rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-black text-white hover:bg-orange-500",
    outline: "border border-zinc-300 text-zinc-700 hover:border-black hover:text-black bg-white",
    ghost:   "text-zinc-500 hover:text-black hover:bg-zinc-50",
    danger:  "border border-red-200 text-red-600 hover:bg-red-500 hover:text-white hover:border-red-500",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}
