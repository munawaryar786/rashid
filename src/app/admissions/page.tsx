import { BookOpen, CheckCircle2, ClipboardList, FileText, HelpCircle, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { AdmissionInquiryForm } from "@/components/forms/AdmissionInquiryForm";
import { Button } from "@/components/shared/Button";
import { CallButton } from "@/components/shared/CallButton";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { academicPrograms } from "@/data/academics";
import { campuses } from "@/data/campuses";
import { site } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Admissions | Apply to Rashid Minhas Group of Schools Alipur",
  description:
    "Admissions information for Rashid Minhas Group of Schools Alipur with programs, process, required documents, campus guidance, inquiry form, WhatsApp and call links.",
  path: "/admissions",
  keywords: ["Rashid Minhas admissions", "apply Rashid Minhas School Alipur", "school admission Alipur"],
});

const process = [
  "Contact admission office",
  "Select class/program",
  "Visit campus",
  "Submit documents",
  "Complete assessment/interview if required",
  "Confirm admission",
];

const documents = [
  "Student photographs",
  "B-Form / birth record copy",
  "Father / guardian CNIC copy",
  "Previous school result or leaving certificate if applicable",
  "Contact numbers for parent / guardian communication",
];

const faqs = [
  {
    question: "Is this form submitted online?",
    answer: "No. The form is frontend-only. It checks details locally and helps you prepare a WhatsApp inquiry.",
  },
  {
    question: "Which campus should I choose?",
    answer: "Choose by class level and student need, or select Need guidance so the admission office can guide you.",
  },
  {
    question: "Can I call directly?",
    answer: `Yes. The main admission number is ${site.phones[0]}, with additional contact numbers available on this page.`,
  },
];

export default function AdmissionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Admissions"
        title="Start Your Minhasian Journey Today"
        description="Admissions are open for students seeking disciplined learning, academic excellence, strong board preparation and a proud school community."
        image="/images/hero/hero-campus.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">Admissions Open</p>
            <h2 className="mt-4 text-3xl font-black">Apply with Confidence</h2>
            <p className="mt-5 text-sm leading-7 text-white/80">
              The admission office can guide families about class selection, campus preference, required documents,
              assessment needs and hostel inquiries.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WhatsAppButton message="Assalam o Alaikum, I want admission information for Rashid Minhas Group of Schools Alipur." />
              <CallButton phone={site.phones[0]} />
            </div>
          </FadeIn>
          <FadeIn className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-8 shadow-sm">
            <MapPin aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
            <h2 className="text-3xl font-black text-[#111827]">Admission Office</h2>
            <p className="mt-5 text-sm leading-7 text-[#64748B]">{site.address}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {site.phones.map((phone) => (
                <a
                  className="group inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-bold text-[#111827] transition hover:border-[#006B3F] hover:bg-[#006B3F] hover:text-white"
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  key={phone}
                >
                  <Phone aria-hidden="true" className="h-4 w-4 text-[#006B3F] transition group-hover:text-white" />
                  {phone}
                </a>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Programs and classes"
            title="Choose Your Academic Path"
            description="Admissions support students across foundational, board, higher secondary and preparation programs."
          />
          <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {academicPrograms.map((program) => (
              <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-5 shadow-sm" key={program.name}>
                <BookOpen aria-hidden="true" className="mb-4 h-7 w-7 text-[#006B3F]" />
                <h2 className="text-lg font-black text-[#111827]">{program.name}</h2>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">{program.description}</p>
              </FadeIn>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Admission process"
              title="Simple Steps to Admission"
              description="The process is designed to help families understand class placement, campus choice and required documents."
            />
            <div className="mt-8 space-y-4">
              {process.map((step, index) => (
                <FadeIn className="flex gap-4 rounded-lg border border-[#E5E7EB] bg-white p-5 shadow-sm" key={step}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FACC15] text-sm font-black text-[#111827]">
                    {index + 1}
                  </span>
                  <p className="pt-2 text-sm font-semibold leading-6 text-[#111827]">{step}</p>
                </FadeIn>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Required documents"
              title="Prepare These Documents"
              description="Bring relevant documents when visiting the campus or discussing admission with the office."
            />
            <div className="mt-8 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-6 shadow-sm">
              {documents.map((document) => (
                <p className="flex gap-3 border-b border-[#E5E7EB] py-4 text-sm leading-6 text-[#64748B] last:border-b-0" key={document}>
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#006B3F]" />
                  {document}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus selection"
            title="Select the Campus That Fits"
            description="Campus guidance is available for families who want help choosing the right environment."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {campuses.map((campus) => (
              <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm" key={campus.name}>
                <ClipboardList aria-hidden="true" className="mb-5 h-8 w-8 text-[#006B3F]" />
                <h2 className="text-xl font-black text-[#111827]">{campus.name}</h2>
                <p className="mt-2 text-sm font-semibold text-[#006B3F]">{campus.focus}</p>
                <p className="mt-3 text-sm leading-7 text-[#64748B]">{campus.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Frontend inquiry"
              title="Admission Inquiry Form"
              description="This form validates details in the browser only. It does not send data to any backend, database or API."
            />
            <div className="mt-8 rounded-lg border border-[#FACC15]/40 bg-[#FACC15]/15 p-5">
              <FileText aria-hidden="true" className="mb-3 h-6 w-6 text-[#006B3F]" />
              <p className="text-sm font-semibold leading-7 text-[#111827]">
                After checking the form, use the WhatsApp button to send a prepared message to the admission office.
              </p>
            </div>
          </FadeIn>
          <AdmissionInquiryForm />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Admission Questions" description="Quick guidance for common admission queries." />
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm" key={faq.question}>
                <HelpCircle aria-hidden="true" className="mb-4 h-7 w-7 text-[#006B3F]" />
                <h2 className="text-lg font-black text-[#111827]">{faq.question}</h2>
                <p className="mt-3 text-sm leading-7 text-[#64748B]">{faq.answer}</p>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/contact">Contact Admission Office</Button>
          </div>
        </div>
      </section>
    </main>
  );
}

