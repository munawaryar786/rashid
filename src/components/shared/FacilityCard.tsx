"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";

type FacilityCardProps = {
  name: string;
  description: string;
  icon: LucideIcon;
};

export function FacilityCard({ name, description, icon: Icon }: FacilityCardProps) {
  return (
    <motion.article
      className="group rounded-lg border border-[#E5E7EB] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      variants={fadeUpVariants}
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FACC15]/25 text-[#006B3F] transition group-hover:rotate-3 group-hover:scale-105">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </div>
      <h3 className="font-bold text-[#111827]">{name}</h3>
      <p className="mt-2 text-sm leading-6 text-[#64748B]">{description}</p>
    </motion.article>
  );
}

