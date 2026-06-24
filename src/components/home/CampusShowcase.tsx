import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { Button } from "@/components/shared/Button";
import { CampusCard } from "@/components/shared/CampusCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { campuses } from "@/data/campuses";

export function CampusShowcase() {
  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Multi-campus system"
          title="Our Campuses"
          description="Distinct academic environments for foundational learning, board preparation, higher secondary classes, and girls education."
        />
        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {campuses.map((campus) => (
            <CampusCard campus={campus} key={campus.name} />
          ))}
        </StaggerContainer>
        <div className="mt-10 text-center">
          <Button href="/campuses">Explore Campuses</Button>
        </div>
      </div>
    </section>
  );
}
