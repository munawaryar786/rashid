"use client";

import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { leadership } from "@/data/leadership";
import { motion } from "framer-motion";
import { fadeUpVariants } from "@/components/animations/variants";

export function LeadershipPreview() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="Leadership Behind the Legacy"
          description="A committed academic leadership team guiding discipline, board preparation, and student confidence."
        />
        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
          {leadership.map((member) => (
            <motion.article
              className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              key={member.name}
              variants={fadeUpVariants}
            >
              <div className="relative aspect-[4/4]">
                <FallbackImage
                  alt={`${member.name}, ${member.role}`}
                  fallbackTitle={member.name}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  src={member.image}
                />
                <LogoBadge className="absolute bottom-4 right-4" size="sm" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-[#111827]">{member.name}</h3>
                <p className="mt-2 text-sm font-semibold text-[#006B3F]">{member.role}</p>
              </div>
            </motion.article>
          ))}
        </StaggerContainer>
        <div className="mt-10 text-center">
          <Button href="/leadership">Meet Our Leadership</Button>
        </div>
      </div>
    </section>
  );
}

