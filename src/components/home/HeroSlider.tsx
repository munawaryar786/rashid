"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, Building2, ChevronRight, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/shared/Button";
import { FallbackImage } from "@/components/shared/FallbackImage";
import { LogoBadge } from "@/components/shared/LogoBadge";
import { site } from "@/data/site";

const slides = [
  {
    title: "Building Minhasians Since 1990",
    subtitle: "Discipline. Excellence. Pride.",
    description:
      "Rashid Minhas Group of Schools Alipur is a trusted academic institution known for board excellence, disciplined learning, modern campuses, and student success.",
    image: "/images/hero/hero-campus.jpg",
    primary: { label: "Apply for Admission", href: "/admissions" },
    secondary: { label: "View Achievements", href: "/achievements" },
  },
  {
    title: "Where Students Are Achievers",
    subtitle: "A legacy of strong results in BISE Dera Ghazi Khan",
    description: "Focused board preparation, disciplined routines, and proud position holders.",
    image: "/images/hero/hero-results.jpg",
    primary: { label: "View Position Holders", href: "/position-holders" },
    secondary: { label: "Explore Results", href: "/achievements" },
  },
  {
    title: "A Multi-Campus Learning Environment",
    subtitle: "Zain Campus, Arsh Campus, Fahad Campus & Girls Campus",
    description: "Purpose-built academic spaces for foundational, matric, higher secondary, and girls education.",
    image: "/images/hero/hero-students.jpg",
    primary: { label: "Explore Campuses", href: "/campuses" },
    secondary: { label: "View Academics", href: "/academics" },
  },
  {
    title: "Leadership That Builds Achievers",
    subtitle: "Guided by Mr. Abdul Ghafoor Malik and a dedicated academic leadership team",
    description: "A leadership culture rooted in discipline, character, confidence, and board success.",
    image: "/images/hero/hero-leadership.jpg",
    primary: { label: "Meet Our Leadership", href: "/leadership" },
    secondary: { label: "About Us", href: "/about" },
  },
  {
    title: "Beyond Classrooms",
    subtitle: "Sports, discipline, confidence, teamwork and student life",
    description: "Student life includes events, sports, recognition ceremonies, and supervised personal growth.",
    image: "/images/hero/hero-sports.jpg",
    primary: { label: "View Sports & Events", href: "/sports-events" },
    secondary: { label: "Gallery", href: "/gallery" },
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const goToPrevious = () => setActive((current) => (current === 0 ? slides.length - 1 : current - 1));
  const goToNext = () => setActive((current) => (current + 1) % slides.length);

  return (
    <section className="relative min-h-[calc(100vh-120px)] overflow-hidden bg-[#111827] text-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.title}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <FallbackImage
            alt={slide.title}
            className="opacity-75"
            fallbackTitle={slide.title}
            fill
            priority
            sizes="100vw"
            src={slide.image}
            wrapperClassName="h-full w-full"
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,107,63,0.92)_0%,rgba(17,24,39,0.72)_48%,rgba(17,24,39,0.35)_100%)]"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            animate={{ scale: 1.06 }}
            transition={{ duration: 6.5, ease: "easeOut" }}
          />
        </motion.div>
      </AnimatePresence>

      <LogoBadge className="absolute right-8 top-10 hidden opacity-20 lg:inline-flex" size="lg" />

      <div className="relative mx-auto grid min-h-[calc(100vh-120px)] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${slide.title}-content`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/12 px-4 py-2 text-sm font-semibold backdrop-blur">
              <LogoBadge size="sm" />
              <span>{site.since}</span>
              <ChevronRight aria-hidden="true" className="h-4 w-4 text-[#FACC15]" />
              <span>{site.tagline}</span>
            </div>
            <h1 className="max-w-4xl text-4xl font-black tracking-normal sm:text-5xl lg:text-7xl">{slide.title}</h1>
            <p className="mt-5 max-w-3xl text-xl font-semibold text-[#FACC15] md:text-2xl">{slide.subtitle}</p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 md:text-lg">{slide.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={slide.primary.href} variant="secondary">
                {slide.primary.label}
              </Button>
              <Button href={slide.secondary.href} variant="light">
                {slide.secondary.label}
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="hidden rounded-lg border border-white/18 bg-white/12 p-5 shadow-2xl backdrop-blur lg:block"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <Award aria-hidden="true" className="h-9 w-9 text-[#FACC15]" />
            <span className="rounded-full bg-[#FACC15] px-3 py-1 text-xs font-black text-[#111827]">BISE DG Khan</span>
          </div>

          <div className="mt-5 space-y-3">
            <div className="rounded-lg border border-white/15 bg-white/12 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-white/80">Matric 2025 Result</p>
                <span className="rounded-full bg-[#006B3F] px-2.5 py-1 text-xs font-black text-white">Matric</span>
              </div>
              <p className="mt-2 text-3xl font-black text-white">92.20%</p>
            </div>

            <div className="rounded-lg border border-white/15 bg-white/12 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-white/80">Intermediate / HSSC</p>
                <span className="rounded-full bg-[#FACC15] px-2.5 py-1 text-xs font-black text-[#111827]">Board</span>
              </div>
              <p className="mt-2 text-2xl font-black text-white">Board Excellence</p>
              <p className="mt-1 text-xs font-semibold text-white/70">Position holders and strong HSSC highlights</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-white">
              <Building2 aria-hidden="true" className="mr-1 inline h-3.5 w-3.5 text-[#FACC15]" />
              Multi-Campus
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-white">
              <Award aria-hidden="true" className="mr-1 inline h-3.5 w-3.5 text-[#FACC15]" />
              Board Excellence
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-white">
              <ShieldCheck aria-hidden="true" className="mr-1 inline h-3.5 w-3.5 text-[#FACC15]" />
              Disciplined Learning
            </span>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3">
        <button
          aria-label="Previous slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur transition hover:bg-white hover:text-[#111827]"
          onClick={goToPrevious}
          type="button"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2">
          {slides.map((item, index) => (
            <button
              aria-label={`Show slide ${index + 1}: ${item.title}`}
              className={`h-2.5 rounded-full transition-all ${active === index ? "w-8 bg-[#FACC15]" : "w-2.5 bg-white/55"}`}
              key={item.title}
              onClick={() => setActive(index)}
              type="button"
            />
          ))}
        </div>
        <button
          aria-label="Next slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white backdrop-blur transition hover:bg-white hover:text-[#111827]"
          onClick={goToNext}
          type="button"
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

