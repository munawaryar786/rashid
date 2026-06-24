import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { cn, whatsappHref } from "@/lib/utils";

type WhatsAppButtonProps = {
  message?: string;
  compact?: boolean;
  className?: string;
};

export function WhatsAppButton({
  message = "Assalam o Alaikum, I want admission information for Rashid Minhas Group of Schools Alipur.",
  compact = false,
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappHref(site.whatsapp, message)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#111827]/10 bg-[#FACC15] px-5 text-sm font-semibold text-[#111827] shadow-lg shadow-[#FACC15]/25 transition duration-300 hover:-translate-y-0.5 hover:bg-[#eab308] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3F]",
        compact && "h-11 w-11 px-0",
        className,
      )}
      aria-label="Open WhatsApp admission chat"
    >
      <MessageCircle aria-hidden="true" className="h-4 w-4" />
      {!compact && <span>WhatsApp</span>}
    </a>
  );
}
