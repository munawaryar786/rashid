import { Award, BookOpen, Building2, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { leadership } from "@/data/leadership";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Leadership | Rashid Minhas Group of Schools Alipur",
  description:
    "Meet the leadership of Rashid Minhas Group of Schools Alipur, including Mr. Abdul Ghafoor Malik and the academic leadership team.",
  path: "/leadership",
  keywords: ["Rashid Minhas School leadership", "Abdul Ghafoor Malik", "Rashid Minhas Group of Schools principals"],
});

const highlights = [
  { label: "Academic Excellence", icon: Award },
  { label: "Discipline & Character", icon: ShieldCheck },
  { label: "Modern Campuses", icon: Building2 },
  { label: "Board Success", icon: BookOpen },
];

export default function LeadershipPage() {
  const ceo = leadership[0];

  return (
    <main>
      <PageHero
        eyebrow="Leadership"
        title="Leadership Behind the Legacy"
        description="A committed leadership team guiding disciplined learning, board success, student confidence and proud Minhasian values."
        image="/images/leadership/leadership-group.jpg"
      />

      <section className="relative overflow-hidden bg-white py-20">
        <LogoBadge className="absolute -right-8 top-12 opacity-10" size="lg" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <FadeIn className="relative min-h-[500px] overflow-hidden rounded-lg shadow-2xl shadow-[#111827]/10">
            <FallbackImage
              alt={`${ceo.name}, ${ceo.role}`}
              fallbackTitle={ceo.name}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              src={ceo.image}
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/95 p-5 shadow-xl backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#006B3F]">Chief Executive</p>
              <h2 className="mt-1 text-xl font-black text-[#111827]">{ceo.name}</h2>
              <p className="mt-1 text-sm font-semibold text-[#64748B]">{ceo.role}</p>
            </div>
          </FadeIn>

          <FadeIn>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">CEO profile</p>
            <h2 className="mt-4 text-3xl font-black tracking-normal text-[#111827] md:text-5xl">{ceo.name}</h2>
            <p className="mt-3 text-lg font-semibold text-[#006B3F]">{ceo.role}</p>
            <p className="mt-6 text-base leading-8 text-[#64748B]">
              Mr. Abdul Ghafoor Malik represents the founding vision of Rashid Minhas Group of Schools Alipur: a school
              system where discipline, academic seriousness, character building and national pride work together.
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
            <div className="mt-8">
              <Button href="/admissions">Admission Information</Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">Full message</p>
            <h2 className="mt-4 text-3xl font-black text-[#111827]">Message from the Chief Executive</h2>
            <p className="mt-6 text-base leading-8 text-[#64748B]">
              At Rashid Minhas Group of Schools Alipur, our mission is to build disciplined, confident, and
              academically strong students who can lead with knowledge, character, and national pride. We believe that
              education is not only about marks, but about shaping responsible, capable, and proud Minhasians.
            </p>
            <p className="mt-6 text-base leading-8 text-[#64748B]">
              Our campuses are designed to support focused study, respectful student behavior, teacher guidance, and
              the confidence students need for board examinations and future professional pathways.
            </p>
            <p className="mt-8 font-serif text-2xl italic text-[#006B3F]">Abdul Ghafoor Malik</p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership cards"
            title="Academic Leadership Team"
            description="The leadership team supports campus discipline, academic preparation and student achievement."
          />
          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {leadership.map((member) => (
              <FadeIn className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm" key={member.name}>
                <div className="relative aspect-[4/4]">
                  <FallbackImage
                    alt={`${member.name}, ${member.role}`}
                    fallbackTitle={member.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    src={member.image}
                  />
                  <LogoBadge className="absolute bottom-4 right-4" size="sm" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-black text-[#111827]">{member.name}</h3>
                  <p className="mt-2 text-sm font-semibold text-[#006B3F]">{member.role}</p>
                </div>
              </FadeIn>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
              <Users aria-hidden="true" className="mb-5 h-10 w-10 text-[#FACC15]" />
              <h2 className="text-3xl font-black">Academic Team</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                Teachers, coordinators and campus teams work together to maintain classroom discipline, assessment
                routines, parent communication and result-focused preparation.
              </p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
              <GraduationCap aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
              <h2 className="text-3xl font-black text-[#111827]">Leadership Gallery</h2>
              <p className="mt-5 text-sm leading-7 text-[#64748B]">
                Leadership visuals will use approved images from the leadership folder and avoid broken media through
                the site fallback image system.
              </p>
              <div className="mt-8">
                <Button href="/gallery">View Gallery</Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}
