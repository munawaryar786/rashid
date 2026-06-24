import { Flag, ShieldCheck, Star } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/shared/Button";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { site } from "@/data/site";

export function AboutPreview() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <FadeIn className="relative rounded-lg bg-[#006B3F] p-8 text-white shadow-2xl shadow-[#006B3F]/15">
          <LogoBadge className="mb-8" size="lg" />
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">{site.since}</p>
          <h2 className="mt-4 text-3xl font-black">Proud to be a Minhasian</h2>
          <p className="urdu mt-5 text-2xl text-[#FACC15]">سکول ہو تو صرف منہاس</p>
          <p className="mt-6 text-sm leading-7 text-white/82">
            Inspired by courage, discipline, and national pride, the institution carries a name that reminds students
            to lead with character as well as academic excellence.
          </p>
        </FadeIn>
        <div>
          <SectionHeading
            align="left"
            eyebrow="About the institution"
            title="A Legacy of Discipline, Excellence & Pride"
            description="Rashid Minhas Group of Schools Alipur combines disciplined academics, result-focused preparation, student leadership, and co-curricular development to prepare confident and successful students."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Rashid Minhas Shaheed inspiration", icon: Flag },
              { label: "Southern Punjab identity", icon: Star },
              { label: "Proud Minhasian values", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-5 shadow-sm" key={item.label}>
                  <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-[#006B3F]" />
                  <p className="text-sm font-bold leading-6 text-[#111827]">{item.label}</p>
                </FadeIn>
              );
            })}
          </div>
          <FadeIn className="mt-8">
            <Button href="/about">Learn More About Us</Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
