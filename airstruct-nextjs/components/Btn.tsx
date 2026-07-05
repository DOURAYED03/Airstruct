import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-[#e63946] text-white hover:bg-[#c62837]",
  secondary: "bg-[#1a2744] text-white hover:bg-[#0f1a30]",
  outline: "border-2 border-[#1a2744] text-[#1a2744] hover:bg-[#1a2744] hover:text-white",
  ghost: "text-[#1a2744]/60 hover:text-[#1a2744] hover:bg-[#1a2744]/5",
};

const baseClass =
  "inline-flex items-center gap-2 px-6 py-3 rounded font-semibold text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]";

export function Btn({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  type = "button",
}: {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}) {
  const classes = `${baseClass} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
