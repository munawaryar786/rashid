import { Trophy } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Button } from "@/components/shared/Button";
import { EventCard } from "@/components/shared/EventCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { events } from "@/data/events";

const sportsItems = [
  { title: "Annual Sports Festival", category: "Sports", image: "/images/sports/sports-festival-2025-1.jpg" },
  { title: "Cricket", category: "Teamwork", image: "/images/sports/cricket-team-1.jpg" },
  { title: "Volleyball", category: "Confidence", image: "/images/sports/sports-festival-2024-2.jpg" },
  { title: "Badminton", category: "Fitness", image: "/images/sports/sports-festival-2024-1.jpg" },
  { title: "Prize Distribution", category: "Recognition", image: "/images/gallery/prize-distribution.jpg" },
  { title: "Student Ceremonies", category: "Events", image: "/images/gallery/student-recognition-events.jpg" },
];

export function SportsPreview() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Sports & events"
            title="Learning Beyond Classrooms"
            description="Sports and events at Rashid Minhas Group of Schools help students build confidence, teamwork, discipline and leadership."
          />
          <FadeIn className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-6">
            <Trophy aria-hidden="true" className="mb-4 h-8 w-8 text-[#006B3F]" />
            <p className="text-sm leading-7 text-[#64748B]">
              Annual festivals, cricket, volleyball, badminton, prize distribution and student ceremonies keep school
              life active, confident and memorable.
            </p>
          </FadeIn>
        </div>
        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sportsItems.map((item) => (
            <EventCard category={item.category} image={item.image} key={item.title} title={item.title} />
          ))}
        </StaggerContainer>
        <div className="mt-10 text-center">
          <Button href="/sports-events">View Sports & Events</Button>
        </div>
      </div>
    </section>
  );
}

