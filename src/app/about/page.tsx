import { BookOpen, Flag, HeartHandshake, ShieldCheck, Star, Target, Trophy, Users } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Button } from "@/components/shared/Button";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { createMetadata } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata = createMetadata({
  title: "About Rashid Minhas Group of Schools Alipur | Since 1990",
  description:
    "Learn about Rashid Minhas Group of Schools Alipur, its legacy since 1990, mission, vision, values, and Minhasian identity.",
  path: "/about",
  keywords: ["About Rashid Minhas Group of Schools Alipur", "Rashid Minhas School Alipur since 1990"],
});

const values = [
  { title: "Discipline", icon: ShieldCheck },
  { title: "Academic Excellence", icon: Trophy },
  { title: "Patriotism", icon: Flag },
  { title: "Character Building", icon: Star },
  { title: "Confidence", icon: Users },
  { title: "Respect", icon: HeartHandshake },
  { title: "Hard Work", icon: BookOpen },
  { title: "Leadership", icon: Target },
];

const reasons = [
  "A trusted academic legacy serving Alipur since 1990.",
  "Board-focused preparation for Matric, FSc, ICS and competitive pathways.",
  "Separate learning environments across Zain, Arsh, Fahad and Girls Campus.",
  "A student culture shaped by discipline, confidence and proud Minhasian values.",
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About us"
        title="About Rashid Minhas Group of Schools Alipur"
        description="A disciplined, result-focused and parent-trusted school system serving Alipur with academic excellence, strong leadership and proud Minhasian values."
        image="/images/campus/main-campus.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-2xl shadow-[#006B3F]/15">
            <LogoBadge className="mb-8" size="lg" />
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">{site.since}</p>
            <h2 className="mt-4 text-3xl font-black">Proud to be a Minhasian</h2>
            <p className="urdu mt-5 text-2xl text-[#FACC15]">سکول ہو تو صرف منہاس</p>
            <p className="mt-6 text-sm leading-7 text-white/82">
              The school carries a name linked with courage, duty and national pride, encouraging students to build
              strong academics along with character and confidence.
            </p>
          </FadeIn>
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Institution overview"
              title="A Legacy of Discipline, Excellence & Pride"
              description="Rashid Minhas Group of Schools Alipur combines disciplined academics, result-focused preparation, student leadership and co-curricular development to prepare confident, successful students."
            />
            <p className="mt-8 text-base leading-8 text-[#64748B]">
              Located around College Chowk and Panjnad Road in Alipur, District Muzaffargarh, the institution serves
              families seeking serious academic preparation, a respectful school culture, and a clear route from
              foundational classes to higher secondary study.
            </p>
            <div className="mt-8">
              <Button href="/admissions">Apply for Admission</Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
              <Flag aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
              <h2 className="text-2xl font-black text-[#111827]">Name Inspiration</h2>
              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                The name honors Pilot Officer Rashid Minhas Shaheed as a symbol of courage, sacrifice, discipline and
                national responsibility.
              </p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
              <Target aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
              <h2 className="text-2xl font-black text-[#111827]">Mission</h2>
              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                To develop disciplined, academically strong and confident students who can succeed with knowledge,
                character and national pride.
              </p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
              <Star aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
              <h2 className="text-2xl font-black text-[#111827]">Vision</h2>
              <p className="mt-4 text-sm leading-7 text-[#64748B]">
                To remain a leading academic institution in Southern Punjab known for board results, discipline and
                student achievement.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Core values"
            title="Values That Shape Minhasians"
            description="Every student experience is guided by character, discipline, respect, hard work and leadership."
          />
          <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm" key={value.title}>
                  <Icon aria-hidden="true" className="mb-5 h-8 w-8 text-[#006B3F]" />
                  <h3 className="text-lg font-black text-[#111827]">{value.title}</h3>
                </FadeIn>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why choose us"
            title="A School System Built for Results and Responsibility"
            description="Parents choose Rashid Minhas Group of Schools for a balanced focus on academics, values, discipline and student growth."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {reasons.map((reason, index) => (
              <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm" key={reason}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FACC15] text-sm font-black text-[#111827]">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm leading-7 text-[#64748B]">{reason}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}
