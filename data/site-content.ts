export type PageHeroContent = {
  eyebrow: string;
  heading: string;
  subtext: string;
  accent_words: number;
};

export const homeHeroContent: PageHeroContent = {
  eyebrow: "Telehealth & healthcare software",
  heading: "Smarter Healthcare\nStarts with Better\nTechnology.",
  subtext:
    "We build telehealth platforms and intelligent healthcare software that help doctors deliver better digital experiences, help patients access care more easily, and help healthcare businesses operate smarter.",
  accent_words: 3,
};

export const pageHeroes: Record<
  "about" | "products" | "industries" | "caseStudies" | "resources" | "contact",
  PageHeroContent
> = {
  about: {
    eyebrow: "About Nebro Company",
    heading: "Healthcare knowledge. Software that connects.",
    subtext:
      "We build digital products that make healthcare more connected and accessible, combining software engineering with an understanding of doctors, patients, and healthcare organizations.",
    accent_words: 3,
  },
  products: {
    eyebrow: "Telehealth & healthcare software",
    heading: "Technology that connects doctors and patients.",
    subtext:
      "Explore telehealth platforms, clinic and patient management software, healthcare business tools, and AI capabilities scoped around your needs.",
    accent_words: 3,
  },
  industries: {
    eyebrow: "Industries",
    heading: "Digital tools for doctors, patients, and healthcare businesses.",
    subtext:
      "We work with medical professionals, clinics, hospitals, telehealth organizations, and healthcare businesses on practical software needs.",
    accent_words: 2,
  },
  caseStudies: {
    eyebrow: "Case Studies",
    heading: "Healthcare experience that informs technology.",
    subtext:
      "These existing project examples reflect our healthcare-sector context; no software or AI outcomes are implied.",
    accent_words: 3,
  },
  resources: {
    eyebrow: "Insights & resources",
    heading: "Ideas for connected digital healthcare.",
    subtext:
      "Explore practical perspectives on telehealth, healthcare software products, clinic technology, and AI for healthcare operations.",
    accent_words: 2,
  },
  contact: {
    eyebrow: "For doctors, clinics & healthcare teams",
    heading: "Let’s build better digital healthcare.",
    subtext:
      "Tell us about your telehealth, healthcare software, or business-tool needs. We’ll discuss your organization’s goals and potential next steps.",
    accent_words: 3,
  },
};

export const aboutContent = {
  missionHeading: "Our Mission",
  mission:
    "To build practical telehealth systems and healthcare software that connect doctors and patients, support care teams, and help healthcare businesses work more efficiently.",
  storyHeading: "A healthcare IT and software company",
  story:
    "Established in 2024, Nebro Company is a New Hampshire-based healthcare IT and software technology company serving organizations across the United States. We bring software engineering and healthcare industry understanding together to develop telehealth systems, digital products, and business tools for doctors, patients, clinics, and healthcare organizations.",
  vision:
    "To be a long-term technology partner for healthcare organizations, building useful telehealth and software experiences for doctors and patients.",
};

export const teamMembers = [
  { id: "amani", name: "Amani Joseph", title: "Managing Director" },
  { id: "fatuma", name: "Fatuma Rashidi", title: "General Manager" },
  { id: "baraka", name: "Baraka Mwakalinga", title: "Chief Technology Officer" },
];

export const footerContent = {
  blurb:
    "New Hampshire-based healthcare IT and software company building telehealth systems and digital tools for healthcare organizations across the United States.",
  phone: "+255 746 448 226",
  address: "5 Russell St, Keene, NH 03431, United States",
};

export const industries = [
  {
    title: "Doctors & Medical Professionals",
    description:
      "Explore digital tools for consultations, patient management, scheduling, and the everyday work of medical professionals.",
    icon: "hospital",
  },
  {
    title: "Patients & Digital Health Users",
    description:
      "Consider patient-facing platforms, online appointments, virtual consultations, and digital experiences that support access to care.",
    icon: "pin",
  },
  {
    title: "Clinics & Medical Practices",
    description:
      "Discuss appointment, patient, provider, and practice-management software shaped around clinic workflows.",
    icon: "flask",
  },
  {
    title: "Hospitals & Healthcare Organizations",
    description:
      "Explore healthcare platforms, reporting, system integration, and digital transformation based on organizational needs.",
    icon: "pulse",
  },
  {
    title: "Telehealth Organizations",
    description:
      "Scope virtual-care platforms, remote engagement, appointment workflows, and coordination with existing systems.",
    icon: "people",
  },
  {
    title: "Healthcare Startups & Businesses",
    description:
      "Consider product development, custom software, integrations, and technology partnerships for healthcare businesses.",
    icon: "school",
  },
] as const;

export const caseStudies = [
  {
    facility: "Regional Hospital · 200 Beds",
    title: "Equipping a 200-bed regional hospital",
    summary:
      "A phased rollout of diagnostic and ICU equipment across six departments, completed on schedule with zero delivery delays.",
    image: {
      src: "/images/case-study-regional-hospital.jpg",
      alt: "Hospital ward with patient beds and monitoring equipment",
    },
  },
  {
    facility: "Private Hospital · ICU Upgrade",
    title: "ICU monitoring system rollout",
    summary:
      "Full replacement of legacy patient monitors with modern ICU-grade systems, plus staff training on-site.",
    image: {
      src: "/images/case-study-icu-monitoring.jpg",
      alt: "Patient and bedside monitors in an intensive care room",
    },
  },
  {
    facility: "Diagnostic Lab · Modernization",
    title: "Laboratory modernization project",
    summary:
      "New hematology and biochemistry analyzers, cutting average turnaround time significantly.",
    image: {
      src: "/images/case-study-lab-modernization.jpg",
      alt: "Modern diagnostic laboratory with clinical analyzers",
    },
  },
  {
    facility: "Clinic Network · 8 Locations",
    title: "Standardizing diagnostic tools across 8 clinics",
    summary:
      "Consistent stethoscope, BP monitor, and oximeter kits deployed with a single point of contact for support.",
    image: {
      src: "/images/case-study-clinic-diagnostics.jpg",
      alt: "Patient monitor and blood pressure equipment in a clinic exam room",
    },
  },
];
