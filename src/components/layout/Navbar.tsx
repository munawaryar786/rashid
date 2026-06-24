"use client";

import { ChevronDown, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { navGroups } from "@/data/nav";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

function isGroupActive(pathname: string, group: (typeof navGroups)[number]) {
  if (pathname === group.href) return true;
  return "items" in group && group.items.some((item) => pathname === item.href);
}

export function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 shadow-sm shadow-[#111827]/5 backdrop-blur-md transition-all duration-300",
          isScrolled && "shadow-lg",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            className="group flex min-w-0 shrink-0 items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] min-[1100px]:min-w-[285px]"
            href="/"
          >
            <Image
              alt={`${site.name} logo`}
              className="h-12 w-12 shrink-0 transition duration-300 group-hover:scale-105 min-[1180px]:h-[52px] min-[1180px]:w-[52px]"
              height={52}
              priority
              src={site.logo}
              width={52}
            />
            <span className="min-w-0 leading-tight">
              <span className="block max-w-[210px] truncate text-sm font-black text-[#111827] sm:max-w-[260px] sm:text-base min-[1180px]:max-w-[310px]">
                Rashid Minhas Group of Schools
              </span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-[0.18em] text-[#006B3F]">
                {site.since}
              </span>
            </span>
          </Link>

          <nav ref={navRef} aria-label="Primary navigation" className="hidden flex-1 items-center justify-center gap-1 min-[1100px]:flex">
            {navGroups.map((group) => {
              const active = isGroupActive(pathname, group);
              const hasDropdown = "items" in group;
              const isOpen = openDropdown === group.label;

              if (!hasDropdown) {
                return (
                  <Link
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-sm font-bold transition duration-300 hover:bg-[#006B3F]/10 hover:text-[#006B3F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]",
                      active ? "bg-[#006B3F]/10 text-[#006B3F]" : "text-[#111827]",
                    )}
                    href={group.href}
                    key={group.label}
                  >
                    {group.label}
                    <span
                      className={cn(
                        "absolute bottom-1.5 left-4 right-4 h-0.5 origin-left scale-x-0 rounded-full bg-[#FACC15] transition-transform duration-300",
                        active && "scale-x-100",
                      )}
                    />
                  </Link>
                );
              }

              return (
                <div className="relative" key={group.label}>
                  <button
                    aria-controls={`desktop-nav-${group.label.replace(/\s+/g, "-").toLowerCase()}`}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm font-bold transition duration-300 hover:bg-[#006B3F]/10 hover:text-[#006B3F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]",
                      active || isOpen ? "bg-[#006B3F]/10 text-[#006B3F]" : "text-[#111827]",
                    )}
                    onClick={() => setOpenDropdown((current) => (current === group.label ? null : group.label))}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setOpenDropdown(null);
                    }}
                    type="button"
                  >
                    {group.label}
                    <ChevronDown aria-hidden="true" className={cn("h-3.5 w-3.5 transition", isOpen && "rotate-180")} />
                    <span
                      className={cn(
                        "absolute bottom-1.5 left-4 right-4 h-0.5 origin-left scale-x-0 rounded-full bg-[#FACC15] transition-transform duration-300",
                        (active || isOpen) && "scale-x-100",
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div
                      className="absolute left-1/2 top-full z-50 mt-3 w-60 -translate-x-1/2 rounded-lg border border-[#E5E7EB] bg-white p-2 opacity-100 shadow-2xl shadow-[#111827]/12"
                      id={`desktop-nav-${group.label.replace(/\s+/g, "-").toLowerCase()}`}
                      role="menu"
                    >
                      <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-[#E5E7EB] bg-white" />
                      <ul className="relative space-y-1">
                        {group.items.map((item) => {
                          const itemActive = pathname === item.href;

                          return (
                            <li key={item.href} role="none">
                              <Link
                                aria-current={itemActive ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold transition hover:bg-[#006B3F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]",
                                  itemActive ? "bg-[#006B3F] text-white" : "text-[#111827]",
                                )}
                                href={item.href}
                                role="menuitem"
                              >
                                {item.label}
                                {itemActive && <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]" />}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center min-[1100px]:flex">
            <Link
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#FACC15] px-5 text-sm font-black text-[#111827] shadow-lg shadow-[#FACC15]/25 transition hover:-translate-y-0.5 hover:bg-[#eab308] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006B3F]"
              href="/admissions"
            >
              Admission Now
            </Link>
          </div>

          <button
            aria-expanded={isMenuOpen}
            aria-label="Open menu"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-sm transition hover:border-[#006B3F] hover:bg-[#006B3F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] min-[1100px]:hidden"
            onClick={() => setIsMenuOpen(true)}
            type="button"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </header>
      <MobileMenu activePath={pathname} isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
