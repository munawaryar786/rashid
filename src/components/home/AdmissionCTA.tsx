import { Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/shared/Button";
import { CallButton } from "@/components/shared/CallButton";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { site } from "@/data/site";

export function AdmissionCTA() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="relative overflow-hidden rounded-lg bg-[linear-gradient(135deg,#006B3F_0%,#08764a_58%,#FACC15_160%)] p-8 text-white shadow-2xl shadow-[#006B3F]/20 md:p-12">
          <LogoBadge className="absolute -right-8 -top-8 opacity-15" size="lg" />
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">Admissions Open</p>
            <h2 className="mt-4 text-3xl font-black tracking-normal md:text-5xl">Start Your Minhasian Journey Today</h2>
            <p className="mt-5 text-base leading-8 text-white/84 md:text-lg">
              Admissions are open for students seeking disciplined learning, academic excellence, strong board
              preparation and a proud school community.
            </p>
          </div>
          <div className="relative mt-8 flex flex-wrap gap-4">
            <Button href="/admissions" variant="secondary">
              Apply Now
            </Button>
            <WhatsAppButton message="Assalam o Alaikum, I want to apply for admission at Rashid Minhas Group of Schools Alipur." />
            <CallButton phone={site.phones[0]} />
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3 text-sm text-white/80">
            {site.phones.map((phone) => (
              <a className="group inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white transition hover:bg-[#FACC15] hover:text-[#111827]" href={`tel:${phone}`} key={phone}>
                <Phone aria-hidden="true" className="h-4 w-4 text-[#FACC15] transition group-hover:text-[#006B3F]" />
                {phone}
              </a>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}




