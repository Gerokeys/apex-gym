import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "outline" | "surface";
  className?: string;
}

export function Badge({ children, variant = "gold", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "label-text inline-flex items-center px-3 py-1",
        variant === "gold" && "bg-apex-gold/15 text-apex-gold border border-apex-gold/30",
        variant === "outline" && "border border-apex-border text-apex-muted",
        variant === "surface" && "bg-apex-surface text-apex-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
