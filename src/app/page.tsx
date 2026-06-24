import { AboutPreview } from "@/components/home/AboutPreview";
import { AcademicPrograms } from "@/components/home/AcademicPrograms";
import { AchievementCounters } from "@/components/home/AchievementCounters";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";
import { CampusShowcase } from "@/components/home/CampusShowcase";
import { CEOMessage } from "@/components/home/CEOMessage";
import { FacilitiesPreview } from "@/components/home/FacilitiesPreview";
import { FeaturedToppers } from "@/components/home/FeaturedToppers";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HostelPreview } from "@/components/home/HostelPreview";
import { LeadershipPreview } from "@/components/home/LeadershipPreview";
import { SportsPreview } from "@/components/home/SportsPreview";
import { TrustStats } from "@/components/home/TrustStats";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Rashid Minhas Group of Schools Alipur | Since 1990",
  description:
    "Rashid Minhas Group of Schools Alipur is a disciplined, result-focused, multi-campus school system with strong board achievements, hostel facilities, sports, and admissions support.",
  path: "/",
  keywords: [
    "Rashid Minhas Group of Schools Alipur",
    "Rashid Minhas School Alipur",
    "Best school in Alipur",
    "BISE DG Khan school",
    "FSc College Alipur",
    "Matric school Alipur",
    "School with hostel in Alipur",
    "Rashid Minhas Higher Secondary School Ali Pur",
  ],
});

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <TrustStats />
      <AboutPreview />
      <CEOMessage />
      <AchievementCounters />
      <FeaturedToppers />
      <CampusShowcase />
      <AcademicPrograms />
      <FacilitiesPreview />
      <SportsPreview />
      <HostelPreview />
      <LeadershipPreview />
      <GalleryPreview />
      <AdmissionCTA />
    </main>
  );
}
