import { cn } from "@/lib/utils";

type Variant = "paid" | "unpaid" | "partial" | "issued" | "overdue" |
               "successful" | "pending" | "failed" | "primary" | "secondary" | "active" | "inactive";

interface Props { status: Variant; size?: "sm" | "md"; }

const CONFIG: Record<Variant, { label: string; cls: string }> = {
  paid:        { label: "Paid",        cls: "bg-black text-white" },
  unpaid:      { label: "Unpaid",      cls: "border border-zinc-300 text-zinc-600 bg-white" },
  partial:     { label: "Partial",     cls: "bg-orange-500 text-white" },
  issued:      { label: "Issued",      cls: "border border-zinc-300 text-zinc-600 bg-white" },
  overdue:     { label: "Overdue",     cls: "bg-orange-500 text-white" },
  successful:  { label: "Successful",  cls: "bg-black text-white" },
  pending:     { label: "Pending",     cls: "bg-orange-100 text-orange-800 border border-orange-300" },
  failed:      { label: "Failed",      cls: "bg-red-100 text-red-800 border border-red-300" },
  primary:     { label: "Primary",     cls: "bg-zinc-100 text-zinc-700" },
  secondary:   { label: "Secondary",   cls: "bg-black text-white" },
  active:      { label: "Active",      cls: "bg-green-100 text-green-800 border border-green-300" },
  inactive:    { label: "Inactive",    cls: "bg-zinc-100 text-zinc-500" },
};

export default function Badge({ status, size = "md" }: Props) {
  const cfg = CONFIG[status] ?? { label: status, cls: "bg-zinc-100 text-zinc-600" };
  return (
    <span className={cn(
      "inline-flex items-center rounded-full font-display font-semibold uppercase tracking-wider whitespace-nowrap",
      size === "sm" ? "px-2 py-0.5 text-[9px]" : "px-2.5 py-1 text-[10px]",
      cfg.cls,
    )}>
      {cfg.label}
    </span>
  );
}
