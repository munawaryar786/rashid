"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, X } from "lucide-react";
import { useMemo, useState } from "react";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { galleryImages } from "@/data/gallery";

const categories = [
  "All",
  "Results",
  "Toppers",
  "Campus",
  "Sports",
  "Events",
  "Leadership",
  "Hostel",
  "Girls Campus",
] as const;

type ActiveCategory = (typeof categories)[number];

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("All");
  const [activeImage, setActiveImage] = useState<(typeof galleryImages)[number] | null>(null);

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return galleryImages;
    return galleryImages.filter((image) => image.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            className={`min-h-11 rounded-full border px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
              activeCategory === category
                ? "border-[#006B3F] bg-[#006B3F] text-white"
                : "border-[#E5E7EB] bg-white text-[#111827] hover:border-[#006B3F] hover:bg-[#006B3F] hover:text-white"
            }`}
            key={category}
            onClick={() => setActiveCategory(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filteredImages.map((item, index) => (
          <motion.button
            aria-label={`Open ${item.title}`}
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-lg bg-white text-left shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            initial={{ opacity: 0, y: 20 }}
            key={`${item.title}-${item.category}`}
            onClick={() => setActiveImage(item)}
            transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(index * 0.04, 0.24) }}
            viewport={{ once: true, margin: "-80px" }}
            whileInView={{ opacity: 1, y: 0 }}
            type="button"
          >
            <div className={`relative ${index % 3 === 1 ? "aspect-[4/5]" : "aspect-[16/11]"}`}>
              <FallbackImage
                alt={item.title}
                className="transition duration-700 group-hover:scale-105"
                fallbackTitle={item.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/72 via-[#111827]/10 to-transparent opacity-90" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                <span>
                  <span className="inline-flex rounded-full bg-[#FACC15] px-3 py-1 text-xs font-black text-[#111827]">
                    {item.category}
                  </span>
                  <span className="mt-3 block text-base font-black text-white">{item.title}</span>
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#006B3F] opacity-0 transition group-hover:opacity-100">
                  <Eye aria-hidden="true" className="h-5 w-5" />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            aria-modal="true"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111827]/82 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
          >
            <button
              aria-label="Close gallery image"
              className="absolute inset-0 cursor-default"
              onClick={() => setActiveImage(null)}
              type="button"
            />
            <motion.div
              className="relative w-full max-w-5xl overflow-hidden rounded-lg bg-white shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <button
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#111827] shadow-lg transition hover:bg-[#FACC15]"
                onClick={() => setActiveImage(null)}
                type="button"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
              <div className="relative aspect-[16/10] bg-[#F8FAFC]">
                <FallbackImage
                  alt={activeImage.title}
                  fallbackTitle={activeImage.title}
                  fill
                  sizes="90vw"
                  src={activeImage.image}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#006B3F]">{activeImage.category}</p>
                <h2 className="mt-2 text-2xl font-black text-[#111827]">{activeImage.title}</h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
