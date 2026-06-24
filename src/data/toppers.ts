export type Topper = {
  name: string;
  marks: string;
  year: string;
  group: string;
  achievement: string;
  image: string;
  category: "Matric" | "Intermediate" | "First Year" | "ICS" | "Pre-Medical" | "Pre-Engineering" | "Girls";
};

export const toppers: Topper[] = [
  {
    name: "M. Taqi Islam",
    marks: "1176/1200",
    year: "2025",
    group: "Matric",
    achievement: "High Achiever",
    image: "/images/toppers/m-taqi-islam-2025.jpg",
    category: "Matric",
  },
  {
    name: "Noor Al Huda",
    marks: "1162/1200",
    year: "2025",
    group: "Matric",
    achievement: "High Achiever",
    image: "/images/toppers/noor-al-huda-2025.jpg",
    category: "Girls",
  },
  {
    name: "Syed Burhan Haider Kazmi",
    marks: "1168/1200",
    year: "2025",
    group: "Matric",
    achievement: "High Achiever",
    image: "/images/toppers/saad-shabbir-2023.jpg",
    category: "Matric",
  },
  {
    name: "M. Ali Mehdi",
    marks: "1148/1200",
    year: "2025",
    group: "ICS Group",
    achievement: "1st Board Position ICS Group",
    image: "/images/toppers/ali-mehdi-2025.jpg",
    category: "ICS",
  },
  {
    name: "M. Umar Hanif",
    marks: "544/570",
    year: "2025",
    group: "Pre-Engineering",
    achievement: "Position Highlight",
    image: "/images/toppers/umar-hanif-2025.jpg",
    category: "Pre-Engineering",
  },
  {
    name: "Saad Shabbir Pahore",
    marks: "1055/1100",
    year: "2023",
    group: "Intermediate",
    achievement: "High Achiever",
    image: "/images/toppers/saad-shabbir-2023.jpg",
    category: "Intermediate",
  },
  {
    name: "Khawaja M. Ali Mehdi",
    marks: "536/560",
    year: "2024",
    group: "First Year",
    achievement: "High Achiever",
    image: "/images/toppers/khawaja-ali-mehdi-2024.jpg",
    category: "First Year",
  },
  {
    name: "M. Atif Faisan",
    marks: "531/555",
    year: "2024",
    group: "First Year",
    achievement: "High Achiever",
    image: "/images/toppers/atif-faisan-2024.jpg",
    category: "First Year",
  },
  {
    name: "Mahien Fatima",
    marks: "519/555",
    year: "2024",
    group: "Girls Result",
    achievement: "Girls Campus Achiever",
    image: "/images/toppers/mahien-fatima-2024.jpg",
    category: "Girls",
  },
];

