import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type LogoBadgeProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
};

export function LogoBadge({ className, size = "md" }: LogoBadgeProps) {
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-full bg-white shadow-lg", sizes[size], className)}>
      <Image alt={`${site.name} logo`} className="h-[82%] w-[82%]" height={64} src={site.logo} width={64} />
    </span>
  );
}
