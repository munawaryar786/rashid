import { Camera, ImageIcon, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { GalleryGrid } from "@/components/shared/GalleryGrid";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Gallery | Rashid Minhas Group of Schools Alipur",
  description:
    "View gallery images from Rashid Minhas Group of Schools Alipur including results, toppers, campus, sports, events, leadership, hostel and girls campus.",
  path: "/gallery",
  keywords: ["Rashid Minhas gallery", "Rashid Minhas School photos", "Rashid Minhas sports events gallery"],
});

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="School Life, Results, Campuses and Events"
        description="Browse approved visuals across results, toppers, campus life, sports, events, leadership, hostel and girls campus categories."
        image="/images/gallery/student-recognition-events.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <Camera aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
              <h2 className="text-xl font-black text-[#111827]">Filtered Browsing</h2>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">Use categories to quickly browse the gallery.</p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <ImageIcon aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
              <h2 className="text-xl font-black text-[#111827]">Lightbox Preview</h2>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">Open each image in a clean modal preview.</p>
            </FadeIn>
            <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <ShieldCheck aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
              <h2 className="text-xl font-black text-[#111827]">Privacy Safe</h2>
              <p className="mt-3 text-sm leading-7 text-[#64748B]">Result visuals are not transcribed for private identifiers.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Masonry gallery"
            title="Explore the Gallery"
            description="Filter by Results, Toppers, Campus, Sports, Events, Leadership, Hostel and Girls Campus."
          />
          <div className="mt-12">
            <GalleryGrid />
          </div>
        </div>
      </section>

      <AdmissionCTA />
    </main>
  );
}
