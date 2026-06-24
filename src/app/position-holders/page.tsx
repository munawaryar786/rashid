import { Award, ShieldCheck, Star } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TopperCard } from "@/components/shared/TopperCard";
import { PositionHolderFilters } from "@/components/results/PositionHolderFilters";
import { ResultPosterCard } from "@/components/results/ResultPosterCard";
import { resultPosters } from "@/data/achievements";
import { toppers } from "@/data/toppers";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Position Holders | Rashid Minhas Group of Schools Alipur",
  description:
    "Explore approved position holder and topper records from Rashid Minhas Group of Schools Alipur, including Matric, Intermediate, ICS and girls achievements.",
  path: "/position-holders",
  keywords: ["Rashid Minhas position holders", "Rashid Minhas toppers", "BISE DG Khan position holders"],
});

const featured = toppers.slice(0, 3);

export default function PositionHoldersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Position holders"
        title="Board Achievers & Proud Minhasians"
        description="Approved topper records from a disciplined academic culture focused on board success, confidence and student achievement."
        image="/images/toppers/m-taqi-islam-2025.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured toppers"
            title="Featured Board Achievers"
            description="A highlighted set of students from the approved static topper data."
          />
          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((topper) => (
              <TopperCard key={`${topper.name}-${topper.year}`} topper={topper} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
              <Award aria-hidden="true" className="mb-5 h-10 w-10 text-[#FACC15]" />
              <h2 className="text-3xl font-black">Gold Standard Results</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                Position holder cards show approved names, marks, groups, year and achievement badges only.
              </p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
              <ShieldCheck aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
              <h2 className="text-2xl font-black text-[#111827]">Privacy Safe</h2>
              <p className="mt-5 text-sm leading-7 text-[#64748B]">
                Roll numbers, registration numbers and private identifiers are not extracted from posters or shown as text.
              </p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
              <Star aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
              <h2 className="text-2xl font-black text-[#111827]">Proud Minhasians</h2>
              <p className="mt-5 text-sm leading-7 text-[#64748B]">
                Every achiever is presented respectfully with school branding, a clear achievement badge and polished layout.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Filter toppers"
            title="Explore Position Holders"
            description="Filter approved records by academic category."
          />
          <div className="mt-12">
            <PositionHolderFilters />
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Result posters"
            title="Result Poster Gallery"
            description="Poster images remain promotional visuals, with no private student identifiers transcribed."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resultPosters.map((poster) => (
              <ResultPosterCard image={poster.image} key={poster.title} title={poster.title} year={poster.year} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/achievements">View Achievements</Button>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}
