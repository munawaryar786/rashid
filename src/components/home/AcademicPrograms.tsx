"use client";

import { BookOpen, Brain, Calculator, GraduationCap, Microscope, Monitor, PenTool, Stethoscope } from "lucide-react";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { ImageFeatureCard } from "@/components/shared/ImageFeatureCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { academicPrograms } from "@/data/academics";

const icons = [BookOpen, PenTool, Microscope, Stethoscope, Calculator, Monitor, Brain, GraduationCap];

export function AcademicPrograms() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic programs"
          title="Programs Built for Focused Growth"
          description="From primary classes to FSc, ICS, MDCAT and ECAT preparation, each program supports disciplined academic progress."
        />
        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {academicPrograms.map((program, index) => {
            const Icon = icons[index] || BookOpen;

            return (
              <ImageFeatureCard
                category="Program"
                description={program.description}
                icon={Icon}
                image={program.image}
                key={program.name}
                title={program.name}
              />
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
