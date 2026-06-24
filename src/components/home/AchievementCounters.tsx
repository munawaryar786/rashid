"use client";

import { AnimatedCounter } from "@/components/animations/AnimatedCounter";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { fadeUpVariants } from "@/components/animations/variants";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { achievementStats } from "@/data/achievements";
import { motion } from "framer-motion";

export function AchievementCounters() {
  return (
    <section className="bg-[#006B3F] py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          className="[&_*]:text-white [&_span]:bg-[#FACC15] [&_p:first-child]:text-[#FACC15]"
          eyebrow="Board excellence"
          title="Achievement Counters"
          description="A snapshot of board-focused performance and academic momentum."
        />
        <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievementStats.map((stat) => (
            <motion.article
              className="rounded-lg border border-white/15 bg-white/10 p-6 text-center backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15"
              key={`${stat.label}-${stat.note}`}
              variants={fadeUpVariants}
            >
              <p className="text-4xl font-black text-[#FACC15] md:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <h3 className="mt-4 text-base font-bold">{stat.label}</h3>
              <p className="mt-2 text-sm text-white/72">{stat.note}</p>
            </motion.article>
          ))}
        </StaggerContainer>
        <FadeIn className="mt-8 text-center text-sm text-white/72">
          Results are shown from approved static data only.
        </FadeIn>
      </div>
    </section>
  );
}

