export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Campuses", href: "/campuses" },
  { label: "Academics", href: "/academics" },
  { label: "Achievements", href: "/achievements" },
  { label: "Facilities", href: "/facilities" },
  { label: "Hostel", href: "/hostel-life" },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
] as const;

export const navGroups = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Campuses", href: "/campuses" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    items: [
      { label: "Academics", href: "/academics" },
      { label: "Facilities", href: "/facilities" },
      { label: "Hostel Life", href: "/hostel-life" },
    ],
  },
  {
    label: "Results",
    href: "/achievements",
    items: [
      { label: "Achievements", href: "/achievements" },
      { label: "Position Holders", href: "/position-holders" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Student Life",
    href: "/sports-events",
    items: [
      { label: "Sports & Events", href: "/sports-events" },
      { label: "Gallery", href: "/gallery" },
      { label: "Hostel Life", href: "/hostel-life" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    items: [
      { label: "Admissions", href: "/admissions" },
      { label: "Contact", href: "/contact" },
    ],
  },
  { label: "Contact", href: "/contact" },
] as const;
