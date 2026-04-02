import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({ children, className, padding = "md" }: Props) {
  const paddings = { none: "", sm: "p-4", md: "p-5", lg: "p-6" };
  return (
    <div className={cn(
      "bg-white border border-zinc-100 rounded-2xl",
      paddings[padding],
      className,
    )}>
      {children}
    </div>
  );
}
