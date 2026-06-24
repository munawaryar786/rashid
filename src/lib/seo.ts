import type { Metadata } from "next";
import { site } from "@/data/site";

const defaultKeywords = [
  "Rashid Minhas Group of Schools Alipur",
  "Rashid Minhas School Alipur",
  "Best school in Alipur",
  "BISE DG Khan school",
  "FSc College Alipur",
  "Matric school Alipur",
  "School with hostel in Alipur",
  "Rashid Minhas Higher Secondary School Ali Pur",
];

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export function createMetadata({ title, description, path = "/", keywords = [] }: SeoInput): Metadata {
  const url = `https://${site.website}${path}`;
  const image = `https://${site.website}${site.ogImage}`;

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name} official website` }],
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
