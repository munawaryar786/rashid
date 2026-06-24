"use client";

import { Award } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { FallbackImage } from "@/components/shared/FallbackImage";
import type { Topper } from "@/data/toppers";

type TopperCardProps = {
  topper: Topper;
};

export function TopperCard({ topper }: TopperCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#FACC15] hover:shadow-xl hover:shadow-[#FACC15]/15"
      variants={fadeUpVariants}
    >
      <div className="relative aspect-[4/3]">
        <FallbackImage
          alt={`${topper.name}, ${topper.achievement}`}
          fallbackTitle={topper.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={topper.image}
        />
        <div className="absolute left-4 top-4 rounded-full bg-[#FACC15] px-3 py-1 text-xs font-bold text-[#111827]">
          {topper.year}
        </div>
        <LogoBadge className="absolute bottom-4 right-4" size="sm" />
      </div>
      <div className="p-5">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#006B3F]/8 px-3 py-1 text-xs font-bold text-[#006B3F]">
          <Award aria-hidden="true" className="h-3.5 w-3.5" />
          {topper.achievement}
        </div>
        <h3 className="text-lg font-bold text-[#111827]">{topper.name}</h3>
        <p className="mt-2 text-sm text-[#64748B]">{topper.group}</p>
        <p className="mt-4 text-2xl font-black text-[#006B3F]">{topper.marks}</p>
      </div>
    </motion.article>
  );
}

