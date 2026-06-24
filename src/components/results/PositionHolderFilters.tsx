"use client";

import { useMemo, useState } from "react";
import { StaggerContainer } from "@/components/animations/StaggerContainer";
import { TopperCard } from "@/components/shared/TopperCard";
import { toppers } from "@/data/toppers";

const filters = [
  "All",
  "Matric",
  "Intermediate",
  "First Year",
  "ICS",
  "Pre-Medical",
  "Pre-Engineering",
  "Girls",
] as const;

type Filter = (typeof filters)[number];

export function PositionHolderFilters() {
  const [active, setActive] = useState<Filter>("All");

  const filteredToppers = useMemo(() => {
    if (active === "All") return toppers;
    return toppers.filter((topper) => topper.category === active);
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2">
        {filters.map((filter) => (
          <button
            className={`min-h-11 rounded-full border px-4 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
              active === filter
                ? "border-[#006B3F] bg-[#006B3F] text-white"
                : "border-[#E5E7EB] bg-white text-[#111827] hover:border-[#006B3F] hover:bg-[#006B3F] hover:text-white"
            }`}
            key={filter}
            onClick={() => setActive(filter)}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>

      {filteredToppers.length > 0 ? (
        <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredToppers.map((topper) => (
            <TopperCard key={`${topper.name}-${topper.year}`} topper={topper} />
          ))}
        </StaggerContainer>
      ) : (
        <div className="mt-10 rounded-lg border border-[#E5E7EB] bg-white p-8 text-center shadow-sm">
          <p className="text-sm font-semibold text-[#64748B]">
            No approved static topper data is available for this category yet.
          </p>
        </div>
      )}
    </div>
  );
}
