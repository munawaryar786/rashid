import { Award, Dumbbell, Medal, Trophy, Users } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { EventCard } from "@/components/shared/EventCard";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { events } from "@/data/events";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Sports & Events | Annual Sports Festival & Student Life",
  description:
    "Explore sports and events at Rashid Minhas Group of Schools Alipur including annual sports festivals, cricket, volleyball, badminton, table tennis and prize distribution.",
  path: "/sports-events",
  keywords: ["Rashid Minhas sports", "Annual Sports Festival Alipur", "student events Rashid Minhas School"],
});

const sportsSections = [
  { title: "Annual Sports Festival 2024", category: "Sports Festival", image: "/images/sports/sports-festival-2024-1.jpg" },
  { title: "Annual Sports Festival 2025", category: "Sports Festival", image: "/images/sports/sports-festival-2025-1.jpg" },
  { title: "Cricket Teams", category: "Cricket", image: "/images/sports/cricket-team-1.jpg" },
  { title: "Volleyball", category: "Team Sports", image: "/images/sports/sports-festival-2024-2.jpg" },
  { title: "Badminton", category: "Indoor Sports", image: "/images/sports/sports-festival-2024-1.jpg" },
  { title: "Table Tennis", category: "Indoor Sports", image: "/images/sports/sports-festival-2024-1.jpg" },
  { title: "Prize Distribution", category: "Recognition", image: "/images/gallery/prize-distribution.jpg" },
  { title: "Leadership and Guests", category: "Events", image: "/images/sports/sports-guests-1.jpg" },
];

const benefits = [
  { title: "Confidence", icon: Trophy },
  { title: "Teamwork", icon: Users },
  { title: "Discipline", icon: Medal },
  { title: "Fitness", icon: Dumbbell },
];

export default function SportsEventsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Sports & events"
        title="Annual Sports Festival & Student Life"
        description="Sports, ceremonies and student events help build confidence, teamwork, discipline, leadership and school pride."
        image="/images/sports/sports-festival-2025-1.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Beyond classrooms"
              title="Student Life with Confidence and Teamwork"
              description="Sports and events at Rashid Minhas Group of Schools help students build confidence, teamwork, discipline and leadership."
            />
            <div className="mt-8">
              <Button href="/gallery">View Events Gallery</Button>
            </div>
          </FadeIn>
          <StaggerContainer className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-6 shadow-sm" key={benefit.title}>
                  <Icon aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
                  <h2 className="text-xl font-black text-[#111827]">{benefit.title}</h2>
                </FadeIn>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Events"
            title="Sports and Recognition Moments"
            description="Annual sports festivals, team games, prize distribution and student ceremonies are presented with approved media and polished fallbacks."
          />
          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sportsSections.map((item) => (
              <EventCard category={item.category} image={item.image} key={item.title} title={item.title} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="grid gap-4 sm:grid-cols-2">
              {sportsSections.slice(0, 4).map((item) => (
                <FadeIn className="relative min-h-[240px] overflow-hidden rounded-lg" key={item.title}>
                  <FallbackImage
                    alt={item.title}
                    fallbackTitle={item.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    src={item.image}
                  />
                </FadeIn>
              ))}
            </div>
            <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
              <Award aria-hidden="true" className="mb-5 h-10 w-10 text-[#FACC15]" />
              <h2 className="text-3xl font-black">Events Gallery</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                Sports and event images are categorized in the gallery for easy browsing across campus life, ceremonies
                and student activities.
              </p>
              <div className="mt-8">
                <Button href="/gallery" variant="secondary">Open Gallery</Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}

