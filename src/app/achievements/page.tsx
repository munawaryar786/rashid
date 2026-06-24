import { Award, CheckCircle2, GraduationCap, Star, Trophy } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { AchievementCounters } from "@/components/home/AchievementCounters";
import { Button } from "@/components/shared/Button";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ResultPosterCard } from "@/components/results/ResultPosterCard";
import { achievementTimeline, resultPosters } from "@/data/achievements";
import { toppers } from "@/data/toppers";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Achievements | BISE DG Khan Board Results & Academic Excellence",
  description:
    "Explore Rashid Minhas Group of Schools Alipur academic achievements, BISE DG Khan board results, position highlights and result posters.",
  path: "/achievements",
  keywords: [
    "Rashid Minhas achievements",
    "BISE DG Khan board results",
    "Matric 2025 result Alipur",
    "Rashid Minhas position holders",
  ],
});

const highlightGroups = [
  {
    title: "Matric 2025",
    icon: Trophy,
    points: [
      "M. Taqi Islam - 1176/1200",
      "Syed Burhan Haider Kazmi - 1168/1200",
      "Noor Al Huda - 1162/1200",
      "45 students above 1100",
      "113 students above 1000",
      "410 appeared students",
      "92.20% result",
    ],
  },
  {
    title: "Another 2025 Result Poster",
    icon: CheckCircle2,
    points: ["100% result", "38 appeared students", "12 students above 1000", "Noor Al Huda - 1162/1200"],
  },
  {
    title: "First Year 2024",
    icon: Star,
    points: ["Khawaja M. Ali Mehdi - 536/560", "M. Atif Faisan - 531/555", "220 A+ grade students", "61 students above 500"],
  },
  {
    title: "Intermediate 2023",
    icon: GraduationCap,
    points: ["Saad Shabbir Pahore - 1055/1100", "566 appeared students", "90.94% result", "167 A+ grade students", "30 students above 1000"],
  },
  {
    title: "2025 Position Highlights",
    icon: Award,
    points: ["M. Ali Mehdi - 1148/1200 - 1st Board Position ICS Group", "M. Umar Hanif - 544/570 - Pre-Engineering"],
  },
];

export default function AchievementsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Achievements"
        title="BISE DG Khan Board Results & Academic Excellence"
        description="A result-focused academic culture with strong board performance, position highlights and proud Minhasian achievers."
        image="/images/results/matric-2025-main-result.jpg"
      />

      <AchievementCounters />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Year-wise timeline"
            title="Academic Progress Over the Years"
            description="A concise timeline of approved result highlights from the static achievement data."
          />
          <div className="relative mt-14">
            <div aria-hidden="true" className="absolute left-5 top-0 hidden h-full w-px bg-[#E5E7EB] md:block" />
            <div className="space-y-6">
              {achievementTimeline.map((item) => (
                <FadeIn className="relative rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm md:ml-14" key={item.year}>
                  <span className="absolute -left-14 top-6 hidden h-10 w-10 items-center justify-center rounded-full bg-[#006B3F] text-sm font-black text-white md:flex">
                    {item.year.slice(2)}
                  </span>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">{item.year}</p>
                  <h2 className="mt-2 text-2xl font-black text-[#111827]">{item.title}</h2>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {item.points.map((point) => (
                      <p className="flex gap-3 text-sm leading-6 text-[#64748B]" key={point}>
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#006B3F]" />
                        {point}
                      </p>
                    ))}
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Approved highlights"
            title="Result Highlights"
            description="Student names and marks below come only from approved static data, not from private identifiers in result images."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {highlightGroups.map((group) => {
              const Icon = group.icon;

              return (
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-7 shadow-sm" key={group.title}>
                  <Icon aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
                  <h2 className="text-2xl font-black text-[#111827]">{group.title}</h2>
                  <div className="mt-5 space-y-3">
                    {group.points.map((point) => (
                      <p className="flex gap-3 text-sm leading-6 text-[#64748B]" key={point}>
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                        {point}
                      </p>
                    ))}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured achievers"
            title="Position Highlights"
            description="A quick look at prominent approved topper records."
          />
          <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {toppers.slice(0, 6).map((topper) => (
              <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm" key={`${topper.name}-${topper.year}`}>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#006B3F]">{topper.year}</p>
                <h2 className="mt-3 text-xl font-black text-[#111827]">{topper.name}</h2>
                <p className="mt-2 text-sm text-[#64748B]">{topper.group}</p>
                <p className="mt-4 text-2xl font-black text-[#006B3F]">{topper.marks}</p>
                <p className="mt-2 text-sm font-semibold text-[#111827]">{topper.achievement}</p>
              </FadeIn>
            ))}
          </StaggerContainer>
          <div className="mt-10 text-center">
            <Button href="/position-holders">View Position Holders</Button>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Result posters"
            title="Achievement Poster Gallery"
            description="Result posters are displayed as promotional visuals only. Roll numbers, registrations and private identifiers are not extracted."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resultPosters.map((poster) => (
              <ResultPosterCard image={poster.image} key={poster.title} title={poster.title} year={poster.year} />
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}
