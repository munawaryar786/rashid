import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { EducationalOrganizationSchema } from "@/components/seo/EducationalOrganizationSchema";
import { site } from "@/data/site";

const ogImage = `https://${site.website}${site.ogImage}`;

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.website}`),
  title: {
    default: "Rashid Minhas Group of Schools Alipur",
    template: "%s | Rashid Minhas Group of Schools Alipur",
  },
  description:
    "Rashid Minhas Group of Schools Alipur is a disciplined, result-focused, multi-campus school system in Alipur with academics, achievements, hostel, sports and admissions support.",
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
  icons: {
    icon: site.logo,
    shortcut: site.logo,
    apple: site.logo,
  },
  openGraph: {
    title: site.name,
    description:
      "Since 1990, Rashid Minhas Group of Schools Alipur has focused on discipline, academic excellence, leadership, campuses, hostel and student achievement.",
    url: `https://${site.website}`,
    siteName: site.name,
    images: [{ url: ogImage, width: 1200, height: 630, alt: `${site.name} official website` }],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: "Discipline. Excellence. Pride. Rashid Minhas Group of Schools Alipur.",
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <EducationalOrganizationSchema />
        <TopBar />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
