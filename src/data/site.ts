import saree from "@/assets/jass.png";
import bnc from "@/assets/bnc.png";
import interlace from "@/assets/interlace.webp";
import mmscholarship from "@/assets/mmscholarship.webp";
import myielts from "@/assets/myielts.png";
import expertpte from "@/assets/expertpte.png";

export const profile = {
  first: "Swagat",
  last: "Shrestha",
  email: "stha.swagat11@gmail.com",
  location: "Chabahil, Kathmandu",
  cv: "/Swagat-Shrestha-CV.pdf",
  github: "https://github.com/ItsMeSwagat",
  linkedin: "https://www.linkedin.com/in/swagatshrestha/",
  facebook: "https://www.facebook.com/niku.piku99/",
  summary:
    "I build web apps people enjoy using. A React and Next.js developer with a BSc (Hons) in Computing, I've gone from frontend intern to full stack engineer, and I care about clean code, smooth interactions and getting the small details right.",
};

export const stats = [
  { value: 4, label: "Teams joined" },
  { value: 6, label: "Featured projects" },
  { value: 3, label: "Years studying computing" },
];

export const projects = [
  {
    title: "MM Scholarship",
    category: "Scholarship discovery platform",
    status: "Live",
    url: "mmscholarship.com",
    href: "https://www.mmscholarship.com/",
    img: mmscholarship,
    overview: "A scholarship search platform that helps students find funded opportunities abroad, filtered by country, degree level, tuition coverage and eligibility.",
    features: [
      "Browse scholarships by country, degree level and coverage",
      "Eligibility check to match students with the right programmes",
      "Featured scholarship spotlight with funding details at a glance",
      "Country quick-switcher and a cinematic, mobile-friendly hero",
    ],
    metaLabel: "Focus",
    meta: ["Search & filters", "Data-rich UI", "Responsive"],
  },
  {
    title: "MyIELTS Pro",
    category: "EdTech · AI exam prep",
    status: "Live",
    url: "myielts.pro",
    href: "https://myielts.pro/",
    img: myielts,
    overview: "An AI-powered IELTS preparation platform where students practise with personalised mock tests and see exactly where their score stands.",
    features: [
      "Personalised, AI-generated mock tests",
      "Instant feedback after every attempt",
      "Analytics dashboard tracking progress band by band",
      "Expert-designed IELTS study resources",
    ],
    metaLabel: "Focus",
    meta: ["Dashboard UI", "Data visualisation", "Responsive"],
  },
  {
    title: "Expert PTE",
    category: "EdTech · Exam prep",
    status: "Staging",
    url: "uat.pte.experteducation.com",
    href: "https://uat.pte.experteducation.com/",
    img: expertpte,
    overview: "A PTE preparation platform built around realistic practice: students sit mock tests, get scored instantly and follow a structured study path.",
    features: [
      "Realistic PTE mock tests with instant AI scoring",
      "Structured study paths and practice sections",
      "Student dashboard across Listening, Reading, Writing and Speaking",
      "Payment history and plan management",
    ],
    metaLabel: "Focus",
    meta: ["Dashboard UI", "Student portal", "Responsive"],
  },
  {
    title: "Interlace Studies",
    category: "Migration & education consultancy",
    status: "Live",
    url: "interlace.com.au",
    href: "https://interlace.com.au/",
    img: interlace,
    overview: "The website of an Australian study, migration and visa consultancy, guiding visitors from their first question to a booked appointment.",
    features: [
      "Service pages for study, skilled, family and student visas",
      "Interactive tools such as the State Occupation Checker and GSM Points Check",
      "Appointment booking and assessment entry points",
      "Live news ticker and blog for migration updates",
    ],
    metaLabel: "Focus",
    meta: ["Content-rich site", "Interactive tools", "Responsive"],
  },
  {
    title: "Bayside Nursing College",
    category: "Education · Training provider",
    status: "Live",
    url: "bnc.edu.au",
    href: "https://bnc.edu.au/",
    img: bnc,
    overview: "The website of an Australian nursing college, helping new starters, experienced learners and career changers find the right course and enrol.",
    features: [
      "Course catalogue organised by career stage",
      "Student resources and e-learning access",
      "Clear enrol and call-support paths on every page",
      "Accreditation badges that build trust at a glance",
    ],
    metaLabel: "Focus",
    meta: ["Course catalogue", "Conversion paths", "Responsive"],
  },
  {
    title: "Saree Store",
    category: "E-commerce · Full stack",
    status: "Source",
    url: "github.com/ItsMeSwagat",
    href: "https://github.com/ItsMeSwagat/BookStore.git",
    img: saree,
    overview: "A complete saree shop built on the MERN stack: shoppers browse and buy, while admins run stock and orders behind a secure login.",
    features: [
      "Browse, filter and checkout flow for shoppers",
      "Separate user and admin interfaces",
      "Secure authentication",
      "Inventory management and payment integration",
    ],
    metaLabel: "Tech",
    meta: ["MongoDB", "Express", "React", "Node"],
  },
];

export const skillGroups = [
  { label: "Stack", items: ["React", "Next.js", "JavaScript", "TypeScript", "Redux", "NestJS", "Tailwind CSS", "Bootstrap", "Git"] },
  { label: "Tools", items: ["Figma", "Docker", "Jira", "Zoho"] },
  { label: "Database", items: ["MongoDB", "MySQL", "PostgreSQL"] },
] as const;

export const services = [
  { title: "Full-stack builds", text: "From database to browser: React and Next.js front ends backed by clean REST APIs, built to scale with your product." },
  { title: "Design to code", text: "Hand me a Figma file and get back responsive, pixel-faithful components that feel right on every screen." },
  { title: "UI / UX design", text: "Thoughtful flows and wireframes in Figma, so the interface makes sense before a single line of code is written." },
  { title: "API & state", text: "Reliable data flow: RESTful integration and Redux state management that keep complex screens fast and predictable." },
];

export const timeline = [
  {
    org: "Dobaato", role: "Full Stack Engineer", year: "Jul 2026 – Present", kind: "Contract", current: true,
    tags: ["React.js", "Next.js", "Full stack"],
    points: [
      "Building full-stack features across the React.js and Next.js front end and its back-end services.",
      "Working in a hybrid team from Kathmandu.",
    ],
  },
  {
    org: "TekGro", role: "Frontend Developer", year: "Apr 2025 – Jan 2026", kind: "Full-time", current: false,
    tags: ["Next.js", "React.js", "WordPress", "Responsive UI"],
    points: [
      "Built and maintained scalable, high-performing web apps with React.js and Next.js, plus WordPress builds for Australian e-commerce and consultancy projects.",
      "Partnered with designers and backend developers to deliver pixel-perfect, responsive interfaces.",
      "Integrated APIs and live data into interactive UIs for production projects, with cross-browser testing and debugging.",
    ],
  },
  {
    org: "ECS Media", role: "Frontend Developer", year: "Dec 2024", kind: "Internship", current: false,
    tags: ["React.js", "Responsive UI", "APIs"],
    points: [
      "Built responsive UI components in React for the magazine's web platform.",
      "Worked with designers and backend developers on API integration and features like article search and category filters.",
    ],
  },
  {
    org: "PrinceLab Pvt Ltd", role: "Web Developer", year: "Sep 2023 – Jan 2024", kind: "Internship", current: false,
    tags: ["React.js", "Redux", "Tailwind CSS", "REST APIs"],
    points: [
      "Helped build dynamic React.js interfaces for AI/ML software.",
      "Helped connect the front end to back-end services via RESTful APIs, and learned from code reviews and debugging sessions.",
    ],
  },
];

export const education = [
  {
    degree: "BSc (Hons) Computing",
    school: "Islington College",
    place: "Kamal Pokhari, Kathmandu",
    year: "Dec 2021 – Dec 2024",
    note: "Three years of hands-on computing study, the foundation for my web development career.",
  },
  {
    degree: "+2, Commerce",
    school: "Merryland College",
    place: "Biratnagar",
    year: "2019 – 2021",
    note: "Higher secondary education.",
  },
  {
    degree: "SEE",
    school: "Namuna Vidya Mandir",
    place: "Biratnagar",
    year: "2018",
    note: "Secondary education examination.",
  },
];
