export type GalleryCategory =
  | "Results"
  | "Toppers"
  | "Campus"
  | "Sports"
  | "Events"
  | "Leadership"
  | "Hostel"
  | "Girls Campus";

export const galleryImages: { title: string; category: GalleryCategory; image: string }[] = [
  { title: "Main Campus", category: "Campus", image: "/images/campus/main-campus.jpg" },
  { title: "Matric 2025 Result", category: "Results", image: "/images/results/matric-2025-main-result.jpg" },
  { title: "Featured Topper", category: "Toppers", image: "/images/toppers/m-taqi-islam-2025.jpg" },
  { title: "Sports Festival", category: "Sports", image: "/images/sports/sports-festival-2025-1.jpg" },
  { title: "Leadership", category: "Leadership", image: "/images/leadership/leadership-group.jpg" },
  { title: "Hostel Life", category: "Hostel", image: "/images/campus/main-campus.jpg" },
  { title: "Girls Campus", category: "Girls Campus", image: "/images/campus/zain-campus.jpg" },
];


