import { cn } from "@/lib/utils";

const variants = {
  positive: "bg-green-500/10 text-green-400 border-green-500/20",
  negative: "bg-red-500/10 text-red-400 border-red-500/20",
  neutral: "bg-neutral-500/10 text-neutral-400 border-neutral-500/20",
  warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  accent: "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
