import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, Props>(({ label, error, className, ...rest }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="text-xs font-display font-semibold text-zinc-500 uppercase tracking-wider">
        {label}
      </label>
    )}
    <input
      ref={ref}
      className={cn(
        "w-full px-4 py-2.5 border rounded-xl text-sm font-body bg-white text-black",
        "focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition",
        error ? "border-red-400" : "border-zinc-200",
        className,
      )}
      {...rest}
    />
    {error && <p className="text-xs text-red-500 font-body">{error}</p>}
  </div>
));
Input.displayName = "Input";
export default Input;
