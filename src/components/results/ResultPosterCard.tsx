import { ImageIcon } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { FallbackImage } from "@/components/shared/FallbackImage";

type ResultPosterCardProps = {
  title: string;
  image: string;
  year: string;
};

export function ResultPosterCard({ title, image, year }: ResultPosterCardProps) {
  return (
    <FadeIn className="group overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/5]">
        <FallbackImage
          alt={`${title} promotional result poster`}
          className="transition duration-700 group-hover:scale-105"
          fallbackTitle={title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={image}
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#FACC15] px-3 py-1 text-xs font-black text-[#111827]">
          {year}
        </span>
      </div>
      <div className="p-5">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#006B3F]/8 text-[#006B3F]">
          <ImageIcon aria-hidden="true" className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-black text-[#111827]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#64748B]">
          Promotional achievement visual. Private student identifiers are not extracted or displayed as text.
        </p>
      </div>
    </FadeIn>
  );
}
