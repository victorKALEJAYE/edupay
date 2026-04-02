import { cn } from "@/lib/utils";

interface Props { dark?: boolean; size?: "sm" | "md" | "lg"; }

export default function Logo({ dark, size = "md" }: Props) {
  const dotSizes = { sm: "w-7 h-7 text-sm", md: "w-9 h-9 text-base", lg: "w-11 h-11 text-lg" };
  const textSizes = { sm: "text-base", md: "text-xl", lg: "text-2xl" };

  return (
    <div className="flex items-center gap-2.5">
      <div className={cn("bg-orange-500 rounded-xl flex items-center justify-center font-display font-bold text-white flex-shrink-0", dotSizes[size])}>
        E
      </div>
      <span className={cn("font-display font-bold tracking-tight", textSizes[size], dark ? "text-white" : "text-black")}>
        EduPay
      </span>
    </div>
  );
}
