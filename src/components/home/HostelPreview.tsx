import { Bed, BookOpen, Clock, ShieldCheck, Utensils } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { SectionHeading } from "@/components/shared/SectionHeading";

const points = [
  { label: "Structured routines", icon: Clock },
  { label: "Supervised study", icon: BookOpen },
  { label: "Mess facilities", icon: Utensils },
  { label: "Disciplined living", icon: ShieldCheck },
];

export function HostelPreview() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <FadeIn>
          <SectionHeading
            align="left"
            eyebrow="Hostel life"
            title="A Disciplined Residential Environment"
            description="The hostel environment supports students with structured routines, study focus, mess facilities, prayer arrangements and supervised living."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((item) => {
              const Icon = item.icon;

              return (
                <div className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm" key={item.label}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#006B3F] text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-[#111827]">{item.label}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-8">
            <Button href="/hostel-life">Explore Hostel Life</Button>
          </div>
        </FadeIn>
        <FadeIn className="relative h-[430px] overflow-hidden rounded-lg shadow-2xl shadow-[#111827]/10">
          <FallbackImage
            alt="Hostel life at Rashid Minhas Group of Schools Alipur"
            fallbackTitle="Hostel Life"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            src="/images/campus/main-campus.jpg"
          />
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#006B3F] shadow">
            <Bed aria-hidden="true" className="h-4 w-4" />
            Hostel Facility
          </div>
        </FadeIn>
      </div>
    </section>
  );
}


