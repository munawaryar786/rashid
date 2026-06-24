import { Phone } from "lucide-react";
import { site } from "@/data/site";
import { cn, phoneHref } from "@/lib/utils";

type CallButtonProps = {
  phone?: string;
  compact?: boolean;
  className?: string;
};

export function CallButton({ phone = site.phones[0], compact = false, className }: CallButtonProps) {
  return (
    <a
      href={phoneHref(phone)}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#FACC15]/60 bg-[#006B3F] px-5 text-sm font-semibold text-white shadow-lg shadow-[#006B3F]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#004B2D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]",
        compact && "h-11 w-11 px-0",
        className,
      )}
      aria-label={`Call ${phone}`}
    >
      <Phone aria-hidden="true" className="h-4 w-4" />
      {!compact && <span>{phone}</span>}
    </a>
  );
}
