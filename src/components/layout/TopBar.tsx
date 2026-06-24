import { Camera, MapPin, Megaphone, Phone, Play, Share2 } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/utils";

const socialLinks = [
  { label: "Facebook", href: site.social.facebook, icon: Share2 },
  { label: "Instagram", href: site.social.instagram, icon: Camera },
  { label: "YouTube", href: site.social.youtube, icon: Play },
];

export function TopBar() {
  return (
    <div className="relative z-50 border-b border-white/10 bg-[#006B3F] text-white">
      <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-between gap-4 px-4 text-xs font-medium sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <span className="inline-flex items-center gap-2 whitespace-nowrap text-[#FACC15]">
            <Megaphone aria-hidden="true" className="h-3.5 w-3.5" />
            Admissions Open
          </span>
          <span className="hidden min-w-0 items-center gap-2 sm:inline-flex">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#FACC15]" />
            <span className="truncate">College Chowk Alipur</span>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a className="hidden items-center gap-2 transition hover:text-[#FACC15] md:inline-flex" href="tel:03347675556">
            <Phone aria-hidden="true" className="h-3.5 w-3.5" />
            {site.phones[0]}
          </a>
          <a
            className="transition hover:text-[#FACC15]"
            href={whatsappHref(site.whatsapp, "Assalam o Alaikum, I want admission information.")}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
          <div className="hidden items-center gap-2 sm:flex">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  aria-label={item.label}
                  className="rounded-full p-1 transition hover:bg-white/10 hover:text-[#FACC15]"
                  href={item.href}
                  key={item.label}
                >
                  <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

