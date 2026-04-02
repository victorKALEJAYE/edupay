import { cn } from "@/lib/utils";
import { SelectHTMLAttributes } from "react";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export default function Select({ label, error, className, children, ...rest }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider">
          {label}
        </label>
      )}
      <select
        className={cn(
          "w-full px-4 py-2.5 border rounded-xl text-sm font-body bg-white text-black cursor-pointer",
          "focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition",
          error ? "border-red-400" : "border-zinc-200",
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500 font-body">{error}</p>}
    </div>
  );
}
