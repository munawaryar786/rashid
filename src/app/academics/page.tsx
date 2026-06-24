import {
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Microscope,
  Monitor,
  PenTool,
  Stethoscope,
} from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { ImageFeatureCard } from "@/components/shared/ImageFeatureCard";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { academicPrograms } from "@/data/academics";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Academics | Matric, FSc, ICS, MDCAT & ECAT Preparation",
  description:
    "Explore academic programs at Rashid Minhas Group of Schools Alipur including Primary, Middle, Matric Science, FSc, ICS, MDCAT and ECAT preparation.",
  path: "/academics",
  keywords: ["Matric school Alipur", "FSc College Alipur", "ICS Alipur", "MDCAT preparation Alipur", "ECAT preparation Alipur"],
});

const academicSections = [
  {
    title: "Primary / Middle",
    icon: BookOpen,
    image: "/images/hero/hero-students.jpg",
    body: "Early academic years focus on reading, writing, numeracy, discipline, confidence and classroom responsibility.",
  },
  {
    title: "Matric",
    icon: Microscope,
    image: "/images/campus/arsh-campus.jpg",
    body: "Matric Science preparation is structured around conceptual clarity, regular tests, board pattern practice and disciplined study routines.",
  },
  {
    title: "Intermediate / FSc",
    icon: GraduationCap,
    image: "/images/gallery/board-topper-ceremony.jpg",
    body: "Higher secondary students receive focused guidance for FSc programs, subject mastery and board examination readiness.",
  },
  {
    title: "Pre-Medical",
    icon: Stethoscope,
    image: "/images/campus/zain-campus.jpg",
    body: "Pre-Medical students are supported through biology, chemistry and physics preparation with assessment routines and academic monitoring.",
  },
  {
    title: "Pre-Engineering",
    icon: Calculator,
    image: "/images/campus/main-campus.jpg",
    body: "Pre-Engineering students build mathematical and science foundations for board success and engineering entrance pathways.",
  },
  {
    title: "ICS / Computer Science",
    icon: Monitor,
    image: "/images/gallery/computer-lab.jpg",
    body: "ICS students study computer science with a board-focused academic plan and a pathway toward technology-related study.",
  },
];

const assessmentPoints = [
  "Regular class tests and revision routines",
  "Board-pattern preparation and result tracking",
  "Parent meetings for academic communication",
  "Focused guidance for weak areas and high achievers",
];

export default function AcademicsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Academics"
        title="Matric, FSc, ICS, MDCAT & ECAT Preparation"
        description="A disciplined academic system supporting students from foundational classes to board preparation, higher secondary study and competitive pathways."
        image="/images/hero/hero-students.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic system"
            title="Programs Built for Serious Study"
            description="Each academic program is structured around discipline, assessment, teacher guidance, board success and student confidence."
          />
          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {academicPrograms.map((program) => (
              <ImageFeatureCard
                category="Program"
                description={program.description}
                image={program.image}
                key={program.name}
                title={program.name}
              />
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academic pathways"
            title="From Foundation to Higher Secondary"
            description="The academic journey is designed to move students from strong foundations into focused board preparation and future professional pathways."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {academicSections.map((section) => {
              const Icon = section.icon;

              return (
                <FadeIn className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm" key={section.title}>
                  <div className="relative h-[210px] overflow-hidden">
                    <FallbackImage
                      alt={`${section.title} academic pathway`}
                      className="transition duration-500 hover:scale-105"
                      fallbackTitle={section.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      src={section.image}
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-xs font-black uppercase tracking-wide text-[#006B3F] shadow-lg shadow-[#111827]/10">
                      <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                      Pathway
                    </span>
                  </div>
                  <div className="p-7">
                    <h2 className="text-2xl font-black text-[#111827]">{section.title}</h2>
                    <p className="mt-4 text-sm leading-7 text-[#64748B]">{section.body}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
            <Brain aria-hidden="true" className="mb-5 h-10 w-10 text-[#FACC15]" />
            <h2 className="text-3xl font-black">MDCAT & ECAT Preparation</h2>
            <p className="mt-5 text-sm leading-7 text-white/80">
              Competitive preparation supports students with focused study planning, conceptual revision, practice
              routines and confidence for entrance pathways.
            </p>
            <div className="mt-8">
              <Button href="/admissions" variant="secondary">Ask About Preparation</Button>
            </div>
          </FadeIn>
          <FadeIn className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-8 shadow-sm">
            <ClipboardCheck aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
            <h2 className="text-3xl font-black text-[#111827]">Testing and Assessment System</h2>
            <div className="mt-6 space-y-4">
              {assessmentPoints.map((point) => (
                <div className="flex gap-3" key={point}>
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#006B3F]" />
                  <p className="text-sm leading-6 text-[#64748B]">{point}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <FadeIn>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">Academic promise</p>
                <h2 className="mt-4 text-3xl font-black text-[#111827]">We Teach, You Learn</h2>
              </FadeIn>
              <FadeIn>
                <p className="text-base leading-8 text-[#64748B]">
                  The academic system is built around teacher guidance, classroom discipline, regular testing and
                  consistent parent communication so students can stay focused and prepared.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}
