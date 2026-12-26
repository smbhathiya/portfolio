export interface Project {
  id: number;
  slug: string;
  title: string;
  description: string;
  images: string[];
  tag: string[];
  /** Short descriptive phrase used in page titles, e.g. "Coffee Shop Website". */
  tagline?: string;
  /** Search-result description (max ~155 chars). Falls back to a truncated description. */
  metaDescription?: string;
  /** Technologies used - shown on the case study page. */
  stack?: string[];
  /** Key features - shown on the case study page. */
  features?: string[];
  previewUrl?: string;
  gitUrl?: string;
  isInternal?: boolean;
}

const projectsData: Project[] = [
  {
    id: 1,
    slug: "enterprise-expense-management-system",
    title: "Enterprise Expense Management System",
    description:
      "A proprietary full-stack application designed to track and manage organizational expenditures. Features include real-time expense logging, category-based reporting, and approval workflows, engineered with Next.js and Neon PostgreSQL for robust data integrity.",
    images: [],
    tag: ["All", "Professional", "Full Stack"],
    previewUrl: "#",
    isInternal: true,
  },
  {
    id: 2,
    slug: "hr-automated-payroll-platform",
    title: "HR & Automated Payroll Platform",
    description:
      "A specialized internal system for managing 50+ employees' lifecycles. Automates complex salary calculations, attendance tracking, and leave management, significantly streamlining HR operations at Ishara Madhushan Online School.",
    images: [],
    tag: ["All", "Professional", "Full Stack"],
    previewUrl: "#",
    isInternal: true,
  },
  {
    id: 3,
    slug: "student-payment-enrollment-system",
    title: "Student Payment & Enrollment System",
    description:
      "A high-traffic system built to manage student class enrollments and payment tracking. Ensures secure handling of financial transactions and real-time access management for digital classes.",
    images: [],
    tag: ["All", "Professional", "Web"],
    previewUrl: "#",
    isInternal: true,
  },
  {
    id: 10,
    slug: "call-crm-management-system",
    title: "Call & CRM Management System",
    description:
      "An internal communication tool engineered to manage customer inquiries and call logs. Integrates with existing databases to provide staff with real-time student insights during calls.",
    images: [],
    tag: ["All", "Professional", "Web"],
    previewUrl: "#",
    isInternal: true,
  },
  {
    id: 11,
    slug: "inventory-store-logistics-system",
    title: "Inventory & Store Logistics System",
    description:
      "A tailored inventory management app for tracking physical educational materials, including tutes and books. Optimized for warehouse operations and distribution tracking.",
    images: [],
    tag: ["All", "Professional", "Web"],
    previewUrl: "#",
    isInternal: true,
  },
  {
    id: 18,
    slug: "fading-earth",
    metaDescription:
      "Fading Earth is an interactive website about 34 endangered animals: how many are left, where they live, what threatens them and what keeps them alive.",
    title: "Fading Earth",
    description:
      "An interactive website about 34 endangered animals: how many are left, where they live, what threatens them, and what is keeping them alive. Built with Next.js, with the particle animals and the globe drawn directly in WebGL.",
    images: ["/projects/fadingearth.jpg"],
    tagline: "Interactive Endangered Animals Website",
    stack: ["Next.js", "React", "TypeScript", "WebGL"],
    features: [
      "Particle animals and an interactive globe drawn directly in WebGL",
      "A page for each of the 34 animals, with search and filters",
      "Map, comparison, threats and numbers pages",
      "File-based content: adding one JSON file updates pages, counts and map",
    ],
    tag: ["All", "Web"],
    gitUrl: "https://github.com/smbhathiya/fading-earth",
    previewUrl: "https://fading-earth.bhathiya.dev",
  },
  {
    id: 8,
    slug: "leafront",
    metaDescription:
      "Leafront is a free, open-source library of 30 multi-page business website templates. Preview the full site and download it as a Next.js project.",
    title: "Leafront",
    description:
      "A free library of 30 complete business website templates across 10 industries, from restaurants and real estate to healthcare and SaaS. Preview every page of a design, then download it as a ready-to-run Next.js project.",
    images: ["/projects/leafront.jpg"],
    tagline: "Free Business Website Templates",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "30 multi-page templates across 10 business types",
      "Full-site preview of every template before downloading",
      "ZIP download of a complete Next.js project with real routes",
      "All text, prices, photos and colors editable in one file",
      "Per-page metadata, structured data, sitemap and robots file",
    ],
    tag: ["All", "Web", "Open Source"],
    gitUrl: "https://github.com/smbhathiya/leafront",
    previewUrl: "https://leafront.bhathiya.dev",
  },
  {
    id: 17,
    slug: "beez-video-studio",
    metaDescription:
      "Beez Video Studio is a fast, offline Windows desktop video editor, compressor and converter built in Rust with FFmpeg, featuring a timeline, filmstrip and audio waveform.",
    title: "Beez Video Studio",
    description:
      "A fast, 100% local desktop application for compressing, converting, and editing videos, engineered in Rust with FFmpeg. Features a unified studio layout with a Media Bin, real-time Viewer, Inspector, and a multi-track Timeline with V1 filmstrip, A1 waveform, and In/Out trimming.",
    images: [],
    tagline: "Offline Rust + FFmpeg Desktop Video Studio",
    stack: ["Rust", "eframe / egui", "FFmpeg", "Windows 11 Fluent UI"],
    features: [
      "100% local offline processing — zero cloud uploads",
      "Unified studio UI with Media Bin, Viewer, Inspector and Tool Rail",
      "Interactive Timeline with V1 filmstrip, A1 audio waveform and In/Out markers",
      "One-click portable FFmpeg setup with no administrator privileges required",
      "Fast video compression, format conversion and real-time frame preview",
    ],
    tag: ["All", "Desktop", "Rust", "Open Source"],
    gitUrl: "https://github.com/BeezCore2/beez_video_studio",
  },
  {
    id: 16,
    slug: "beez-pdf-studio",
    metaDescription:
      "Beez PDF Studio is a fast, offline Windows 11 desktop PDF suite built in Rust for organizing, merging, splitting, compressing and converting PDFs locally.",
    title: "Beez PDF Studio",
    description:
      "A fast, privacy-first desktop PDF studio written in Rust with a clean Windows 11 Fluent UI. Runs 100% locally on your machine with no file uploads — offering a visual Page Organizer, Merge, Split & Extract, multi-preset Compression, Images to PDF, and Text Extraction.",
    images: [],
    tagline: "Offline Rust Desktop PDF Suite",
    stack: ["Rust", "eframe / egui", "Windows 11 Fluent UI"],
    features: [
      "Visual Page Organizer: select, rotate, reorder, duplicate, delete and reverse pages",
      "Merge PDFs with custom page ranges and Split & Extract workflows",
      "Light, Balanced and Strong PDF compression presets with image re-encoding",
      "Lossless Images to PDF conversion (JPG, PNG, WEBP, GIF, BMP) and Text Extraction",
      "Native Windows 11 Fluent design with Light and Dark theme support",
    ],
    tag: ["All", "Desktop", "Rust", "Open Source"],
    gitUrl: "https://github.com/smbhathiya/beez_pdf_studio",
  },
  {
    id: 15,
    slug: "pdf-decoder",
    metaDescription:
      "PDF Decoder is a lightweight Windows 11 desktop app built in Rust (eframe/egui) for managing and recovering password-protected PDFs you own.",
    title: "PDF Decoder",
    description:
      "A lightweight Windows 11 Fluent desktop utility built in Rust with eframe/egui for managing and recovering access to password-protected PDFs you own. Includes a reusable password wallet, instant owner-password restriction removal, encryption revision analysis, and multi-core numeric pattern recovery.",
    images: [],
    tagline: "Rust Desktop PDF Password & Recovery Utility",
    stack: ["Rust", "eframe / egui", "Windows 11 Fluent UI"],
    features: [
      "Save protected PDFs once and reopen or export unlocked copies in one click",
      "Reusable named password wallet automatically tested against opened PDFs",
      "Instant owner-password detection and restriction stripping without cracking",
      "PDF /Encrypt revision inspection (RC4 / AES-128 / AES-256) without the password",
      "Multi-core numeric pattern recovery with live ETA and Hashcat GPU command export",
    ],
    tag: ["All", "Desktop", "Rust", "Open Source"],
    gitUrl: "https://github.com/smbhathiya/pdf_decoder",
  },
  {
    id: 14,
    slug: "utilbee",
    metaDescription:
      "UtilBee is a free collection of simple, fast online utility tools that run right in your browser, made for everyday developer and general tasks.",
    title: "UtilBee",
    description:
      "Simple, fast, and free tools for your everyday tasks right in your browser. Features a collection of useful utilities crafted for daily developer and general workflows.",
    images: ["/projects/utilbee.jpg"],
    tagline: "Free Online Utility Tools",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/smbhathiya/utilbee",
    previewUrl: "https://utilbee.bhathiya.dev",
  },
  {
    id: 19,
    slug: "travel-nxt",
    metaDescription:
      "TravelNxt is a travel recommendation web app for Sri Lanka that suggests destinations from your interests, built with Next.js, PostgreSQL and FastAPI.",
    title: "TravelNxt",
    description:
      "A personalized travel recommendation app for discovering destinations in Sri Lanka. Users pick their interests and get scored suggestions from a separate Python API that uses machine learning models for interest matching and review sentiment.",
    images: ["/projects/travelnxt.jpg"],
    tagline: "Sri Lanka Travel Recommendation App",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Clerk", "Python", "FastAPI"],
    features: [
      "Destination recommendations scored against each user's interests",
      "Python FastAPI service with machine learning models",
      "Sentiment analysis of location reviews",
      "Location search, categories and bookmarks",
      "User accounts with Clerk authentication",
    ],
    tag: ["All", "Web", "Full Stack"],
    gitUrl: "https://github.com/smbhathiya/travel-nxt",
    previewUrl: "https://travel-nxt.vercel.app",
  },
  {
    id: 12,
    slug: "green-planet",
    metaDescription:
      "Green Planet is an eco awareness website on climate change, pollution, wildlife conservation and sustainable living, with cinematic visuals.",
    title: "Green Planet",
    description:
      "A modern environmental awareness website focused on protecting nature and promoting eco-friendly living. Educates users about climate change, pollution, wildlife conservation, and sustainable habits through cinematic visuals and interactive content.",
    images: ["/projects/greenplanet.jpg"],
    tagline: "Eco Awareness Website",
    features: [
      "Educational content on climate change, pollution and wildlife conservation",
      "Cinematic visuals and interactive sections",
      "Practical tips for sustainable, eco-friendly living",
    ],
    tag: ["All", "Web"],
    gitUrl: "https://github.com/smbhathiya/green-planet",
    previewUrl: "https://greenplanet.bhathiya.dev",
  },
  {
    id: 13,
    slug: "life-plus",
    metaDescription:
      "Life Plus is a personal wellness web app with a BMI calculator, water intake tracker, calorie counter, habit tracking and nutrition guidance.",
    title: "Life Plus",
    description:
      "A premium, interactive personal wellness companion designed to empower users to take control of their health. Features custom-built utility tools including a BMI calculator, water intake tracker, and calorie counter, integrated with daily habit tracking and nutrition guidance, all presented through a sleek, motion-driven dashboard.",
    images: ["/projects/lifeplus.jpg"],
    tagline: "Personal Wellness Web App",
    features: [
      "BMI calculator",
      "Water intake tracker",
      "Calorie counter",
      "Daily habit tracking and nutrition guidance",
      "Motion-driven dashboard UI",
    ],
    tag: ["All", "Web"],
    gitUrl: "https://github.com/smbhathiya/life-plus",
    previewUrl: "https://lifeplus.bhathiya.dev",
  },
  {
    id: 20,
    slug: "today-weather",
    metaDescription:
      "Today Weather is a simple weather web app with current conditions, today's forecast and a 5-day outlook, built with Next.js and the OpenWeather API.",
    title: "Today Weather",
    description:
      "A simple weather app with real-time conditions, today's forecast, and a 5-day outlook for any city, powered by the OpenWeather API.",
    images: ["/projects/todayweather.jpg"],
    tagline: "Real-Time Weather Web App",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenWeather API"],
    features: [
      "Current temperature, humidity and wind speed",
      "Today's forecast and a 5-day outlook",
      "City search and automatic location detection",
    ],
    tag: ["All", "Web"],
    gitUrl: "https://github.com/smbhathiya/today-weather",
    previewUrl: "https://todayweather.bhathiya.dev",
  },
  {
    id: 9,
    slug: "vantagecar-car-dealership",
    metaDescription:
      "VantageCar is a modern car dealership website with advanced vehicle search and filtering, built for performance and SEO in automotive e-commerce.",
    title: "VantageCar - Car Dealership",
    description:
      "A modern car dealership platform with advanced vehicle search and filtering capabilities. Focused on performance and SEO for automotive e-commerce.",
    images: ["/projects/vantagecar.jpg"],
    tagline: "Car Dealership Website",
    features: [
      "Advanced vehicle search and filtering",
      "Performance- and SEO-focused build for automotive e-commerce",
    ],
    tag: ["All", "Web"],
    previewUrl: "https://vantagecar.bhathiya.dev",
  },
  {
    id: 5,
    slug: "bliss-cafe-coffee-shop",
    metaDescription:
      "Bliss Café is a modern, responsive coffee shop website built with Next.js and Tailwind CSS, featuring a sleek layout and premium design.",
    title: "Bliss Café - Coffee Shop",
    description:
      "A modern and responsive coffee shop website built using Next.js and Tailwind CSS. Showcases sleek UI alignment and premium design aesthetics.",
    images: ["/projects/blisscafe.jpg"],
    tagline: "Coffee Shop Website",
    stack: ["Next.js", "Tailwind CSS"],
    tag: ["All", "Web"],
    gitUrl: "https://github.com/smbhathiya/bliss-cafe",
    previewUrl: "https://blisscafe.bhathiya.dev",
  },
];

export default projectsData;

/** Projects with a public case study page (not under NDA). */
export function getPublicProjects() {
  return projectsData.filter((p) => !p.isInternal);
}

export function getProject(slug: string) {
  return getPublicProjects().find((p) => p.slug === slug);
}
