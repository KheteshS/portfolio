/**
 * Every fact about Khetesh, in one place.
 *
 * All three stories read from here, so a new job, award or number is edited once.
 * - In HTML, use placeholders: `{{profile.email}}`, `{{#each skills.ai.items}}…{{/each}}`.
 *   They are filled in at build time (see vite.config.ts); a misspelt name fails the build.
 * - In TypeScript, import what you need: `import { content } from "…/content/portfolio"`.
 *
 * Keep jokes and storytelling in the stories. Only facts belong here, and they
 * should match the résumé in public/.
 */

const email = "kheteshs@gmail.com";

export const content = {
  profile: {
    name: "Khetesh Singh",
    fullName: "Khetesh Singh Rajpurohit",
    role: "Full-stack web developer",
    city: "Bengaluru, India",
    email,
    employer: "Daimler Truck",
    office: "Daimler Truck Innovation Center India",
    experienceYears: "4+",
  },

  links: {
    email: `mailto:${email}`,
    resume: "/17_11_2026.pdf",
    github: "https://github.com/KheteshS",
    linkedin: "https://www.linkedin.com/in/kheteshs",
    repolens: "https://github.com/KheteshS/repolens",
  },

  /** Measured outcomes. The load times are initial application load in consuming apps. */
  impact: {
    loadBefore: "10–12 s",
    loadAfter: "1–2 s",
    loadBeforeSeconds: "10–12",
    loadAfterSeconds: "1–2",
    queryBefore: "8 s",
    queryAfter: "800 ms",
    deployMinutesBefore: 45,
    deployMinutesAfter: 15,
    deployMinutesSaved: 30,
    coverageBefore: "30%",
    coverageAfter: "80%",
    platforms: "10+",
    components: "20+",
    productTeams: 4,
    mentored: 3,
    rampUpBefore: "3 weeks",
    rampUpAfter: "10 days",
    featuresPerQuarter: "6+",
    regressionRate: "2%",
    defectsCut: "30%",
    deliveryTimeCut: "60%",
    uiBugsCut: "45%",
    copilotPilotSize: 6,
    boilerplateCut: "25%",
    throughputGain: "30%",
    criticalBugsFixed: 3,
    criticalBugsDays: 60,
  },

  projects: {
    tlx: {
      name: "TLX component library",
      commits: {
        mine: 300,
        total: 618,
        get others() {
          return this.total - this.mine;
        },
      },
    },
    repolens: {
      name: "RepoLens",
      tests: { backendPassed: 98, backendTotal: 98, e2ePassed: 46, e2eTotal: 48 },
    },
    automata: {
      name: "Automata",
    },
  },

  /** Oldest first. `period` is the long form, `years` the short one. */
  journey: {
    degree: {
      title: "B.E. Information Science",
      titleWithIn: "B.E. in Information Science",
      place: "NMAM Institute of Technology, Nitte",
      period: "Jul 2018 – Jul 2022",
      years: "2018 – 2022",
      gpa: "8.02",
      subject: "Information Science",
      startYear: "2018",
      endYear: "2022",
    },
    intern: {
      title: "Software Engineering Intern",
      period: "Feb – Jun 2022",
      periodWithTo: "Feb to Jun 2022",
      years: "2022",
      startMonth: "February",
      startYear: "2022",
    },
    trainee: {
      title: "Graduate Engineering Trainee",
      period: "Jul 2022 – Mar 2023",
      periodWithTo: "Jul 2022 to Mar 2023",
      years: "2022 – 2023",
      startMonth: "July",
      startYear: "2022",
    },
    consultant: {
      title: "Software Development Consultant",
      period: "Mar 2023 – May 2025",
      periodWithTo: "Mar 2023 to May 2025",
      years: "2023 – 2025",
      startMonth: "March",
      startYear: "2023",
    },
    senior: {
      title: "Senior Software Developer",
      period: "May 2025 – now",
      periodWithTo: "May 2025 to now",
      years: "2025 – now",
      startMonth: "May",
      startYear: "2025",
    },
  },

  awards: {
    risingStar: { name: "Rising Star Award", shortName: "Rising Star", date: "Aug 2023", year: "2023" },
    persistentPursuit: { name: "Persistent Pursuit Award", shortName: "Persistent Pursuit", date: "Aug 2024", year: "2024" },
    powerhouse: { name: "The Powerhouse Award", shortName: "Powerhouse", date: "Sep 2026", year: "2026" },
  },

  certifications: {
    react: { title: "Advanced React for Enterprise", issuer: "Udemy", date: "Nov 2026", longDate: "November 2026" },
    architecture: {
      title: "Software Architecture and Design of Modern Large Scale Systems",
      issuer: "Udemy",
      date: "Apr 2026",
      longDate: "April 2026",
    },
    css: { title: "Advanced CSS and Sass", issuer: "Udemy", date: "Nov 2024", longDate: "November 2024" },
    azure: { title: "AZ-900 Azure Fundamentals", issuer: "Microsoft", date: "Mar 2023", longDate: "March 2023" },
  },

  skills: {
    frontend: {
      label: "Frontend",
      items: ["Angular", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "DevExtreme", "Storybook"],
    },
    backend: {
      label: "Backend and data",
      items: ["Node.js", "Express", "Python (FastAPI)", "REST", "WebSocket", "PostgreSQL", "Redis"],
    },
    ai: {
      label: "AI",
      items: [
        "LLM integration",
        "LLM agents",
        "Agentic workflows",
        "Prompt engineering",
        "Spec writing",
        "Gemini",
        "Claude Code",
        "GitHub Copilot",
      ],
    },
    delivery: {
      label: "Delivery and quality",
      items: [
        "Azure DevOps",
        "GitHub Actions",
        "semantic-release",
        "Docker",
        "Azure",
        "Playwright",
        "Jest",
        "Vitest",
        "SonarQube",
        "Black Duck",
      ],
    },
  },
};

export type Content = typeof content;
