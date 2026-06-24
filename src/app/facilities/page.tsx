import { Bed, BookOpen, CircleDot, ClipboardCheck, FlaskConical, Monitor, Trophy, Utensils, Video } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { ImageFeatureCard } from "@/components/shared/ImageFeatureCard";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Facilities | Labs, Library, Hostel, Sports & Online Classes",
  description:
    "Explore facilities at Rashid Minhas Group of Schools Alipur including labs, library, online classes, parent meetings, hostel, sports and prayer facility.",
  path: "/facilities",
  keywords: ["Rashid Minhas facilities", "school with hostel in Alipur", "science labs Alipur", "computer lab Alipur"],
});

const facilityDetails = [
  {
    title: "Library",
    category: "Reading",
    icon: BookOpen,
    image: "/images/gallery/student-recognition-events.jpg",
    description: "A supervised reading culture that supports board preparation, confidence and daily study habits.",
  },
  {
    title: "Physics Lab",
    category: "Science Lab",
    icon: FlaskConical,
    image: "/images/campus/arsh-campus.jpg",
    description: "Practical learning for mechanics, optics, electricity and board-level experiments.",
  },
  {
    title: "Chemistry Lab",
    category: "Science Lab",
    icon: FlaskConical,
    image: "/images/campus/main-campus.jpg",
    description: "Safe and structured practical work for chemistry concepts and board preparation.",
  },
  {
    title: "Biology Lab",
    category: "Science Lab",
    icon: FlaskConical,
    image: "/images/campus/zain-campus.jpg",
    description: "Focused practical support for biology diagrams, observation and board-level preparation.",
  },
  {
    title: "Computer Lab",
    category: "Technology",
    icon: Monitor,
    image: "/images/gallery/computer-lab.jpg",
    description: "Technology-based learning for ICS, digital skills, online testing and academic support.",
  },
  {
    title: "Online Classes",
    category: "Digital Learning",
    icon: Video,
    image: "/images/gallery/online-classes.jpg",
    description: "Digital support for tests, lectures, follow-up learning and stronger academic continuity.",
  },
  {
    title: "Parent Meetings",
    category: "Communication",
    icon: ClipboardCheck,
    image: "/images/gallery/board-topper-ceremony.jpg",
    description: "Clear communication between parents and school for progress tracking and discipline.",
  },
  {
    title: "Prayer Facility",
    category: "Values",
    icon: CircleDot,
    image: "/images/hero/school-building-flag.jpg",
    description: "A respectful campus environment where character, faith and discipline remain connected.",
  },
  {
    title: "Mess / Food",
    category: "Hostel Support",
    icon: Utensils,
    image: "/images/campus/campus-entrance.jpg",
    description: "Daily routine support for hostel students with a focus on care, order and supervision.",
  },
  {
    title: "Hostel",
    category: "Residential Life",
    icon: Bed,
    image: "/images/campus/main-campus.jpg",
    description: "Supervised residential support for students who need focused academic routines.",
  },
  {
    title: "Sports Facilities",
    category: "Student Life",
    icon: Trophy,
    image: "/images/sports/sports-festival-2025-1.jpg",
    description: "Sports activities build confidence, teamwork, discipline and healthy competition.",
  },
];

export default function FacilitiesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Facilities"
        title="Labs, Library, Hostel, Sports & Online Classes"
        description="A practical support system for academic focus, student discipline, parent communication, residential life and co-curricular growth."
        image="/images/campus/main-campus.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Facilities overview"
            title="Facilities for Focused School Life"
            description="The campus experience supports study, assessment, supervision, healthful routines, prayer, sports and parent communication."
          />
          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {facilityDetails.slice(0, 9).map(({ icon: _Icon, ...facility }) => (
              <ImageFeatureCard key={facility.title} {...facility} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {facilityDetails.map((facility, index) => {
            const Icon = facility.icon;
            const reverse = index % 2 === 1;

            return (
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center" key={facility.title}>
                <FadeIn className={reverse ? "lg:order-2" : ""}>
                  <div className="relative h-[320px] overflow-hidden rounded-lg shadow-xl shadow-[#111827]/10">
                    <FallbackImage
                      alt={`${facility.title} at Rashid Minhas Group of Schools Alipur`}
                      className="transition duration-500 hover:scale-105"
                      fallbackTitle={`${facility.title} - Image Coming Soon`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      src={facility.image}
                    />
                  </div>
                </FadeIn>
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#006B3F]/10 px-3 py-1 text-xs font-black uppercase tracking-wide text-[#006B3F]">
                    <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                    {facility.category}
                  </span>
                  <h2 className="mt-5 text-3xl font-black text-[#111827]">{facility.title}</h2>
                  <p className="mt-5 text-base leading-8 text-[#64748B]">{facility.description}</p>
                  {facility.title === "Hostel" && (
                    <div className="mt-8">
                      <Button href="/hostel-life">Explore Hostel Life</Button>
                    </div>
                  )}
                </FadeIn>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Facilities gallery"
            title="Daily Life and Support Spaces"
            description="Facility visuals use approved image folders and polished fallbacks wherever official media is not yet available."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facilityDetails.slice(0, 8).map((facility) => (
              <FadeIn className="relative h-[220px] overflow-hidden rounded-lg" key={facility.title}>
                <FallbackImage
                  alt={`${facility.title} gallery preview`}
                  fallbackTitle={`${facility.title} - Image Coming Soon`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  src={facility.image}
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}


