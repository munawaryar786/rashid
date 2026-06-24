import { Award, BookOpen, Building2, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { LogoBadge } from "@/components/shared/LogoBadge";

const highlights = [
  { label: "Academic Excellence", icon: Award },
  { label: "Discipline & Character", icon: ShieldCheck },
  { label: "Modern Campuses", icon: Building2 },
  { label: "Board Success", icon: BookOpen },
];

export function CEOMessage() {
  return (
    <section className="relative overflow-hidden bg-white py-20">
      <LogoBadge className="absolute -right-8 top-12 opacity-10" size="lg" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <FadeIn className="relative min-h-[460px] overflow-hidden rounded-lg shadow-2xl shadow-[#111827]/10">
          <FallbackImage
            alt="Mr. Abdul Ghafoor Malik, Chief Executive and Founder"
            fallbackTitle="Mr. Abdul Ghafoor Malik"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            src="/images/leadership/abdul-ghafoor-malik.jpg"
          />
          <div className="absolute bottom-5 left-5 rounded-lg bg-white/95 p-5 shadow-xl backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#006B3F]">Chief Executive</p>
            <p className="mt-1 text-lg font-black text-[#111827]">Mr. Abdul Ghafoor Malik</p>
          </div>
        </FadeIn>

        <FadeIn>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">Message from the Chief Executive</p>
          <h2 className="mt-4 text-3xl font-black tracking-normal text-[#111827] md:text-5xl">
            Mr. Abdul Ghafoor Malik
          </h2>
          <p className="mt-3 text-lg font-semibold text-[#006B3F]">Chief Executive & Founder of Institute</p>
          <p className="mt-6 text-base leading-8 text-[#64748B]">
            At Rashid Minhas Group of Schools Alipur, our mission is to build disciplined, confident, and academically
            strong students who can lead with knowledge, character, and national pride. We believe that education is not
            only about marks, but about shaping responsible, capable, and proud Minhasians.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div className="flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4" key={item.label}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FACC15]/25 text-[#006B3F]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold text-[#111827]">{item.label}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-8 font-serif text-2xl italic text-[#006B3F]">Abdul Ghafoor Malik</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/leadership">Read Full Message</Button>
            <Button href="/leadership" variant="secondary">
              Meet Our Leadership
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
