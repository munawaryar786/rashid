import { site } from "@/data/site";

export function EducationalOrganizationSchema() {
  const sameAs = Object.values(site.social).filter((href) => href && href !== "#");
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    alternateName: site.alternateName,
    url: `https://${site.website}`,
    logo: `https://${site.website}${site.logo}`,
    image: `https://${site.website}${site.ogImage}`,
    slogan: site.tagline,
    foundingDate: "1990",
    address: {
      "@type": "PostalAddress",
      streetAddress: "College Chowk / Panjnad Road",
      addressLocality: "Alipur",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    telephone: site.phones,
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
