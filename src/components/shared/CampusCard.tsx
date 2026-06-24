"use client";

import { Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";
import { FallbackImage } from "@/components/shared/FallbackImage";

type CampusCardProps = {
  campus: {
    name: string;
    image: string;
    description: string;
    focus: string;
  };
};

export function CampusCard({ campus }: CampusCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#006B3F]/30 hover:shadow-xl hover:shadow-[#006B3F]/10"
      variants={fadeUpVariants}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <FallbackImage
          alt={`${campus.name} at Rashid Minhas Group of Schools Alipur`}
          className="transition duration-500 group-hover:scale-105"
          fallbackTitle={campus.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={campus.image}
        />
        <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(17,24,39,0)_0%,rgba(17,24,39,0.82)_100%)] p-4 pt-14">
          <span className="inline-flex rounded-full bg-[#FACC15] px-3 py-1 text-xs font-black text-[#111827] shadow-lg">
            {campus.name}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#006B3F] text-white transition group-hover:scale-105">
          <Building2 aria-hidden="true" className="h-5 w-5" />
        </div>
        <h3 className="text-xl font-bold text-[#111827]">{campus.name}</h3>
        <p className="mt-2 text-sm font-semibold text-[#006B3F]">{campus.focus}</p>
        <p className="mt-3 text-sm leading-6 text-[#64748B]">{campus.description}</p>
      </div>
    </motion.article>
  );
}


