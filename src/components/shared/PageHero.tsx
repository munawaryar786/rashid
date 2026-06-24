import { FadeIn } from "@/components/animations/FadeIn";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  className?: string;
};

const defaultHeroImage = "/images/hero/school-building-flag.jpg";

export function PageHero({ eyebrow, title, description, className }: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-[#111827] py-24 text-white md:py-32", className)}>
      <FallbackImage
        alt="Rashid Minhas Group of Schools Alipur campus building with Pakistan flag"
        className="scale-110 opacity-55 blur-[2px]"
        fallbackTitle={title}
        fill
        priority
        sizes="100vw"
        src={defaultHeroImage}
        wrapperClassName="absolute inset-0 -z-20 h-full w-full"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,107,63,0.9),rgba(17,24,39,0.72))]" />
      <LogoBadge className="absolute right-8 top-8 hidden opacity-20 md:inline-flex" size="lg" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FACC15]">{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-black tracking-normal md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/88 md:text-lg">{description}</p>
        </FadeIn>
      </div>
    </section>
  );
}
