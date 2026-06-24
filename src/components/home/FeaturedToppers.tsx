import { Button } from "@/components/shared/Button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TopperCard } from "@/components/shared/TopperCard";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { toppers } from "@/data/toppers";

export function FeaturedToppers() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Position holders"
          title="Featured Board Achievers"
          description="Proud students whose performance reflects disciplined preparation and academic confidence."
        />
        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {toppers.map((topper) => (
            <TopperCard key={`${topper.name}-${topper.year}`} topper={topper} />
          ))}
        </StaggerContainer>
        <div className="mt-10 text-center">
          <Button href="/position-holders">View All Position Holders</Button>
        </div>
      </div>
    </section>
  );
}
