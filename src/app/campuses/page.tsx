import { Building2, CheckCircle2, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { CampusCard } from "@/components/shared/CampusCard";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { campuses } from "@/data/campuses";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Campuses | Zain, Arsh, Fahad & Girls Campus",
  description:
    "Explore Rashid Minhas Group of Schools Alipur campuses including Zain Campus, Arsh Campus, Fahad Campus and Girls Campus.",
  path: "/campuses",
  keywords: ["Rashid Minhas campuses", "Zain Campus", "Arsh Campus", "Fahad Campus", "Girls Campus Alipur"],
});

const campusDetails = [
  {
    name: "Zain Campus",
    image: "/images/campus/zain-campus.jpg",
    icon: Users,
    body: "A focused environment for foundational, primary and middle-level learning with routines that build discipline early.",
  },
  {
    name: "Arsh Campus",
    image: "/images/campus/arsh-campus.jpg",
    icon: ShieldCheck,
    body: "A disciplined academic setting for Matric preparation, board-focused learning and steady assessment.",
  },
  {
    name: "Fahad Campus",
    image: "/images/campus/arsh-campus.jpg",
    icon: GraduationCap,
    body: "A higher secondary environment for FSc, ICS, Pre-Medical and Pre-Engineering students.",
  },
  {
    name: "Girls Campus",
    image: "/images/campus/zain-campus.jpg",
    icon: CheckCircle2,
    body: "A separate and secure academic environment supporting female students with focused learning.",
  },
];

export default function CampusesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Campuses"
        title="Zain, Arsh, Fahad & Girls Campus"
        description="A multi-campus academic system designed for focused learning at every stage, from foundational classes to higher secondary study."
        image="/images/campus/campus-entrance.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Multi-campus overview"
            title="Purpose-Built Learning Environments"
            description="Each campus has a clear academic role, helping students study in an environment that matches their class level, preparation needs and personal development."
          />
          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {campuses.map((campus) => (
              <CampusCard campus={campus} key={campus.name} />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {campusDetails.map((campus, index) => {
            const Icon = campus.icon;
            const reverse = index % 2 === 1;

            return (
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center" key={campus.name}>
                <FadeIn className={reverse ? "lg:order-2" : ""}>
                  <div className="relative min-h-[360px] overflow-hidden rounded-lg shadow-xl shadow-[#111827]/10">
                    <FallbackImage
                      alt={`${campus.name} building`}
                      fallbackTitle={campus.name}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      src={campus.image}
                    />
                  </div>
                </FadeIn>
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
                  <Icon aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
                  <h2 className="text-3xl font-black text-[#111827]">{campus.name}</h2>
                  <p className="mt-5 text-base leading-8 text-[#64748B]">{campus.body}</p>
                  <div className="mt-8">
                    <Button href="/admissions">Ask About This Campus</Button>
                  </div>
                </FadeIn>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus comparison"
            title="Clear Academic Focus by Campus"
            description="Families can choose the campus pathway that best fits class level, academic goals and student needs."
          />
          <div className="mt-12 overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm">
            <div className="grid bg-[#006B3F] p-4 text-sm font-bold text-white md:grid-cols-4">
              <span>Campus</span>
              <span>Focus</span>
              <span>Environment</span>
              <span>Best For</span>
            </div>
            {campuses.map((campus) => (
              <div className="grid gap-2 border-t border-[#E5E7EB] p-4 text-sm text-[#64748B] md:grid-cols-4" key={campus.name}>
                <strong className="text-[#111827]">{campus.name}</strong>
                <span>{campus.focus}</span>
                <span>Disciplined and student-focused</span>
                <span>{campus.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
              <Building2 aria-hidden="true" className="mb-5 h-10 w-10 text-[#FACC15]" />
              <h2 className="text-3xl font-black">Campus Gallery</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                Campus visuals use approved building and campus images only, with clean logo fallbacks wherever an image
                is not yet available.
              </p>
              <div className="mt-8">
                <Button href="/gallery" variant="secondary">View Campus Gallery</Button>
              </div>
            </FadeIn>
            <div className="grid gap-4 sm:grid-cols-2">
              {campuses.slice(0, 4).map((campus) => (
                <FadeIn className="relative h-[220px] overflow-hidden rounded-lg" key={campus.name}>
                  <FallbackImage
                    alt={`${campus.name} gallery preview`}
                    fallbackTitle={campus.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    src={campus.image}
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

