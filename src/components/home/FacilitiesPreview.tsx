"use client";

import { Bed, BookOpen, CircleDot, ClipboardCheck, FlaskConical, Monitor, Trophy, Utensils, Video } from "lucide-react";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { ImageFeatureCard } from "@/components/shared/ImageFeatureCard";
import { SectionHeading } from "@/components/shared/SectionHeading";

const featuredFacilities = [
  {
    title: "Library",
    category: "Reading",
    icon: BookOpen,
    image: "/images/gallery/student-recognition-events.jpg",
    description: "A supervised reading culture that supports board preparation, confidence and daily study habits.",
  },
  {
    title: "Science Labs",
    category: "Practical Work",
    icon: FlaskConical,
    image: "/images/campus/arsh-campus.jpg",
    description: "Structured practical learning for physics, chemistry, biology and board-level concepts.",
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
    title: "Mess / Food",
    category: "Hostel Support",
    icon: Utensils,
    image: "/images/campus/main-campus.jpg",
    description: "Daily routine support for hostel students with a focus on care, order and supervision.",
  },
  {
    title: "Prayer Facility",
    category: "Values",
    icon: CircleDot,
    image: "/images/hero/school-building-flag.jpg",
    description: "A respectful campus environment where character, faith and discipline remain connected.",
  },
  {
    title: "Hostel",
    category: "Residential Life",
    icon: Bed,
    image: "/images/campus/campus-entrance.jpg",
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

export function FacilitiesPreview() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Student support"
          title="Facilities for Daily Academic Life"
          description="Learning spaces, labs, parent communication, hostel support, food arrangements, prayer space, and sports facilities."
        />
        <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredFacilities.map((facility) => (
            <ImageFeatureCard key={facility.title} {...facility} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
