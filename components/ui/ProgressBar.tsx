import { cn } from "@/lib/utils";

interface Props {
  value: number;   // 0–100
  color?: "black" | "orange" | "green";
  size?: "sm" | "md";
  showLabel?: boolean;
}

export default function ProgressBar({ value, color = "orange", size = "md", showLabel = false }: Props) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  const colors = { black: "bg-black", orange: "bg-orange-500", green: "bg-green-700" };
  const heights = { sm: "h-1.5", md: "h-2" };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-xs font-body text-zinc-500 mb-1">
          <span>{pct}% paid</span>
        </div>
      )}
      <div className={cn("w-full bg-zinc-100 rounded-full overflow-hidden", heights[size])}>
        <div
          className={cn("h-full rounded-full progress-fill", colors[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
