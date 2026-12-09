export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "web-applications",
    index: "01",
    title: "Full-Stack Web Applications",
    shortDescription:
      "Fast, SEO-ready web apps engineered with Next.js, React, and TypeScript for reliability at scale.",
    description:
      "End-to-end architecture and development of modern web applications. Built with strict TypeScript, server-rendered Next.js routes, clean API design, and responsive interfaces optimized for Core Web Vitals.",
    deliverables: [
      "Custom Next.js & React frontend architecture",
      "REST / Server Action APIs with PostgreSQL or MongoDB",
      "Authentication, role-based access control & Stripe payments",
      "Technical SEO, OpenGraph metadata & performance tuning",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "enterprise-systems",
    index: "02",
    title: "Enterprise Business Systems",
    shortDescription:
      "Custom LMS, HR & automated payroll, CRM, expense tracking, and inventory platforms tailored to your operations.",
    description:
      "Purpose-built internal software that replaces fragmented spreadsheets and manual workflows. Proven in production for organizations with 50+ staff managing enrollments, payroll, logistics, and customer support.",
    deliverables: [
      "HR, attendance & automated payroll calculation engines",
      "Learning Management Systems (LMS) & student payment portals",
      "Internal CRM, call logging & expense approval workflows",
      "Real-time reporting dashboards & audit-ready data models",
    ],
    stack: ["Next.js", ".NET / C#", "Node.js", "PostgreSQL", "Neon"],
  },
  {
    id: "cloud-infrastructure",
    index: "03",
    title: "Cloud, DevOps & IT Operations",
    shortDescription:
      "Zero-downtime deployments, DNS & edge security, Docker containerization, and resilient cloud pipelines.",
    description:
      "Production infrastructure setup and ongoing systems reliability. From Vercel and Cloudflare edge routing to AWS, Docker, automated backups, and CI/CD pipelines that keep teams shipping safely.",
    deliverables: [
      "Vercel, Cloudflare & AWS deployment architecture",
      "Dockerized services & GitHub Actions CI/CD workflows",
      "Domain, DNS, SSL, WAF & edge caching configuration",
      "Database backups, monitoring & uptime optimization",
    ],
    stack: ["Vercel", "Cloudflare", "AWS", "Docker", "GitHub Actions"],
  },
  {
    id: "performance-seo",
    index: "04",
    title: "UI Engineering & Technical SEO",
    shortDescription:
      "High-converting business websites with structured data, fast load times, and crisp design systems.",
    description:
      "Refined marketing sites and product interfaces built to rank and convert. Includes semantic HTML, JSON-LD schema graphs, XML sitemaps, accessibility audits, and cohesive component systems.",
    deliverables: [
      "Accessible, responsive UI component libraries",
      "JSON-LD structured data, sitemaps & crawl optimization",
      "Lighthouse & Core Web Vitals speed optimization",
      "Dark/light theming and clean micro-interactions",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Schema.org"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "Align on business objectives, operational bottlenecks, user roles, and clear technical milestones before writing code.",
  },
  {
    step: "02",
    title: "System Architecture",
    description:
      "Design database schemas, API contracts, UI wireframes, and cloud deployment topology for long-term maintainability.",
  },
  {
    step: "03",
    title: "Iterative Engineering",
    description:
      "Build in transparent weekly milestones with production previews so you can test real features early and often.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Support",
    description:
      "Deploy with SSL, analytics, SEO indexing, and automated backups — plus optional ongoing maintenance as you scale.",
  },
];

export const servicesFaqs: FaqItem[] = [
  {
    question: "What types of projects do you typically build?",
    answer:
      "I specialize in full-stack web applications and custom internal business software — including LMS platforms, automated HR & payroll systems, CRM dashboards, inventory systems, and high-performance business websites.",
  },
  {
    question: "Do you work with clients outside Sri Lanka?",
    answer:
      "Yes. While I am based in Kadawatha, Sri Lanka (UTC+5:30), I collaborate remotely with startups, agencies, and businesses worldwide with clear async communication and scheduled calls.",
  },
  {
    question: "What is your primary technology stack?",
    answer:
      "My core stack is TypeScript, React, Next.js, Tailwind CSS, Node.js, .NET/C#, and PostgreSQL, deployed on Vercel, Cloudflare, Docker, and AWS.",
  },
  {
    question: "How do we get started on a project?",
    answer:
      "Send a brief overview of your goals via the contact form or WhatsApp. I respond within 24 hours to schedule a discovery call and outline a clear timeline and proposal.",
  },
];
