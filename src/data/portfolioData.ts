export type RoutePage = 'home' | 'about' | 'projects' | 'stack' | 'contact' | 'licensing';

export type ProjectCategory = 'All' | 'Product & UI/UX' | 'Frontend' | 'Branding';

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  scope: string;
  year: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  tools: string[];
  highlights: string[];
  featured: boolean;
  redesignComparison?: {
    beforeLabel: string;
    afterLabel: string;
    beforeSummary: string;
    afterSummary: string;
    changes: { area: string; before: string; after: string }[];
  };
}

export interface StackTool {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  details: string;
  monogram: string;
  primaryUse: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  focus: string;
}

export const PROFILE = {
  name: 'Ojesanmi Timileyin',
  initials: 'OT',
  avatar: '/assets/aistudio/photo_2026-05-07_11-40-49_d750db16.jpg',
  roles: 'Product Designer · UI/UX Designer · Frontend Developer · Graphic Designer',
  email: 'ojesanmitope84@gmail.com',
  availability: 'Available for Work',
  headline: "Hello, I'm Ojesanmi Timileyin.",
  bio: 'I am a multidisciplinary digital creative passionate about designing meaningful digital experiences and building functional products. I combine product design, UI/UX, graphic design and frontend development to transform ideas into engaging digital solutions.',
  shortBio: 'Product Designer, UI/UX Designer, Frontend Developer, and Graphic Designer building cohesive digital products and visual identities.',
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'bizflow',
    title: 'BizFlow',
    subtitle: 'Business Management Platform',
    category: 'Product & UI/UX',
    role: 'Product & UI/UX Designer',
    scope: 'Web Application',
    year: '2026',
    summary:
      'A centralized business management platform designed to help teams track operations, client pipelines, revenue trends, and daily workflows from one clear workspace.',
    challenge:
      'Small and growing teams often juggle spreadsheets, invoicing tools, and separate messaging apps, creating scattered visibility and slow decision-making across departments.',
    approach:
      'I mapped the core daily workflows first, stripped away visual clutter, and built a modular dark-and-light dashboard architecture prioritizing clear hierarchy, scannable tables, and instant metric context.',
    deliverables: [
      'Information Architecture & User Flows',
      'Interactive Figma Component Library',
      'Analytics, CRM & Operations Dashboards',
      'Responsive Desktop & Tablet Specifications',
    ],
    tools: ['Figma', 'HTML & CSS', 'JavaScript'],
    highlights: [
      'Unified sidebar navigation grouping Dashboard, Analytics, CRM, and Finance tasks.',
      'Modular metric and activity table layout built for rapid scanning across screens.',
      'Consistent token system engineered for smooth frontend handoff.',
    ],
    featured: true,
    redesignComparison: {
      beforeLabel: 'Before · Legacy Sheet',
      afterLabel: 'After · BizFlow Workspace',
      beforeSummary:
        'Operations lived inside a flat spreadsheet-style table with no hierarchy, no cashflow trends, and crowded inline actions.',
      afterSummary:
        'Rebuilt into a focused dark workspace with structured sidebar navigation, top-level KPI cards, and a real-time trend overview.',
      changes: [
        {
          area: 'Navigation',
          before: 'Unorganized toolbar buttons stacked above data rows.',
          after: 'Dedicated left sidebar grouping Overview, Analytics, Clients, and Invoices.',
        },
        {
          area: 'Data Hierarchy',
          before: 'Raw invoices only with zero summary context.',
          after: 'Scannable KPI strip paired with a clean monthly cashflow curve.',
        },
        {
          area: 'Visual Tone',
          before: 'Dense beige gridlines causing eye strain during long sessions.',
          after: 'Restrained dark surface system with selective cobalt accent focus.',
        },
      ],
    },
  },
  {
    slug: 'techtrail',
    title: 'TechTrail',
    subtitle: 'Technology Community Platform',
    category: 'Product & UI/UX',
    role: 'UI/UX Designer & Frontend Developer',
    scope: 'Community Web App',
    year: '2026',
    summary:
      'A structured community space where developers, designers, and technology enthusiasts discover topics, exchange practical feedback, and follow curated discussions.',
    challenge:
      'Many tech communities feel noisy and difficult to navigate, causing helpful threads and learning resources to disappear under unstructured chronological feeds.',
    approach:
      'I designed a card-based editorial layout with quiet typographic metadata, topic filters, and readable thread spacing so members can scan technical conversations quickly without distraction.',
    deliverables: [
      'Community UX Research & Wireframes',
      'Discussion Card & Topic Feed System',
      'Interactive Prototype in Framer',
      'Frontend Layout & Responsive Grid',
    ],
    tools: ['Figma', 'Framer', 'HTML & CSS', 'JavaScript'],
    highlights: [
      'Clear separation between active discussions, topics, and saved resources.',
      'Low-glare dark interface comfortable for extended evening reading sessions.',
      'Accessible contrast levels and crisp single-line navigation controls.',
    ],
    featured: true,
    redesignComparison: {
      beforeLabel: 'Before · Classic Forum',
      afterLabel: 'After · TechTrail Platform',
      beforeSummary:
        'Discussions sat inside a dense wall of underlined links across text-only board rows, burying strong technical threads.',
      afterSummary:
        'Reimagined as a clean card-based editorial feed with search, topic filtering, author cues, and generous reading rhythm.',
      changes: [
        {
          area: 'Discovery',
          before: 'Static text links listing boards without search affordance.',
          after: 'Focused header bar with clear navigation and instant search.',
        },
        {
          area: 'Readability',
          before: 'Single-column blue links packed tightly row by row.',
          after: 'Balanced 2-column discussion cards with quiet metadata.',
        },
        {
          area: 'Attribution',
          before: 'Plain usernames inline with timestamps.',
          after: 'Clean author avatar initials paired with clear reply counts.',
        },
      ],
    },
  },
  {
    slug: 'washmate',
    title: 'WashMate',
    subtitle: 'Laundry Service Marketplace',
    category: 'Product & UI/UX',
    role: 'Product Designer',
    scope: 'Mobile Marketplace App',
    year: '2025',
    summary:
      'An on-demand mobile marketplace connecting busy households with trusted local laundry providers through streamlined pickup scheduling and transparent pricing.',
    challenge:
      'Booking recurring laundry care often involves back-and-forth calls, unclear garment pricing, and unpredictable pickup windows.',
    approach:
      'I simplified the booking journey into clear, thumb-friendly steps: selecting a service category, choosing a pickup slot, reviewing order totals, and confirming in seconds.',
    deliverables: [
      'End-to-End Mobile User Journey',
      'Service Discovery & Scheduling UI',
      'Design System for Dark & Light Screens',
      'Clickable Prototype Testing Flows',
    ],
    tools: ['Figma', 'Adobe Photoshop'],
    highlights: [
      'Clear service categorization separating regular laundry, dry cleaning, and home goods.',
      'Frictionless time-slot selection engineered for quick one-handed mobile booking.',
      'Dual surface contrast pairing calm dark browse screens with bright confirmation steps.',
    ],
    featured: true,
    redesignComparison: {
      beforeLabel: 'Before · Manual Form',
      afterLabel: 'After · WashMate Mobile App',
      beforeSummary:
        'Customers filled out a rigid text-based request form and had to wait for phone follow-ups just to confirm pricing or pickup times.',
      afterSummary:
        'Transformed into a dual-step mobile marketplace flow with transparent service pricing and one-tap pickup slot selection.',
      changes: [
        {
          area: 'Pricing Clarity',
          before: 'Hidden costs confirmed manually after submitting.',
          after: 'Upfront per-service rates displayed clearly on each card.',
        },
        {
          area: 'Scheduling',
          before: 'Free-text DD/MM/YYYY date entry prone to back-and-forth.',
          after: 'Tap-to-select time slot buttons with instant confirmation state.',
        },
        {
          area: 'Mobile UX',
          before: 'Desktop-oriented form inputs cramped on smaller screens.',
          after: 'Thumb-friendly mobile cards paired with a clear primary action.',
        },
      ],
    },
  },
  {
    slug: 'yusfook-digital',
    title: 'Yusfook Digital Projects',
    subtitle: 'Corporate Branding & Digital Experiences',
    category: 'Branding',
    role: 'Graphic & Digital Designer',
    scope: 'Brand Identity & Web',
    year: '2025',
    summary:
      'A cohesive suite of corporate identity assets, visual communication systems, and responsive digital experiences crafted to unify how the brand presents itself online and in print.',
    challenge:
      'Growing organizations frequently expand with mismatched slide decks, stationery, and web visuals that weaken brand recognition and perceived authority.',
    approach:
      'I established a disciplined visual language built around clean typography, crisp grid layouts, tactile print assets, and matching digital templates so every touchpoint feels unmistakably aligned.',
    deliverables: [
      'Corporate Visual Identity & Guidelines',
      'Print Stationery & Presentation Assets',
      'Responsive Brand Website Concepts',
      'Marketing Graphics & Social Visuals',
    ],
    tools: ['Adobe Photoshop', 'Figma', 'Framer'],
    highlights: [
      'Unified typographic scale and color rules bridging print and web deliverables.',
      'Flexible layout grid adapting seamlessly across web pages and campaign graphics.',
      'High-contrast editorial presentation reinforcing corporate clarity and trust.',
    ],
    featured: true,
    redesignComparison: {
      beforeLabel: 'Before · Unstructured Deck',
      afterLabel: 'After · Yusfook Identity System',
      beforeSummary:
        'Brand collateral relied on mixed fonts, clashing accent colors, and unaligned templates that weakened corporate consistency.',
      afterSummary:
        'Unified into a sharp geometric monogram, structured typographic pairing, and disciplined three-token color system across print and web.',
      changes: [
        {
          area: 'Logo & Mark',
          before: 'Italic serif wordmark placed loosely inside dashed frames.',
          after: 'Bold architectural YD monogram anchored inside a consistent grid.',
        },
        {
          area: 'Color Rules',
          before: 'Four competing saturated colors used inconsistently.',
          after: 'Focused obsidian, alabaster, and cobalt palette tokens.',
        },
        {
          area: 'Typography',
          before: 'Mixed presentation fonts with uneven hierarchy.',
          after: 'Consistent Plus Jakarta Sans and DM Sans scale across deliverables.',
        },
      ],
    },
  },
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    subtitle: 'UI/UX & Frontend Development',
    category: 'Frontend',
    role: 'Designer & Frontend Developer',
    scope: 'Interactive Web Portfolio',
    year: '2026',
    summary:
      'A fast, restrained personal portfolio built from concept to code—combining a persistent rail navigation layout, dark editorial typography, and smooth interactive case study browsing.',
    challenge:
      'Balancing multidisciplinary skills (product design, UI/UX, graphic design, and frontend code) in one website without overwhelming visitors or diluting visual focus.',
    approach:
      'I adopted a strict grid rhythm, deep slate-black canvas, disciplined cobalt accents, and clean client-side navigation so the work remains front and center across desktop, tablet, and mobile.',
    deliverables: [
      'Visual Direction & Typographic System',
      'Interactive Case Study Views & Filters',
      'Responsive Left-Rail Architecture',
      'Clean Modular Frontend Codebase',
    ],
    tools: ['Figma', 'HTML & CSS', 'JavaScript', 'VS Code'],
    highlights: [
      'Consistent 12px / 24px / 48px spacing rhythm paired with high-contrast typography.',
      'Instant client-side filtering and smooth view transitions across pages.',
      'Built with accessibility, responsive stacking, and reduced-motion support in mind.',
    ],
    featured: false,
    redesignComparison: {
      beforeLabel: 'Before · Plain HTML List',
      afterLabel: 'After · Editorial Left-Rail Portfolio',
      beforeSummary:
        'A basic text-only resume page listing projects as plain blue links with no visual previews, structure, or clear brand identity.',
      afterSummary:
        'Elevated into a cohesive persistent left-rail portfolio featuring coded UI previews, Before/After sliders, and effortless navigation.',
      changes: [
        {
          area: 'Layout',
          before: 'Single unstyled document column with raw underlined links.',
          after: 'Balanced persistent sidebar rail paired with a clean scrolling content column.',
        },
        {
          area: 'Work Showcase',
          before: 'Text-only project names with no visual proof or filtering.',
          after: 'Crisp interactive project cards with category filters and case studies.',
        },
        {
          area: 'Hierarchy',
          before: 'Default serif browser styling with minimal contrast control.',
          after: 'Refined grotesque display typography on a deep slate-black surface.',
        },
      ],
    },
  },
  {
    slug: 'pappyautos',
    title: 'PappyAutos',
    subtitle: 'Automotive Marketplace Concept',
    category: 'Frontend',
    role: 'Product Designer & Concept Lead',
    scope: 'Marketplace Concept',
    year: '2025',
    summary:
      'A refined automotive discovery marketplace concept crafted to present vehicles like curated showroom pieces alongside intuitive filtering by make, body style, fuel, and transmission.',
    challenge:
      'Conventional car listing sites often bury vehicle photography beneath dense ad banners and crowded filter forms, turning discovery into a frustrating chore.',
    approach:
      'I paired generous dark-studio imagery with a quiet left-hand filter rail and crisp specification summaries so buyers can evaluate key details effortlessly.',
    deliverables: [
      'Marketplace Discovery & Filter UX',
      'Showroom Vehicle Listing Cards',
      'Visual Direction & Color Grading',
      'Interactive Desktop Concept',
    ],
    tools: ['Figma', 'Adobe Photoshop', 'HTML & CSS'],
    highlights: [
      'Calm split-rail filtering keeping vehicle imagery dominant across the viewport.',
      'Structured specification hierarchy (year, mileage, power, price) with clean separators.',
      'Focused single primary CTA per listing card to guide user exploration.',
    ],
    featured: false,
    redesignComparison: {
      beforeLabel: 'Before · Classifieds Grid',
      afterLabel: 'After · PappyAutos Showroom',
      beforeSummary:
        'Vehicles appeared as cramped thumbnail boxes surrounded by noisy dropdown bars and raw red pricing text.',
      afterSummary:
        'Elevated into a calm split-rail showroom layout with focused filters, dramatic framing, and crisp vehicle specifications.',
      changes: [
        {
          area: 'Filtering',
          before: 'Crowded single-line dropdown strip squeezing options together.',
          after: 'Dedicated vertical filter rail keeping browsing effortless.',
        },
        {
          area: 'Presentation',
          before: 'Tiny low-contrast photo boxes competing for attention.',
          after: 'Spacious dark studio stage highlighting one featured vehicle at a time.',
        },
        {
          area: 'Conversion',
          before: 'Tiny underlined text link to call dealer.',
          after: 'Clear primary cobalt CTA paired with key spec metadata.',
        },
      ],
    },
  },
];

export const STACK_TOOLS: StackTool[] = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'Product & UI/UX',
    shortDesc: 'UI/UX and product design',
    details:
      'My primary workspace for wireframing, user flows, design systems, high-fidelity interfaces, and collaborative developer handoff.',
    monogram: 'Fg',
    primaryUse: 'Interface & Systems',
  },
  {
    id: 'photoshop',
    name: 'Adobe Photoshop',
    category: 'Visual & Branding',
    shortDesc: 'Graphic design and visual communication',
    details:
      'Used for corporate branding visuals, photo manipulation, campaign compositions, presentation mockups, and polished image grading.',
    monogram: 'Ps',
    primaryUse: 'Brand & Imagery',
  },
  {
    id: 'framer',
    name: 'Framer',
    category: 'Web & Prototyping',
    shortDesc: 'Website design and prototyping',
    details:
      'Ideal for turning static layouts into responsive interactive websites, testing motion pacing, and launching refined marketing sites quickly.',
    monogram: 'Fr',
    primaryUse: 'Interactive Sites',
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    category: 'Frontend',
    shortDesc: 'Frontend development',
    details:
      'Core foundation for crafting semantic markup, fluid CSS Grid and Flexbox layouts, responsive breakpoints, and pixel-faithful typography.',
    monogram: '</>',
    primaryUse: 'Structure & Style',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    shortDesc: 'Interactive web development',
    details:
      'Brings interfaces to life with state management, dynamic filtering, smooth client-side navigation, form validation, and responsive interactions.',
    monogram: 'JS',
    primaryUse: 'Logic & Interactivity',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Development',
    shortDesc: 'Development environment',
    details:
      'My daily editor for writing clean, modular code, previewing responsive builds, organizing components, and maintaining efficient workflows.',
    monogram: 'VS',
    primaryUse: 'Code & Workflow',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Product & UI/UX Design',
    description:
      'Structuring intuitive user journeys, wireframes, and scalable interfaces that turn complex workflows into clear digital experiences.',
    focus: 'Research · Flows · Systems',
  },
  {
    index: '02.',
    title: 'Frontend Development',
    description:
      'Translating design files into responsive, fast, accessible web interfaces using clean HTML, CSS, and interactive JavaScript.',
    focus: 'Responsive · Clean Code · Motion',
  },
  {
    index: '03.',
    title: 'Graphic & Visual Design',
    description:
      'Crafting memorable brand assets, editorial compositions, and visual communication systems that stay consistent across screen and print.',
    focus: 'Identity · Campaigns · Layout',
  },
  {
    index: '04.',
    title: 'Prototyping & Direction',
    description:
      'Connecting concept to execution through clickable Framer and Figma prototypes so teams validate ideas clearly before scaling.',
    focus: 'Prototypes · Interaction · QA',
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Multidisciplinary Product Designer & Frontend Developer',
    company: 'Independent / Freelance (Replace with exact studio or client)',
    location: 'Remote',
    period: '2024 — Present',
    summary:
      'Designing end-to-end product interfaces, brand identities, and responsive frontend builds including BizFlow, TechTrail, and WashMate.',
  },
  {
    role: 'UI/UX & Graphic Designer',
    company: 'Digital Projects & Brand Collaborations (Editable placeholder)',
    location: 'Remote / Hybrid',
    period: '2022 — 2024',
    summary:
      'Created visual communication systems, marketing collateral, corporate decks, and interactive prototypes using Figma, Photoshop, and Framer.',
  },
  {
    role: 'Junior Frontend Contributor',
    company: 'Web Design & Self-Directed Practice (Editable placeholder)',
    location: 'Remote',
    period: '2021 — 2022',
    summary:
      'Built responsive layouts, clean semantic markup, and interactive UI components using HTML, CSS, JavaScript, and VS Code.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Degree / Diploma Title (Editable placeholder)',
    institution: 'University or Institution Name',
    period: 'Year — Year',
    details:
      'Add your major, relevant coursework, or key academic focus here before sharing your CV.',
  },
  {
    degree: 'UI/UX & Product Design Certification (Editable placeholder)',
    institution: 'Training Program / Platform Name',
    period: 'Year',
    details:
      'Highlight specialized design, prototyping, or frontend engineering certifications completed.',
  },
];

export interface SocialLinks {
  linkedin: string;
  github: string;
  x: string;
  dribbble: string;
}

export const DEFAULT_SOCIALS: SocialLinks = {
  linkedin: 'https://linkedin.com',
  github: 'https://github.com',
  x: 'https://x.com',
  dribbble: 'https://dribbble.com',
};

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'bizflow-lead',
    quote:
      'Timileyin turned a sprawling set of spreadsheets and invoicing tasks into a workspace our team actually enjoys opening every morning. His attention to hierarchy and developer handoff cut build time dramatically.',
    author: 'Adebayo Ogunleye',
    role: 'Operations Lead',
    company: 'BizFlow Partner Team',
    project: 'BizFlow Platform',
    initials: 'AO',
  },
  {
    id: 'yusfook-director',
    quote:
      'What stood out most was consistency. From our corporate decks to web layouts, every visual asset finally felt like it came from one sharp, unified brand system.',
    author: 'Yusuf Adewale',
    role: 'Managing Director',
    company: 'Yusfook Digital',
    project: 'Corporate Identity & Web',
    initials: 'YA',
  },
  {
    id: 'washmate-pm',
    quote:
      'He simplified our entire pickup booking journey into a few effortless taps. Customers stopped calling to clarify pricing, and the mobile prototype tested cleanly on the very first round.',
    author: 'Chidinma Okafor',
    role: 'Product Manager',
    company: 'WashMate Team',
    project: 'WashMate Marketplace',
    initials: 'CO',
  },
  {
    id: 'techtrail-founder',
    quote:
      'Rare blend of strong UI/UX taste and practical frontend execution. Timileyin delivered readable community layouts in code that matched the Figma designs down to the pixel.',
    author: 'Tobi Balogun',
    role: 'Co-Founder',
    company: 'TechTrail Community',
    project: 'TechTrail Web App',
    initials: 'TB',
  },
];



