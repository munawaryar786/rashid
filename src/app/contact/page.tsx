import { Camera, Mail, MapPin, MessageCircle, Phone, Play, Share2 } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/shared/Button";
import { CallButton } from "@/components/shared/CallButton";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { site } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Rashid Minhas Group of Schools Alipur",
  description:
    "Contact Rashid Minhas Group of Schools Alipur by phone, WhatsApp, address, contact form, social links and map location.",
  path: "/contact",
  keywords: ["Contact Rashid Minhas School Alipur", "Rashid Minhas phone number", "Rashid Minhas address"],
});

const contactCards = [
  { title: "Admission Office", value: site.phones[0], icon: Phone, href: `tel:${site.phones[0].replace(/[^\d+]/g, "")}` },
  { title: "WhatsApp", value: site.phones[0], icon: MessageCircle, href: `https://wa.me/${site.whatsapp}` },
  { title: "Address", value: "College Chowk / Panjnad Road, Alipur", icon: MapPin, href: "#map" },
  { title: "Email", value: "info@rashidminhasschool.com.pk", icon: Mail, href: "mailto:info@rashidminhasschool.com.pk" },
];

const socialLinks = [
  { label: "Facebook", href: site.social.facebook, icon: Share2 },
  { label: "Instagram", href: site.social.instagram, icon: Camera },
  { label: "YouTube", href: site.social.youtube, icon: Play },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Contact Rashid Minhas Group of Schools Alipur"
        description="Reach the admission office, call directly, open WhatsApp, visit the campus area or send a frontend-only contact message."
        image="/images/campus/campus-entrance.jpg"
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Get in touch"
            title="Contact Cards"
            description="Use the fastest available option for admissions, campus guidance or general information."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => {
              const Icon = card.icon;

              return (
                <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg" key={card.title}>
                  <Icon aria-hidden="true" className="mb-5 h-9 w-9 text-[#006B3F]" />
                  <h2 className="text-lg font-black text-[#111827]">{card.title}</h2>
                  <Link className="mt-3 block rounded-md text-sm font-semibold leading-6 text-[#64748B] transition hover:text-[#004B2D]" href={card.href}>
                    {card.value}
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Phone numbers"
              title="Call the School Office"
              description="Use the listed contact numbers for admissions, campus guidance, hostel inquiry and general information."
            />
            <div className="mt-8 grid gap-3">
              {site.phones.map((phone) => (
                <a
                  className="group inline-flex min-h-12 items-center gap-3 rounded-lg border border-[#E5E7EB] bg-white px-5 text-sm font-bold text-[#111827] shadow-sm transition hover:border-[#006B3F] hover:bg-[#006B3F] hover:text-white"
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  key={phone}
                >
                  <Phone aria-hidden="true" className="h-5 w-5 text-[#006B3F] transition group-hover:text-white" />
                  {phone}
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CallButton phone={site.phones[0]} />
              <WhatsAppButton />
            </div>
          </FadeIn>
          <FadeIn className="rounded-lg border border-[#E5E7EB] bg-white p-8 shadow-sm">
            <MapPin aria-hidden="true" className="mb-5 h-10 w-10 text-[#006B3F]" />
            <h2 className="text-3xl font-black text-[#111827]">Address</h2>
            <p className="mt-5 text-base leading-8 text-[#64748B]">{site.address}</p>
            <div className="mt-8">
              <Button href="#map">View Map Section</Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <FadeIn>
            <SectionHeading
              align="left"
              eyebrow="Frontend contact"
              title="Send a Message"
              description="This form validates your message in the browser only. It does not submit to any backend, database or API route."
            />
            <div className="mt-8">
              <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">Social Links</h2>
              <div className="mt-4 flex gap-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      aria-label={item.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#006B3F] transition hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#111827]"
                      href={item.href}
                      key={item.label}
                    >
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </FadeIn>
          <ContactForm />
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20" id="map">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Map"
                title="Campus Area"
                description="College Chowk / Panjnad Road, Alipur, District Muzaffargarh, Punjab, Pakistan."
              />
            </FadeIn>
            <FadeIn className="flex min-h-80 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white p-8 text-center shadow-sm">
              <div>
                <MapPin aria-hidden="true" className="mx-auto mb-5 h-12 w-12 text-[#006B3F]" />
                <h2 className="text-2xl font-black text-[#111827]">Google Map Placeholder</h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-[#64748B]">
                  A frontend-only map section for Rashid Minhas Group of Schools Alipur. No backend service is required.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn className="rounded-lg bg-[#006B3F] p-8 text-white shadow-xl shadow-[#006B3F]/15">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">WhatsApp CTA</p>
            <h2 className="mt-4 text-3xl font-black">Need Admission Guidance?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/80">
              Open WhatsApp or call the school office for quick guidance about admissions, campuses, programs and hostel life.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <WhatsAppButton />
              <CallButton phone={site.phones[0]} />
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}


