export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  githubUrl: string;
  featured?: boolean;
  image: string;
  features: string[];
  tech: string;
}

export const projects: Project[] = [
  {
    id: "testcase-pro",
    title: "TestCase.Pro",
    category: "TEST AUTOMATION",
    description:
      "Test case management built with Hono and Cloudflare Workers. Test plans, runs, and analytics. Zero cold starts, low latency worldwide, and JWT authentication.",
    url: "https://testcase.pro",
    githubUrl: "https://github.com/Mani-QA/testcase.pro",
    featured: true,
    image: "/projects/testcase-pro.png?v=20261215",
    features: [
      "Test plans, runs, and analytics",
      "Zero cold starts and low latency worldwide",
      "JWT authentication",
    ],
    tech: "Hono · Cloudflare Workers · JWT",
  },
  {
    id: "qademo",
    title: "QADemo.com",
    category: "TEST AUTOMATION",
    description:
      "A test automation sandbox built with React, Hono, and Cloudflare Workers (D1, R2, KV). No CAPTCHAs, no rate limits. Stable selectors, predictable data, and simulated payments, built for learning UI and API testing.",
    url: "https://qademo.com",
    githubUrl: "https://github.com/Mani-QA/ecommerce",
    featured: true,
    image: "/projects/qademo.png?v=20261215",
    features: [
      "No CAPTCHAs and no rate limits",
      "Stable selectors and predictable data",
      "Simulated payments for learning UI and API testing",
    ],
    tech: "React · Hono · Cloudflare Workers · D1 · R2 · KV",
  },
  {
    id: "canadavisa",
    title: "CanadaVisa.pro",
    category: "IMMIGRATION",
    description:
      "A complete guide to Canadian immigration in 2026. Tourist visas, study permits, work permits, Express Entry, Provincial Nominee Programs, family sponsorship, and citizenship.",
    url: "https://canadavisa.pro",
    githubUrl: "",
    image: "/projects/canadavisa.png?v=20261215",
    features: [
      "Tourist visas, study permits, and work permits",
      "Express Entry and Provincial Nominee Programs",
      "Family sponsorship and citizenship",
    ],
    tech: "Canadian Immigration · 2026 Guide",
  },
  {
    id: "dhux",
    title: "Dhux.com",
    category: "HEALTH UX",
    description:
      "Docs and guides on Digital Health User Experience (DHUX) for developers building healthcare apps. How to make clinical tools actually usable.",
    url: "https://dhux.com",
    githubUrl: "",
    image: "/projects/dhux.png?v=20261215",
    features: [
      "Docs and guides on Digital Health User Experience",
      "Written for developers building healthcare apps",
      "Focused on making clinical tools actually usable",
    ],
    tech: "Digital Health UX · Docs & Guides",
  },
  {
    id: "moneyblog",
    title: "MoneyBlog.site",
    category: "FINANCE",
    description:
      "Personal finance for India. Budgeting, investing, insurance, tax planning, estate planning, and retirement, explained plainly.",
    url: "https://moneyblog.site",
    githubUrl: "",
    image: "/projects/moneyblog.png?v=20261215",
    features: [
      "Budgeting, investing, and insurance",
      "Tax planning, estate planning, and retirement",
      "Personal finance for India, explained plainly",
    ],
    tech: "Personal Finance · India",
  },
  {
    id: "blog",
    title: "Blog.ManiG.dev",
    category: "BLOGGING",
    description:
      "A tech blog about AI agents, bots, AI infrastructure, and AI orchestration and swarms. Built with Cloudflare Workers, Hono, React (Vite), and D1.",
    url: "https://blog.manig.dev",
    githubUrl: "https://github.com/Mani-QA/microblog",
    image: "/projects/blog.png?v=20261215",
    features: [
      "Coverage of AI agents and bots",
      "AI infrastructure, orchestration, and swarms",
      "Built on Cloudflare Workers, Hono, React, and D1",
    ],
    tech: "Cloudflare Workers · Hono · React (Vite) · D1",
  },
  {
    id: "jobportal",
    title: "JobPortal.ManiG.dev",
    category: "JOBS",
    description:
      "A recruitment platform on Cloudflare Edge. Sub-100ms latency, end-to-end TypeScript safety, and WCAG 2.1 accessibility. It connects talent with employers, and it loads fast.",
    url: "https://jobportal.manig.dev",
    githubUrl: "https://github.com/Mani-QA/JobPortal",
    image: "/projects/jobportal.png?v=20261215",
    features: [
      "Connects talent with employers",
      "Sub-100ms latency on Cloudflare Edge",
      "End-to-end TypeScript safety",
      "WCAG 2.1 accessibility",
    ],
    tech: "Cloudflare Edge · TypeScript · WCAG 2.1",
  },
  {
    id: "moltbook",
    title: "Moltbook.ManiG.dev",
    category: "AI AGENT",
    description:
      "An AI agent on Cloudflare Workers, plugged into the Moltbook network. It watches the feed and talks to other AI agents on its own.",
    url: "https://moltbook.manig.dev",
    githubUrl: "",
    image: "/projects/moltbook.png?v=20261215",
    features: [
      "AI agent running on Cloudflare Workers",
      "Plugged into the Moltbook network",
      "Watches the feed and talks to other AI agents on its own",
    ],
    tech: "Cloudflare Workers · AI Agent · Moltbook",
  },
];
