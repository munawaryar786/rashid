"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";
import { FallbackImage } from "@/components/shared/FallbackImage";

type ImageFeatureCardProps = {
  title: string;
  description: string;
  image: string;
  category?: string;
  icon?: LucideIcon;
};

export function ImageFeatureCard({ title, description, image, category = "Facility", icon: Icon }: ImageFeatureCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#FACC15] hover:shadow-xl hover:shadow-[#111827]/10"
      variants={fadeUpVariants}
    >
      <div className="relative h-[210px] overflow-hidden">
        <FallbackImage
          alt={`${title} at Rashid Minhas Group of Schools Alipur`}
          className="transition duration-500 group-hover:scale-105"
          fallbackTitle={`${title} - Image Coming Soon`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          src={image}
        />
        <div className="absolute inset-0 bg-[#006B3F]/0 transition duration-300 group-hover:bg-[#006B3F]/20" />
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-xs font-black text-[#006B3F] shadow-lg shadow-[#111827]/10">
          {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5" />}
          {category}
        </div>
      </div>
      <div className="border-t-4 border-[#FACC15] p-5">
        <h3 className="text-lg font-black text-[#111827]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#64748B]">{description}</p>
      </div>
    </motion.article>
  );
}

