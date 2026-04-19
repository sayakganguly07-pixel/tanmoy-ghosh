import { cn } from "@/lib/utils";

type BadgeVariant =
  | "completed"
  | "ongoing"
  | "cultural"
  | "sports"
  | "emergency"
  | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
  ongoing: "bg-accent/20 text-amber-800 border-accent/40",
  cultural: "bg-purple-100 text-purple-800 border-purple-200",
  sports: "bg-blue-100 text-primary border-primary/30",
  emergency: "bg-red-100 text-red-700 border-red-200",
  default: "bg-muted text-muted-foreground border-border",
};

export function Badge({
  variant = "default",
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-smooth",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
