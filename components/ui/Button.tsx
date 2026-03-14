"use client";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-body font-semibold rounded-full transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2540A] select-none";

  const variants = {
    primary:
      "bg-[#E2540A] text-white hover:bg-[#c9490a] hover:scale-105 active:scale-[0.98] shadow-md shadow-orange-200/50 hover:shadow-lg hover:shadow-orange-200/60 disabled:opacity-50 disabled:cursor-not-allowed",
    ghost:
      "text-[#E2540A] hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40",
    outline:
      "border border-[#E2540A] text-[#E2540A] hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], fullWidth && "w-full", className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
