import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  asChild?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-gradient-to-r from-[#6D4AFF] to-[#00D4FF] text-white font-semibold hover:opacity-90 hover:shadow-lg hover:shadow-[#6D4AFF]/30 active:scale-95",
    secondary:
      "bg-[#00D4FF] text-[#070B14] font-semibold hover:bg-[#00A0C0] active:scale-95",
    outline:
      "border border-[#6D4AFF] text-[#6D4AFF] hover:bg-[#6D4AFF]/10 active:scale-95",
    ghost: "text-[#8899BB] hover:text-white hover:bg-white/5 active:scale-95",
    danger:
      "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 active:scale-95",
  };

  const sizes = {
    sm: "h-8 px-3 text-xs rounded-lg",
    md: "h-10 px-4 text-sm rounded-xl",
    lg: "h-12 px-6 text-base rounded-xl",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
