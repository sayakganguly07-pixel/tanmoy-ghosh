import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: "sm" | "md" | "lg" | "none";
}

const paddingMap = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

export function Card({
  children,
  className,
  onClick,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl border border-border shadow-xs",
        paddingMap[padding],
        onClick &&
          "cursor-pointer active:scale-[0.99] transition-smooth hover:shadow-md",
        className,
      )}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}

interface CardSectionProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function CardSection({ label, children, className }: CardSectionProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h2 className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground px-1">
        {label}
      </h2>
      {children}
    </div>
  );
}
