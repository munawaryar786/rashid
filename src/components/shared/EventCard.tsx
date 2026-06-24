"use client";

import { CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";
import { FallbackImage } from "@/components/shared/FallbackImage";

type EventCardProps = {
  title: string;
  category: string;
  image: string;
};

export function EventCard({ title, category, image }: EventCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      variants={fadeUpVariants}
    >
      <div className="relative aspect-[16/10]">
        <FallbackImage alt={title} fallbackTitle={title} fill sizes="(min-width: 1024px) 33vw, 100vw" src={image} />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#006B3F] shadow">
          {category}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#006B3F]/8 text-[#006B3F]">
          <CalendarDays aria-hidden="true" className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-[#111827]">{title}</h3>
      </div>
    </motion.article>
  );
}

