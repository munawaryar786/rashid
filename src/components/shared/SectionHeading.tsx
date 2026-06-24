import { FadeIn } from "@/components/animations/FadeIn";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <FadeIn
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "mx-0 text-left",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#006B3F]">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold tracking-normal text-[#111827] md:text-4xl">{title}</h2>
      <span
        aria-hidden="true"
        className={cn(
          "mt-4 block h-1 w-20 rounded-full bg-[#FACC15]",
          align === "center" && "mx-auto",
        )}
      />
      {description && <p className="mt-5 text-base leading-7 text-[#64748B] md:text-lg">{description}</p>}
    </FadeIn>
  );
}
