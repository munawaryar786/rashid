import { Bed, BookOpen, Clock, Dumbbell, Moon, ShieldCheck, Utensils } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Hostel Life | Rashid Minhas Group of Schools Alipur",
  description:
    "Explore hostel life at Rashid Minhas Group of Schools Alipur, including supervised study, mess facility, prayer arrangements, discipline routine and recreation.",
  path: "/hostel-life",
  keywords: ["Rashid Minhas hostel", "school hostel Alipur", "hostel life Rashid Minhas School"],
});

const hostelSections = [
  { title: "Room Environment", icon: Bed, image: "/images/campus/campus-entrance.jpg" },
  { title: "Mess / Food", icon: Utensils, image: "/images/campus/main-campus.jpg" },
  { title: "Prayer Facility", icon: Moon, image: "/images/hero/school-building-flag.jpg" },
  { title: "Supervised Study", icon: BookOpen, image: "/images/campus/main-campus.jpg" },
  { title: "Discipline Routine", icon: Clock, image: "/images/campus/main-campus.jpg" },
  { title: "Sports and Recreation", icon: Dumbbell, image: "/images/sports/sports-festival-2024-1.jpg" },
];

export default function HostelLifePage() {
  return (
    <main>
      <PageHero
        eyebrow="Hostel life"
        title="A Disciplined Residential Environment"
        description="A supervised hostel environment that supports study focus, respectful routines, food arrangements, prayer and recreation."
        image="/images/campus/main-campus.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <FadeIn className="relative h-[430px] overflow-hidden rounded-lg shadow-2xl shadow-[#111827]/10">
            <FallbackImage
              alt="Hostel overview at Rashid Minhas Group of Schools Alipur"
              fallbackTitle="Hostel Overview"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              src="/images/campus/main-campus.jpg"
            />
          </FadeIn>
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Hostel overview"
              title="Study, Discipline and Supervised Living"
              description="The hostel environment supports students with structured routines, supervised study focus, mess facilities, prayer arrangements and respectful residential discipline."
            />
            <div className="mt-8 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-6">
              <ShieldCheck aria-hidden="true" className="mb-4 h-8 w-8 text-[#006B3F]" />
              <p className="text-sm leading-7 text-[#64748B]">
                Hostel wording is kept professional and safe: it communicates support, supervision and routine without
                exposing private student information.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Residential support"
            title="Hostel Life Essentials"
            description="A balanced residential routine gives students the structure they need for academic focus and personal discipline."
          />
          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hostelSections.map((section) => {
              const Icon = section.icon;

              return (
                <FadeIn className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm" key={section.title}>
                  <div className="relative aspect-[16/10]">
                    <FallbackImage
                      alt={`${section.title} in hostel life`}
                      fallbackTitle={section.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      src={section.image}
                    />
                  </div>
                  <div className="p-6">
                    <Icon aria-hidden="true" className="mb-4 h-8 w-8 text-[#006B3F]" />
                    <h2 className="text-xl font-black text-[#111827]">{section.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-[#64748B]">
                      {section.title} supports a safe, focused and disciplined residential experience for students.
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
              <h2 className="text-3xl font-black">Hostel Inquiry</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                Families can contact the admission office for hostel availability, routines and campus guidance.
              </p>
              <div className="mt-8">
                <Button href="/admissions" variant="secondary">Ask About Hostel</Button>
              </div>
            </FadeIn>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                "/images/campus/main-campus.jpg",
                "/images/campus/campus-entrance.jpg",
                "/images/hero/school-building-flag.jpg",
              ].map((image) => (
                <FadeIn className="relative h-[240px] overflow-hidden rounded-lg" key={image}>
                  <FallbackImage
                    alt="Hostel gallery preview"
                    fallbackTitle="Hostel Life"
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    src={image}
                  />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}


