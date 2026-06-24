import { Camera, ExternalLink, MapPin, Phone, Play, Share2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CallButton } from "@/components/shared/CallButton";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { navGroups } from "@/data/nav";
import { site } from "@/data/site";
import { phoneHref } from "@/lib/utils";

const academicLinks = [
  { label: "Academics", href: "/academics" },
  { label: "Facilities", href: "/facilities" },
  { label: "Hostel Life", href: "/hostel-life" },
  { label: "Achievements", href: "/achievements" },
  { label: "Position Holders", href: "/position-holders" },
  { label: "Sports & Events", href: "/sports-events" },
];

const footerLines = ["Proud to be a Minhasian", "Do the Right, Fear No Man", "Where Students Are Achievers"];

const socialLinks = [
  { label: "Facebook", href: site.social.facebook, icon: Share2 },
  { label: "Instagram", href: site.social.instagram, icon: Camera },
  { label: "YouTube", href: site.social.youtube, icon: Play },
];

const mapQuery = encodeURIComponent(site.address);
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#006B3F] text-white">
      <Image
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-10 h-80 w-80 opacity-[0.06]"
        height={320}
        src={site.logoWhite}
        width={320}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-[#FACC15]/70" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr_0.85fr_1fr]">
          <div>
            <Link className="inline-flex items-center gap-4" href="/">
              <Image alt={`${site.name} logo`} className="h-16 w-16" height={64} src={site.logoWhite} width={64} />
              <span>
                <span className="block text-lg font-black leading-tight">{site.name}</span>
                <span className="mt-1 block text-sm font-bold text-[#FACC15]">{site.since}</span>
              </span>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/80">
              A trusted academic institution in Alipur focused on discipline, board excellence, modern campuses,
              student confidence, and proud Minhasian values.
            </p>
            <ul className="mt-5 space-y-2 text-sm font-semibold text-[#FACC15]">
              {footerLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton />
              <CallButton phone={site.phones[0]} />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#FACC15]">Quick Links</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {navGroups.map((item) => (
                <li key={item.href}>
                  <Link className="transition hover:text-[#FACC15]" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#FACC15]">Academics</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {academicLinks.map((item) => (
                <li key={item.label}>
                  <Link className="transition hover:text-[#FACC15]" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#FACC15]">Contact</h2>
            <div className="mt-5 space-y-4 text-sm text-white/80">
              <p className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                <span>{site.address}</span>
              </p>
              <div className="space-y-2">
                {site.phones.map((phone) => (
                  <a className="flex items-center gap-3 transition hover:text-[#FACC15]" href={phoneHref(phone)} key={phone}>
                    <Phone aria-hidden="true" className="h-4 w-4 text-[#FACC15]" />
                    {phone}
                  </a>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      aria-label={item.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#111827]"
                      href={item.href}
                      key={item.label}
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-8">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.25fr] lg:items-stretch">
            <div className="rounded-lg border border-white/15 bg-white/10 p-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-[#FACC15]">Location Map</h2>
              <p className="mt-3 flex gap-3 text-sm leading-7 text-white/80">
                <MapPin aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#FACC15]" />
                <span>{site.address}</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#111827] transition hover:-translate-y-0.5 hover:bg-[#eab308] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href={mapLink}
                  rel="noreferrer"
                  target="_blank"
                >
                  Open in Google Maps
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                </a>
                <CallButton compact phone={site.phones[0]} />
                <WhatsAppButton compact />
              </div>
            </div>
            <div className="min-h-[260px] overflow-hidden rounded-lg border border-white/15 bg-white/10 shadow-2xl shadow-[#111827]/20">
              <iframe
                allowFullScreen
                aria-label="Map for Rashid Minhas Group of Schools Alipur"
                className="h-full min-h-[260px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={mapEmbedUrl}
                title="Rashid Minhas Group of Schools Alipur map"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright {year} {site.name}. All rights reserved.
          </p>
          <p>{site.motto}</p>
        </div>
      </div>
    </footer>
  );
}
