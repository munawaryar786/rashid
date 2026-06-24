"use client";

import { Camera } from "lucide-react";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { galleryImages } from "@/data/gallery";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";

const previewCategories = ["Results", "Toppers", "Campus", "Sports", "Events", "Leadership"];

export function GalleryPreview() {
  const preview = previewCategories.map((category) => {
    const image = galleryImages.find((item) => item.category === category);
    return image || { title: category, category, image: `/images/gallery/${category.toLowerCase()}.jpg` };
  });

  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from School Life"
          description="A preview of results, toppers, campus life, sports, events, and leadership moments."
        />
        <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((item) => (
            <motion.article className="group relative aspect-[16/11] overflow-hidden rounded-lg" key={item.category} variants={fadeUpVariants}>
              <FallbackImage
                alt={`${item.category} gallery preview`}
                className="transition duration-700 group-hover:scale-105"
                fallbackTitle={item.category}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                src={item.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 via-[#111827]/10 to-transparent opacity-90" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#006B3F]">
                <Camera aria-hidden="true" className="h-4 w-4" />
                {item.category}
              </div>
            </motion.article>
          ))}
        </StaggerContainer>
        <div className="mt-10 text-center">
          <Button href="/gallery">Open Gallery</Button>
        </div>
      </div>
    </section>
  );
}

