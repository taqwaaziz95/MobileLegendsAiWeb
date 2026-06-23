import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary" | "accent" | "muted";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-white/10 text-white border-white/10",
    primary: "bg-[#6D4AFF]/20 text-[#8B6FFF] border-[#6D4AFF]/30",
    secondary: "bg-[#00D4FF]/20 text-[#00D4FF] border-[#00D4FF]/30",
    accent: "bg-[#FFC857]/20 text-[#FFC857] border-[#FFC857]/30",
    muted: "bg-[#1e2d47] text-[#8899BB] border-[#2d4060]",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md font-medium border",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
