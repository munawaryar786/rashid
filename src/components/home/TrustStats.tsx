"use client";

import { Award, Bed, Building2, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { FacilityCard } from "@/components/shared/FacilityCard";

const stats = [
  { name: "Since 1990", description: "A trusted educational legacy in Alipur.", icon: ShieldCheck },
  { name: "BISE DG Khan", description: "Board-focused academic preparation.", icon: Award },
  { name: "Boys & Girls", description: "Focused learning environments for students.", icon: Users },
  { name: "Multi-Campus System", description: "Zain, Arsh, Fahad and Girls Campus.", icon: Building2 },
  { name: "Hostel Facility", description: "Disciplined residential support.", icon: Bed },
  { name: "Board Position Holders", description: "Students recognized for strong results.", icon: GraduationCap },
];

export function TrustStats() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">Trusted by parents</p>
        </FadeIn>
        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {stats.map((item) => (
            <FacilityCard description={item.description} icon={item.icon} key={item.name} name={item.name} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

