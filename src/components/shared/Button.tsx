import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  className?: string;
};

const variants = {
  primary: "border border-[#FACC15]/55 bg-[#006B3F] text-white shadow-lg shadow-[#006B3F]/15 hover:bg-[#004B2D]",
  secondary: "border border-[#111827]/10 bg-[#FACC15] text-[#111827] shadow-lg shadow-[#FACC15]/25 hover:bg-[#eab308]",
  light: "border border-white/35 bg-white/15 text-white backdrop-blur hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#111827]",
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]",
        variants[variant],
        className,
      )}
      href={href}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}

