"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CallButton } from "@/components/shared/CallButton";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { navGroups } from "@/data/nav";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  isOpen: boolean;
  activePath: string;
  onClose: () => void;
};

function isGroupActive(activePath: string, group: (typeof navGroups)[number]) {
  if (activePath === group.href) return true;
  return "items" in group && group.items.some((item) => activePath === item.href);
}

export function MobileMenu({ isOpen, activePath, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            aria-label="Close navigation overlay"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[80] bg-[#111827]/55 backdrop-blur-sm min-[1100px]:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={onClose}
            type="button"
          />
          <motion.aside
            animate={{ x: 0 }}
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-[90] flex h-dvh w-full max-w-sm flex-col bg-white shadow-2xl min-[1100px]:hidden"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
              <Link className="flex min-w-0 items-center gap-3" href="/" onClick={onClose}>
                <Image
                  alt={`${site.name} logo`}
                  className="h-12 w-12 shrink-0"
                  height={48}
                  priority
                  src={site.logo}
                  width={48}
                />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-sm font-black text-[#111827]">Rashid Minhas Group of Schools</span>
                  <span className="mt-1 block text-xs font-bold uppercase tracking-[0.16em] text-[#006B3F]">
                    {site.since}
                  </span>
                </span>
              </Link>
              <button
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] text-[#111827] transition hover:border-[#006B3F] hover:bg-[#006B3F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                onClick={onClose}
                type="button"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="space-y-4">
                {navGroups.map((group) => {
                  const groupActive = isGroupActive(activePath, group);
                  const hasDropdown = "items" in group;

                  return (
                    <li key={group.label}>
                      <Link
                        className={cn(
                          "flex min-h-11 items-center justify-between rounded-lg px-4 text-sm font-bold transition",
                          groupActive ? "bg-[#006B3F] text-white" : "bg-[#F8FAFC] text-[#111827] hover:bg-[#006B3F] hover:text-white",
                        )}
                        href={group.href}
                        onClick={onClose}
                      >
                        {group.label}
                        {groupActive && <span className="h-2 w-2 rounded-full bg-[#FACC15]" />}
                      </Link>

                      {hasDropdown && (
                        <ul className="mt-2 space-y-1 border-l-2 border-[#FACC15] pl-3">
                          {group.items.map((item) => {
                            const itemActive = activePath === item.href;

                            return (
                              <li key={item.href}>
                                <Link
                                  className={cn(
                                    "flex min-h-10 items-center rounded-md px-3 text-sm font-semibold transition",
                                    itemActive ? "bg-[#006B3F]/10 text-[#006B3F]" : "text-[#475569] hover:bg-[#006B3F]/10 hover:text-[#006B3F]",
                                  )}
                                  href={item.href}
                                  onClick={onClose}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-[#E5E7EB] p-5">
              <div className="grid grid-cols-2 gap-3">
                <CallButton className="px-3" />
                <WhatsAppButton className="px-3" />
              </div>
              <p className="mt-4 text-xs leading-5 text-[#64748B]">{site.address}</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
