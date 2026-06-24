;;# Rashid Minhas Group of Schools Alipur — Frontend Master Prompt Book

## How to Use This File

Give this complete file to Codex / AI coding agent inside the project root. The agent must follow this document strictly and build the website phase by phase.

The final deliverable is a complete **frontend-only** premium school website for:

**Rashid Minhas Group of Schools Alipur**

The website must look like a real professional institutional website, not a generic AI-generated template.

---

# 1. Project Identity

## Institution Name

**Rashid Minhas Group of Schools Alipur**

## Also Known As

**Rashid Minhas Higher Secondary School Ali Pur**

## Location

**College Chowk / Panjnad Road area, Alipur, District Muzaffargarh, Punjab, Pakistan**

## Brand Lines

Use these lines across the website professionally:

- Since 1990
- Proud to be a Minhasian
- Do the Right, Fear No Man
- Where Students Are Achievers
- We Teach, You Learn
- سکول ہو تو صرف منہاس

## Main Contact Numbers

Use these across header, footer, contact page, admission CTA, and WhatsApp links:

- 0334-7675556
- 0333-7675556
- 0302-7777092
- 0332-7675556

## Public Website / Domain Mentioned In Material

**rashidminhasschool.com.pk**

---

# 2. Absolute Scope

Build **frontend only**.

## Do Not Build

- No backend
- No database
- No authentication
- No admin panel
- No CMS
- No real API routes
- No payment system
- No server-side form submission
- No fake login
- No fake dashboard

## Build

- Static professional frontend website
- Static data files in `src/data`
- Frontend-only forms with validation
- WhatsApp click-to-chat links
- Call buttons
- Mailto fallback if needed
- SEO metadata
- Responsive pages
- Animations
- Gallery
- Hero slider
- Professional layout

---

# 3. Technology Requirements

Use:

- Next.js App Router
- React
- TypeScript
- TailwindCSS
- Framer Motion
- Lucide React icons
- Next.js Image component
- Static data files
- Responsive design
- SEO metadata per page

Do not use backend packages unless needed for frontend build only.

---

# 4. Design Standard

The website must feel:

- Premium
- Real
- Institutional
- Academic
- Parent-friendly
- Student-focused
- Result-focused
- Trust-building
- Modern
- Fast
- Professional
- Not AI-generated
- Not copied from a generic template

Every section must look hand-crafted and aligned with the school brand.

---

# 5. Color Scheme

Use a 3-color primary identity based on the logo.

## Primary Colors

### White

Hex:

```txt
#FFFFFF
```

Usage:

- Main background
- Cards
- Clean sections
- Readability

### Golden Yellow

Hex:

```txt
#FACC15
```

Usage:

- Achievement highlights
- Topper badges
- CTA accents
- Underlines
- Icons
- Button highlights
- Logo-inspired accents

### Deep Green

Hex:

```txt
#006B3F
```

Usage:

- Primary buttons
- Navbar active state
- Section badges
- Footer
- Headings accents
- Hover states

## Supporting Neutrals

Use only as supporting colors:

```txt
Dark Text: #111827
Muted Text: #64748B
Light Background: #F8FAFC
Border: #E5E7EB
```

Do not make the UI red-heavy. Red can appear only inside uploaded images or small alert/admission badges.

---

# 6. Typography

Use modern readable fonts.

## English

Use:

- Inter
- Poppins

## Urdu

Use:

- Noto Nastaliq Urdu
- Noto Sans Arabic fallback

Urdu lines must be elegant and readable. Do not make them cramped.

---

# 7. Logo Usage Rules

The school logo is very important. Use it prominently but professionally.

Use logo in:

1. Header
2. Mobile menu
3. Footer
4. Hero slider watermark
5. Hero badge
6. CEO section background watermark
7. Achievement cards
8. Topper cards
9. Campus cards
10. Admissions CTA
11. Gallery modal watermark if modal exists
12. Favicon
13. Loading/preloader screen if implemented

Do not randomly overuse the logo. It must look intentional and premium.

## Header Logo Layout

Header left should include:

- Logo image
- School name: Rashid Minhas Group of Schools
- Small line: Since 1990

---

# 8. Image Handling Instructions

Use image paths according to folder and filename. Do not guess identity only from visual content.

If image filenames are available, use them directly. If an image is missing, show a clean fallback card with logo and gradient background. Never show broken images.

## Required Image Folders

```txt
public/
  images/
    logo/
    hero/
    campus/
    results/
    toppers/
    leadership/
    sports/
    hostel/
    gallery/
```

## Recommended Image Names

```txt
public/images/logo/
  school-logo.png
  school-logo-white.png
```

```txt
public/images/hero/
  hero-campus.jpg
  hero-results.jpg
  hero-sports.jpg
  hero-leadership.jpg
  hero-students.jpg
```

```txt
public/images/campus/
  main-campus.jpg
  campus-entrance.jpg
  arsh-campus.jpg
  zain-campus.jpg
  fahad-campus.jpg
  girls-campus.jpg
```

```txt
public/images/results/
  matric-2025-main-result.jpg
  matric-2025-100-percent-result.jpg
  intermediate-2023-result.jpg
  first-year-2024-result.jpg
  girls-result-2024.jpg
  umar-hanif-2025-result.jpg
```

```txt
public/images/toppers/
  m-taqi-islam-2025.jpg
  noor-al-huda-2025.jpg
  syed-burhan-haider-2025.jpg
  ali-mehdi-2025.jpg
  umar-hanif-2025.jpg
  saad-shabbir-2023.jpg
  khawaja-ali-mehdi-2024.jpg
  atif-faisan-2024.jpg
  mahien-fatima-2024.jpg
```

```txt
public/images/leadership/
  abdul-ghafoor-malik.jpg
  fahad-babar-malik.jpg
  zain-babar-malik.jpg
  leadership-group.jpg
```

```txt
public/images/sports/
  sports-festival-2024-1.jpg
  sports-festival-2024-2.jpg
  sports-festival-2025-1.jpg
  cricket-team-1.jpg
  sports-guests-1.jpg
```

```txt
public/images/hostel/
  hostel-1.jpg
  hostel-room-1.jpg
  hostel-mess-1.jpg
```

## Critical Image Identity Rule

Use:

- `/images/leadership/abdul-ghafoor-malik.jpg` for Mr. Abdul Ghafoor Malik
- `/images/leadership/fahad-babar-malik.jpg` for Engr. Fahad Babar Malik
- `/images/leadership/zain-babar-malik.jpg` for Zain Babar Malik
- `/images/results/*` only for result posters
- `/images/toppers/*` only for topper cards
- `/images/sports/*` only for sports/events
- `/images/campus/*` only for campus/building sections
- `/images/logo/school-logo.png` for logo placements

Do not extract roll numbers, registration numbers, or private identifiers from result images. Use only approved static data from `src/data`.

---

# 9. Privacy and Safety Rules

Many uploaded images include students. Treat them professionally.

Do not display:

- Roll numbers
- Registration numbers
- Private identifiers
- Sensitive student records

Use result posters as promotional/achievement visuals only.

For student names and marks, use static data provided in `src/data`.

Do not invent student results.

---

# 10. Required Pages

Build these required pages:

1. Home
2. About Us
3. Leadership
4. Campuses
5. Academics
6. Achievements
7. Position Holders
8. Facilities
9. Hostel Life
10. Sports & Events
11. Gallery
12. Admissions
13. Contact

Optional only after required pages are done:

14. Minhasians / Alumni
15. Community Welfare

Do not start optional pages before required pages are complete.

---

# 11. Project Structure

Use this structure:

```txt
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    sitemap.ts
    robots.ts

    about/
      page.tsx

    leadership/
      page.tsx

    campuses/
      page.tsx

    academics/
      page.tsx

    achievements/
      page.tsx

    position-holders/
      page.tsx

    facilities/
      page.tsx

    hostel-life/
      page.tsx

    sports-events/
      page.tsx

    gallery/
      page.tsx

    admissions/
      page.tsx

    contact/
      page.tsx

  components/
    layout/
      TopBar.tsx
      Navbar.tsx
      MobileMenu.tsx
      Footer.tsx

    animations/
      FadeIn.tsx
      StaggerContainer.tsx
      RevealImage.tsx
      AnimatedCounter.tsx

    home/
      HeroSlider.tsx
      TrustStats.tsx
      AboutPreview.tsx
      CEOMessage.tsx
      AchievementCounters.tsx
      FeaturedToppers.tsx
      CampusShowcase.tsx
      AcademicPrograms.tsx
      FacilitiesPreview.tsx
      SportsPreview.tsx
      HostelPreview.tsx
      LeadershipPreview.tsx
      GalleryPreview.tsx
      AdmissionCTA.tsx

    shared/
      SectionHeading.tsx
      Button.tsx
      TopperCard.tsx
      CampusCard.tsx
      FacilityCard.tsx
      EventCard.tsx
      GalleryGrid.tsx
      PageHero.tsx
      WhatsAppButton.tsx
      CallButton.tsx
      LogoBadge.tsx
      FallbackImage.tsx

  data/
    site.ts
    nav.ts
    achievements.ts
    toppers.ts
    campuses.ts
    facilities.ts
    events.ts
    gallery.ts
    leadership.ts
    academics.ts

  lib/
    seo.ts
    utils.ts
```

---

# 12. Global Layout

## Top Announcement Bar

Add a slim top bar.

Left side:

- Admissions Open
- College Chowk Alipur

Right side:

- 0334-7675556
- WhatsApp
- Facebook
- Instagram
- YouTube

## Navbar

Build sticky premium navbar.

Requirements:

- Transparent on top of homepage
- Glass/white background after scroll
- Smooth shadow after scroll
- Logo shrink after scroll
- Active nav item with green/yellow underline
- Smooth hover underline animation
- Mobile slide menu
- Call button
- WhatsApp button

Nav items:

- Home
- About
- Leadership
- Campuses
- Academics
- Achievements
- Facilities
- Hostel
- Gallery
- Admissions
- Contact

## Footer

Footer must be premium and complete.

Include:

- Logo
- School name
- Since 1990
- Short about text
- Quick links
- Academic links
- Contact numbers
- Address
- Social links
- WhatsApp button
- Google map placeholder/embed section
- Copyright

Footer background:

- Deep green or green gradient
- Yellow highlights
- White readable text
- Subtle logo watermark

---

# 13. Animation Requirements

Use Framer Motion.

Animations must be professional and smooth.

Required animations:

1. Fade-up on scroll
2. Staggered cards
3. Image reveal animation
4. Animated counters
5. Hero text slide-up
6. Hero image slow zoom
7. Button hover lift
8. Card hover shadow
9. Card upward movement on hover
10. Icon hover rotate/scale
11. Gallery image zoom on hover
12. Section heading underline reveal
13. Navbar scroll animation
14. Campus card hover glow
15. Topper card gold border hover

Animation settings:

```txt
Duration: 0.5s to 0.8s
Ease: easeOut
Viewport once: true
Stagger: 0.08s to 0.15s
```

Avoid childish or excessive animation. Keep it premium.

---

# 14. Home Page

Build Home page in exact order.

## 14.1 Top Announcement Bar

Content:

- Admissions Open
- College Chowk Alipur
- 0334-7675556
- WhatsApp link

## 14.2 Header

Professional sticky header with logo, navigation, call button, WhatsApp button.

## 14.3 Hero Slider

Full-width premium animated slider with 4–5 slides.

### Slide 1

Title:

**Building Minhasians Since 1990**

Subtitle:

**Discipline. Excellence. Pride.**

Description:

**Rashid Minhas Group of Schools Alipur is a trusted academic institution known for board excellence, disciplined learning, modern campuses, and student success.**

Buttons:

- Apply for Admission
- View Achievements

Background:

- Campus exterior

### Slide 2

Title:

**Where Students Are Achievers**

Subtitle:

**A legacy of strong results in BISE Dera Ghazi Khan**

Buttons:

- View Position Holders
- Explore Results

Background:

- Result/topper image

### Slide 3

Title:

**A Multi-Campus Learning Environment**

Subtitle:

**Zain Campus, Arsh Campus, Fahad Campus & Girls Campus**

Button:

- Explore Campuses

Background:

- Campus image

### Slide 4

Title:

**Leadership That Builds Achievers**

Subtitle:

**Guided by Mr. Abdul Ghafoor Malik and a dedicated academic leadership team**

Button:

- Meet Our Leadership

Background:

- CEO / leadership image

### Slide 5

Title:

**Beyond Classrooms**

Subtitle:

**Sports, discipline, confidence, teamwork and student life**

Button:

- View Sports & Events

Background:

- Sports festival image

Hero requirements:

- Auto slide
- Dots navigation
- Arrows
- Smooth fade/slide transition
- Dark gradient overlay
- Animated text
- Floating achievement card
- Logo watermark
- Mobile responsive

## 14.4 Trust Stats

Show 6 cards:

1. Since 1990
2. BISE DG Khan
3. Boys & Girls
4. Multi-Campus System
5. Hostel Facility
6. Board Position Holders

## 14.5 About Preview

Title:

**A Legacy of Discipline, Excellence & Pride**

Text:

**Rashid Minhas Group of Schools Alipur combines disciplined academics, result-focused preparation, student leadership, and co-curricular development to prepare confident and successful students.**

Include:

- Rashid Minhas Shaheed inspiration
- Southern Punjab identity
- Proud to be a Minhasian badge

Button:

- Learn More About Us

## 14.6 CEO / Founder Message

This section is mandatory.

Placement:

After About Preview or directly after Trust Stats.

Title:

**Message from the Chief Executive**

Name:

**Mr. Abdul Ghafoor Malik**

Title:

**Chief Executive & Founder of Institute**

Design:

- CEO image left
- Message right
- Logo watermark in background
- Since 1990 badge
- Signature-style name line

Message:

**At Rashid Minhas Group of Schools Alipur, our mission is to build disciplined, confident, and academically strong students who can lead with knowledge, character, and national pride. We believe that education is not only about marks, but about shaping responsible, capable, and proud Minhasians.**

Highlights:

- Academic Excellence
- Discipline & Character
- Modern Campuses
- Board Success

Buttons:

- Read Full Message
- Meet Our Leadership

## 14.7 Achievement Counters

Animated counters:

- 410 Appeared Students — Matric 2025
- 92.20% Result — Matric 2025
- 45 Students Above 1100 — Matric 2025
- 113 Students Above 1000 — Matric 2025
- 220 A+ Grades — First Year 2024
- 167 A+ Grades — Intermediate 2023
- 566 Appeared Students — Intermediate 2023
- 90.94% Result — Intermediate 2023

## 14.8 Featured Board Toppers

Title:

**Featured Board Achievers**

Cards:

1. M. Taqi Islam — 1176/1200 — Matric 2025
2. Noor Al Huda — 1162/1200 — Matric 2025
3. Syed Burhan Haider Kazmi — 1168/1200 — Matric 2025
4. M. Ali Mehdi — 1148/1200 — ICS Group
5. M. Umar Hanif — 544/570 — Pre-Engineering
6. Saad Shabbir Pahore — 1055/1100 — Intermediate 2023
7. Khawaja M. Ali Mehdi — 536/560 — First Year 2024
8. M. Atif Faisan — 531/555 — First Year 2024
9. Mahien Fatima — 519/555 — Girls result 2024

Each card:

- Image if available
- Name
- Marks
- Year
- Group
- Achievement
- Small logo badge
- Gold hover border

Button:

- View All Position Holders

## 14.9 Campus Showcase

Title:

**Our Campuses**

Cards:

1. Zain Campus
2. Arsh Campus
3. Fahad Campus
4. Girls Campus

Descriptions:

Zain Campus:

**A focused environment for foundational, primary and middle-level learning.**

Arsh Campus:

**A disciplined academic setting for Matric preparation and board-focused learning.**

Fahad Campus:

**A higher secondary environment for FSc, ICS, Pre-Medical and Pre-Engineering students.**

Girls Campus:

**A separate and secure academic environment supporting female students with focused learning.**

## 14.10 Academic Programs

Show cards:

- Primary
- Middle
- Matric Science
- FSc Pre-Medical
- FSc Pre-Engineering
- ICS / Computer Science
- MDCAT Preparation
- ECAT Preparation

## 14.11 Facilities Preview

Show facilities:

- Library
- Science Labs
- Computer Lab
- Online Classes
- Parent Meetings
- Mess / Food
- Prayer Facility
- Hostel
- Cricket
- Volleyball
- Badminton
- Table Tennis
- Snooker

## 14.12 Sports & Events Preview

Title:

**Learning Beyond Classrooms**

Text:

**Sports and events at Rashid Minhas Group of Schools help students build confidence, teamwork, discipline and leadership.**

Cards:

- Annual Sports Festival
- Cricket
- Volleyball
- Badminton
- Prize Distribution
- Student Ceremonies

## 14.13 Hostel Life Preview

Title:

**A Disciplined Residential Environment**

Text:

**The hostel environment supports students with structured routines, study focus, mess facilities, prayer arrangements and supervised living.**

## 14.14 Leadership Preview

Title:

**Leadership Behind the Legacy**

Cards:

1. Mr. Abdul Ghafoor Malik — Chief Executive & Founder
2. Engr. Fahad Babar Malik — Principal Arsh Campus
3. Zain Babar Malik — Principal Zain Campus

## 14.15 Gallery Preview

Show filtered preview categories:

- Results
- Toppers
- Campus
- Sports
- Events
- Leadership

## 14.16 Admission CTA

Title:

**Start Your Minhasian Journey Today**

Text:

**Admissions are open for students seeking disciplined learning, academic excellence, strong board preparation and a proud school community.**

Buttons:

- Apply Now
- WhatsApp Admission Office
- Call Now

Use logo watermark and green/yellow gradient.

---

# 15. About Page

SEO title:

**About Rashid Minhas Group of Schools Alipur | Since 1990**

Sections:

1. Page hero
2. Institution overview
3. Name inspiration: Pilot Officer Rashid Minhas Shaheed
4. Since 1990 legacy section
5. Mission
6. Vision
7. Core values
8. Why choose us
9. Proud to be a Minhasian section
10. Admission CTA

Core values:

- Discipline
- Academic Excellence
- Patriotism
- Character Building
- Confidence
- Respect
- Hard Work
- Leadership

---

# 16. Leadership Page

SEO title:

**Leadership | Rashid Minhas Group of Schools Alipur**

Sections:

1. Page hero
2. CEO profile
3. Full CEO message
4. Leadership cards
5. Academic team section
6. Leadership gallery
7. CTA

Leadership data:

- Mr. Abdul Ghafoor Malik — Chief Executive & Founder of Institute
- Engr. Fahad Babar Malik — Principal Arsh Campus
- Zain Babar Malik — Principal Zain Campus

---

# 17. Campuses Page

SEO title:

**Campuses | Zain, Arsh, Fahad & Girls Campus**

Sections:

1. Page hero
2. Multi-campus overview
3. Zain Campus section
4. Arsh Campus section
5. Fahad Campus section
6. Girls Campus section
7. Campus comparison grid
8. Campus gallery
9. Admission CTA

---

# 18. Academics Page

SEO title:

**Academics | Matric, FSc, ICS, MDCAT & ECAT Preparation**

Sections:

1. Page hero
2. Academic system overview
3. Primary / Middle
4. Matric
5. Intermediate / FSc
6. Pre-Medical
7. Pre-Engineering
8. ICS / Computer Science
9. MDCAT & ECAT preparation
10. Testing and assessment system
11. CTA

---

# 19. Achievements Page

SEO title:

**Achievements | BISE DG Khan Board Results & Academic Excellence**

Sections:

1. Page hero
2. Achievement counters
3. Year-wise timeline
4. Matric 2025 highlights
5. First Year 2024 highlights
6. Intermediate 2023 highlights
7. Girls achievements
8. Result poster gallery
9. CTA

Data:

## Matric 2025

- M. Taqi Islam — 1176/1200
- Syed Burhan Haider Kazmi — 1168/1200
- Noor Al Huda — 1162/1200
- 45 students above 1100
- 113 students above 1000
- 410 appeared
- 92.20% result

## Another 2025 Result Poster

- 100% result
- 38 appeared
- 12 students above 1000
- Noor Al Huda — 1162/1200

## First Year 2024

- Khawaja M. Ali Mehdi — 536/560
- M. Atif Faisan — 531/555
- 220 A+ grade students
- 61 students above 500

## Intermediate 2023

- Saad Shabbir Pahore — 1055/1100
- 566 appeared
- 90.94% result
- 167 A+ grade students
- 30 students above 1000

## 2025 Position Highlights

- M. Ali Mehdi — 1148/1200 — 1st Board Position ICS Group
- M. Umar Hanif — 544/570 — Pre-Engineering

---

# 20. Position Holders Page

SEO title:

**Position Holders | Rashid Minhas Group of Schools Alipur**

Sections:

1. Page hero
2. Featured toppers
3. Filter tabs:
   - All
   - Matric
   - Intermediate
   - First Year
   - ICS
   - Pre-Medical
   - Pre-Engineering
   - Girls
4. Topper cards
5. Result posters
6. CTA

Topper card:

- Image
- Name
- Marks
- Group
- Year
- Achievement badge
- School logo badge
- Gold hover glow

---

# 21. Facilities Page

SEO title:

**Facilities | Labs, Library, Hostel, Sports & Online Classes**

Sections:

1. Page hero
2. Facilities overview
3. Library
4. Science labs
5. Computer lab
6. Online classes
7. Parent meetings
8. Prayer facility
9. Mess / food
10. Sports facilities
11. Hostel preview
12. Gallery
13. CTA

Facilities:

- Library
- Online Classes
- Parent Meetings
- Mess / Food
- Prayer
- Snooker
- Volleyball
- Table Tennis
- Badminton
- Cricket
- Physics Lab
- Chemistry Lab
- Biology Lab
- Computer Lab
- Hostel

---

# 22. Hostel Life Page

SEO title:

**Hostel Life | Rashid Minhas Group of Schools Alipur**

Sections:

1. Page hero
2. Hostel overview
3. Room environment
4. Mess / food
5. Prayer facility
6. Supervised study
7. Discipline routine
8. Sports and recreation
9. Hostel gallery
10. Hostel inquiry CTA

Keep wording professional and safe.

---

# 23. Sports & Events Page

SEO title:

**Sports & Events | Annual Sports Festival & Student Life**

Sections:

1. Page hero
2. Annual Sports Festival 2024
3. Annual Sports Festival 2025
4. Cricket teams
5. Volleyball
6. Badminton
7. Table tennis
8. Prize distribution
9. Leadership and guests
10. Events gallery
11. CTA

---

# 24. Gallery Page

SEO title:

**Gallery | Rashid Minhas Group of Schools Alipur**

Sections:

1. Page hero
2. Filter buttons
3. Masonry gallery
4. Image modal/lightbox
5. CTA

Categories:

- All
- Results
- Toppers
- Campus
- Sports
- Events
- Leadership
- Hostel
- Girls Campus

Gallery hover:

- Slight zoom
- Dark overlay
- Category badge
- View icon

---

# 25. Admissions Page

SEO title:

**Admissions | Apply to Rashid Minhas Group of Schools Alipur**

Sections:

1. Page hero
2. Admissions open section
3. Programs/classes
4. Admission process
5. Required documents
6. Campus selection
7. Frontend inquiry form
8. WhatsApp CTA
9. Call CTA
10. FAQ section

Admission process:

1. Contact admission office
2. Select class/program
3. Visit campus
4. Submit documents
5. Complete assessment/interview if required
6. Confirm admission

Form fields:

- Student name
- Father/guardian name
- Class applying for
- Campus preference
- Phone number
- WhatsApp number
- Previous school
- Message

Form behavior:

- Frontend validation only
- Show success message
- Include WhatsApp button with prefilled message
- Do not send to backend

---

# 26. Contact Page

SEO title:

**Contact Rashid Minhas Group of Schools Alipur**

Sections:

1. Page hero
2. Contact cards
3. Phone numbers
4. Address
5. Social links
6. Frontend-only contact form
7. Google map section
8. WhatsApp CTA

Address:

**College Chowk / Panjnad Road, Alipur, District Muzaffargarh, Punjab, Pakistan**

---

# 27. Data Files

Create static data files.

## `src/data/site.ts`

Include:

- name
- shortName
- tagline
- address
- phone numbers
- WhatsApp number
- website
- social links placeholders
- logo path

## `src/data/toppers.ts`

Add:

```ts
{
  name: "M. Taqi Islam",
  marks: "1176/1200",
  year: "2025",
  group: "Matric",
  achievement: "High Achiever",
  image: "/images/toppers/m-taqi-islam-2025.jpg"
}
```

Add all known toppers.

## `src/data/achievements.ts`

Include:

- stats
- timelines
- result posters
- yearly highlights

## `src/data/campuses.ts`

Include:

- Zain Campus
- Arsh Campus
- Fahad Campus
- Girls Campus

## `src/data/facilities.ts`

Include all facilities with icons.

## `src/data/events.ts`

Include:

- Annual Sports Festival 2024
- Annual Sports Festival 2025
- Board Topper Ceremonies
- Student Recognition Events

## `src/data/gallery.ts`

Include gallery images with category.

## `src/data/leadership.ts`

Include leadership members.

---

# 28. SEO Requirements

Add SEO to every page using Next.js metadata.

Each page must have:

- title
- description
- keywords
- Open Graph
- Twitter card
- image alt text
- correct H1/H2/H3 structure

## Home Keywords

- Rashid Minhas Group of Schools Alipur
- Rashid Minhas School Alipur
- Best school in Alipur
- BISE DG Khan school
- FSc College Alipur
- Matric school Alipur
- School with hostel in Alipur
- Rashid Minhas Higher Secondary School Ali Pur

Add:

- `sitemap.ts`
- `robots.ts`
- JSON-LD EducationalOrganization schema

Schema should include:

- School name
- Address
- Phone
- Website
- Logo
- SameAs social links if available

---

# 29. Accessibility Requirements

Must follow:

1. Semantic HTML
2. One H1 per page
3. Proper heading hierarchy
4. Alt text for images
5. Keyboard-friendly buttons
6. Visible focus states
7. Sufficient contrast
8. Large tap targets
9. Accessible mobile menu
10. Labels for form fields

---

# 30. Performance Requirements

1. Use Next.js Image
2. Lazy-load below-the-fold images
3. Avoid broken images
4. Avoid layout shift
5. Keep animations optimized
6. Use reusable components
7. Avoid heavy unnecessary packages
8. Mobile performance must be strong

---

# 31. Phase-Wise Execution

Work phase by phase. After each phase, stop and report:

- Completed files
- What was added
- Any issue
- What to check next

Do not continue to next phase until user approves.

## Phase 1 — Setup & Theme

Tasks:

- Create Next.js App Router project if not existing
- Install TailwindCSS
- Install Framer Motion
- Install Lucide React
- Configure global CSS
- Add brand colors
- Add fonts
- Create folder structure
- Create image folders
- Create base data files
- Add favicon using logo

Stop and report.

## Phase 2 — Layout

Tasks:

- TopBar
- Navbar
- MobileMenu
- Footer
- WhatsAppButton
- CallButton
- Sticky header scroll effect
- Logo placement
- Responsive navigation

Stop and report.

## Phase 3 — Animation System

Tasks:

- FadeIn
- StaggerContainer
- RevealImage
- AnimatedCounter
- Shared animation variants
- Test animations

Stop and report.

## Phase 4 — Home Page

Tasks:

- HeroSlider
- TrustStats
- AboutPreview
- CEOMessage
- AchievementCounters
- FeaturedToppers
- CampusShowcase
- AcademicPrograms
- FacilitiesPreview
- SportsPreview
- HostelPreview
- LeadershipPreview
- GalleryPreview
- AdmissionCTA

Stop and report.

## Phase 5 — Core Pages

Tasks:

- About
- Leadership
- Campuses
- Academics

Stop and report.

## Phase 6 — Results Pages

Tasks:

- Achievements
- Position Holders
- Timeline
- Topper cards
- Result poster gallery
- Filters if practical

Stop and report.

## Phase 7 — Facilities & Media Pages

Tasks:

- Facilities
- Hostel Life
- Sports & Events
- Gallery
- Gallery filters
- Image modal/lightbox if practical

Stop and report.

## Phase 8 — Admissions & Contact

Tasks:

- Admissions page
- Frontend inquiry form
- Contact page
- WhatsApp links
- Call links
- Map section
- FAQ

Stop and report.

## Phase 9 — SEO Polish

Tasks:

- Metadata for all pages
- Sitemap
- Robots
- JSON-LD schema
- Open Graph image
- Alt text
- Final responsive polish
- Color consistency
- Logo placement
- Broken link/image check

Stop and report.

## Phase 10 — Final QA

Tasks:

- Test all pages
- Test navbar
- Test mobile menu
- Test hero slider
- Test forms
- Test WhatsApp buttons
- Test call buttons
- Test gallery
- Test responsiveness
- Fix visual issues
- Ensure no backend exists

Stop and report final frontend completion.

---

# 32. Quality Checklist

Before final completion, verify:

- Home page looks premium
- Hero slider works
- CEO section exists on Home
- Logo is visible in header, footer, hero, CTA, cards
- Website uses white, yellow, and green consistently
- Scroll animations work
- Hover effects work
- All required pages exist
- Footer is complete
- SEO metadata exists
- Sitemap exists
- Robots exists
- JSON-LD schema exists
- Forms are frontend-only
- No backend/API/database added
- Mobile layout is clean
- Images do not break
- Result posters display correctly
- Toppers display correctly
- Student private identifiers are not shown as text
- Website does not look AI-generated

---

# 33. Final Instruction

Build a polished, professional, frontend-only website that impresses school leadership and parents.

The website should communicate:

- Since 1990 legacy
- Academic excellence
- Board achievements
- Strong leadership
- Multi-campus structure
- Boys and girls education
- Hostel and facilities
- Sports and student life
- Admissions readiness

Do not stop with a basic layout. Make every page visually strong, animated, responsive, and complete.
