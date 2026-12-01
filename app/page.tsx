import Image from "next/image";
import Navbar from "../components/ui/Navbar";
import { HeroTypewriter } from "../components/ui/hero-typewriter";
import { ResumeDownloadButton } from "../components/ui/resume-download-button";
import { StarBackground } from "../components/ui/star-background";

const skillGroups = [
  {
    name: "Frontend Development",
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Component-Based Architecture",
    ],
  },
  {
    name: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "REST API Development",
      "Backend Architecture",
      "Authentication & Authorization",
    ],
  },
  {
    name: "CRM & Business Systems",
    skills: [
      "HubSpot CRM",
      "HubSpot APIs",
      "CRM Objects & Associations",
      "Custom Properties",
      "Pipelines",
      "Marketing Hub",
      "Customer Lifecycle Automation",
    ],
  },
  {
    name: "Workflow Automation",
    skills: [
      "n8n",
      "Workflow Design",
      "Automation Optimization",
      "Error Handling",
      "Retry Mechanisms",
      "Workflow Monitoring",
      "Logging & Alerting",
    ],
  },
  {
    name: "API Integrations",
    skills: [
      "REST APIs",
      "Webhooks",
      "OAuth 2.0",
      "Stripe",
      "QuickBooks",
      "Zuper FSM",
      "Third-Party Integrations",
      "Real-Time Data Synchronization",
    ],
  },
  {
    name: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL",
      "Database Schema Design",
      "Data Modeling",
    ],
  },
  {
    name: "Security & DevOps",
    skills: [
      "Git",
      "CI/CD",
      "Role-Based Access Control (RBAC)",
      "Secrets Management",
      "Secure Logging",
      "Automated Testing",
      "Monitoring & Troubleshooting",
    ],
  },
];

const workHistory = [
  {
    company: "TECHNICA GREEN ENERGY PVT. LTD.",
    roles: [
      {
        title: "Senior Software Development Engineer",
        period: "Jan 2024 – Oct 2026",
        responsibilities: [
          "Conducted technical audits of software infrastructure and architecture, identifying technical debt, security weaknesses, performance bottlenecks, and integration issues.",
          "Architected and maintained HubSpot CRM integrations using APIs, custom properties, pipelines, workflows, CRM objects, and associations.",
          "Audited and optimized more than 50 n8n automation workflows, consolidating redundant workflows and improving maintainability.",
          "Built resilient automation pipelines with retries, error handling, structured logging, monitoring, and alerting.",
          "Developed integrations connecting HubSpot CRM, Zuper FSM, Stripe, QuickBooks, payroll systems, and external data APIs.",
          "Implemented OAuth 2.0, RBAC, secrets management, and secure communication practices.",
          "Built full-stack business applications, customer self-service portals, automated billing systems, and inspection management workflows using React, TypeScript, Node.js, and PostgreSQL.",
        ],
      },
      {
        title: "Software Development Engineer II",
        period: "Jan 2023 – Dec 2023",
        responsibilities: [
          "Developed and maintained REST APIs, webhook listeners, and backend services using Node.js, TypeScript, and PostgreSQL.",
          "Implemented synchronization between customer, order, CRM, and field-service records.",
          "Troubleshot webhook delivery failures, API rate limits, and CRM synchronization issues.",
          "Implemented retry queues, error handling, and root-cause fixes to improve integration reliability.",
          "Built responsive frontend interfaces using React and TypeScript.",
          "Used Git, CI/CD, automated testing, code reviews, and AI-assisted development tools.",
          "Created technical documentation covering APIs, automation workflows, system dependencies, and integration contracts.",
        ],
      },
      {
        title: "Software Development Engineer I",
        period: "Jan 2022 – Dec 2022",
        responsibilities: [
          "Developed modular full-stack features, REST APIs, and database models.",
          "Worked with JavaScript, TypeScript, React, Node.js, and SQL/NoSQL databases.",
          "Configured HubSpot workflows, CRM object mappings, and third-party API connectors.",
          "Performed pre-deployment QA and maintained operational documentation.",
          "Monitored application and integration performance and troubleshot technical issues.",
        ],
      },
    ],
  },
  {
    company: "LAUNCHCRAFT WEB SOLUTIONS",
    roles: [
      {
        title: "Software Engineer",
        period: "May 2016 – Dec 2018",
        responsibilities: [
          "Designed and developed full-stack web applications using JavaScript, TypeScript, React, Node.js, HTML, and CSS.",
          "Built REST APIs and relational database architectures for commercial and service-oriented businesses.",
          "Implemented OAuth 2.0 authentication, payment integrations, webhook handlers, and automated testing.",
          "Debugged application issues, maintained technical documentation, and independently handled software development tasks.",
        ],
      },
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "HubSpot CRM & n8n Ecosystem Modernization",
    description:
      "Modernized a complex automation ecosystem by auditing and consolidating more than 50 existing n8n workflows into standardized, modular automation pipelines.",
    technologies: [
      "HubSpot CRM",
      "n8n",
      "Zuper FSM",
      "Node.js",
      "TypeScript",
      "REST APIs",
      "Webhooks",
      "OAuth 2.0",
    ],
    highlights: [
      "HubSpot CRM as the centralized source of truth",
      "Real-time synchronization with Zuper FSM using APIs and webhooks",
      "Consolidated redundant workflows and reduced technical debt",
      "Centralized error handling, retry mechanisms, monitoring, and logging",
      "Secure authentication and access-control practices",
    ],
  },
  {
    number: "02",
    title: "Customer Self-Service Portal & Automated Billing Platform",
    description:
      "Developed a full-stack customer self-service platform integrating CRM, payment, billing, and recurring inspection workflows.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Stripe",
      "QuickBooks",
      "HubSpot API",
    ],
    highlights: [
      "Responsive portal with synchronized customer and service records",
      "Automated recurring billing and invoicing with Stripe and QuickBooks",
      "Inspection management and HubSpot CRM synchronization",
      "External property data integration and customer communication automation",
    ],
  },
  {
    number: "03",
    title: "Real-Time Integration & Automation Engine",
    description:
      "Developed backend integration services focused on reliable synchronization between multiple business platforms.",
    technologies: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "REST APIs",
      "Webhooks",
      "n8n",
    ],
    highlights: [
      "Webhook-driven event processing and API synchronization",
      "Retry strategies and API rate-limit handling",
      "Logging and monitoring for integration health",
      "Database consistency supported by modular backend architecture",
    ],
  },
];

const engineeringSteps = [
  "Understand requirements",
  "Analyze existing architecture",
  "Design the solution",
  "Build APIs and components",
  "Integrate systems",
  "Test and validate",
  "Monitor and optimize",
];

const strengths = [
  "System Architecture & Modernization",
  "End-to-End Project Ownership",
  "CRM & Platform Integrations",
  "Automation Workflow Optimization",
  "REST API & Webhook Engineering",
  "Root-Cause Analysis",
  "Technical Debt Reduction",
  "Security & Access Control",
  "Testing & Quality Assurance",
  "Technical Documentation",
  "Independent Problem Solving",
];

function SectionHeading({
  eyebrow,
  title,
  accent,
}: {
  eyebrow: string;
  title: string;
  accent: string;
}) {
  return (
    <div className="mb-14 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
        {title}{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {accent}
        </span>
      </h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <Navbar />

      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
      >
        <StarBackground />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row">
          <div className="relative flex items-center justify-center">
            <Image
              src="/profile.jpg"
              alt="Punit Kanwar Rathore"
              width={520}
              height={620}
              priority
              className="relative z-10 h-auto w-[280px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)] sm:w-[380px] lg:w-[430px]"
            />
          </div>
          <div className="flex w-full justify-center">
            <HeroTypewriter />
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading eyebrow="About Me" title="Get to know" accent="me" />
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Software built to work{" "}
                <span className="text-blue-400">in the real world.</span>
              </h3>
              <p className="mt-5 text-base leading-7 text-neutral-300 sm:text-lg">
                I&apos;m a Full-Stack Software Engineer passionate about
                building reliable, scalable, and user-focused software
                solutions. My work spans frontend development, backend
                engineering, REST API design, CRM integrations, workflow
                automation, and system architecture.
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
                I enjoy solving complex technical problems, modernizing
                existing systems, improving reliability, eliminating redundant
                processes, and connecting platforms through well-designed
                integrations.
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
                My experience includes React, TypeScript, Node.js, PostgreSQL,
                HubSpot CRM, n8n, Zuper FSM, webhooks, OAuth, billing
                integrations, and automation pipelines.
              </p>
              <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
                I believe good software is about understanding the problem,
                designing maintainable solutions, considering downstream
                impacts, and building systems that remain reliable as they
                grow.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white">At a glance</h3>
              <p className="mt-2 text-sm text-neutral-500">
                The systems and teams I work best with
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  ["Specialization", "Full-stack, CRM & integrations"],
                  ["Location", "Jodhpur, Rajasthan, India"],
                  ["Work preference", "Fully remote"],
                  ["Start date", "Immediate"],
                  ["Languages", "English and Hindi"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-4"
                  >
                    <p className="text-xs text-neutral-500">{label}</p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Technical Toolkit"
            title="Skills I"
            accent="work with"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.name}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.06]"
              >
                <h3 className="text-lg font-semibold text-white">
                  {group.name}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-neutral-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Professional Experience"
            title="Where I have"
            accent="worked"
          />
          <div className="space-y-7">
            {workHistory.map((work) => (
              <article
                key={work.company}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8"
              >
                <h3 className="text-lg font-bold tracking-wide text-white sm:text-xl">
                  {work.company}
                </h3>
                <div className="mt-6 space-y-8">
                  {work.roles.map((role) => (
                    <div
                      key={role.title}
                      className="border-l border-blue-400/40 pl-5 sm:pl-6"
                    >
                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <h4 className="text-base font-semibold text-blue-200 sm:text-lg">
                          {role.title}
                        </h4>
                        <p className="text-sm text-neutral-500">
                          {role.period}
                        </p>
                      </div>
                      <ul className="mt-4 space-y-2.5">
                        {role.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex gap-3 text-sm leading-6 text-neutral-400"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                            />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute right-[-10%] top-[10%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Selected Work"
            title="Engineering"
            accent="projects"
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.number}
                className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 hover:-translate-y-1 ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className="flex min-h-32 items-center justify-between bg-gradient-to-br from-blue-500/15 via-purple-500/10 to-transparent px-7 py-6">
                  <span className="text-5xl font-bold tracking-tight text-white/10">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-wider text-blue-200">
                    Integration Engineering
                  </span>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-400">
                    {project.description}
                  </p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-6 text-neutral-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-200"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="approach"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Engineering Approach"
            title="How I build"
            accent="software"
          />
          <p className="mx-auto mb-10 max-w-2xl text-center text-sm leading-7 text-neutral-400 sm:text-base">
            A practical path from understanding the problem to operating a
            dependable solution.
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringSteps.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
              >
                <span className="text-sm font-bold tracking-widest text-cyan-300">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {step}
                </h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="strengths"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Core Strengths"
            title="How I add"
            accent="value"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((strength, index) => (
              <div
                key={strength}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-xs font-semibold text-cyan-200">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-sm font-semibold text-white">
                  {strength}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative overflow-hidden px-6 py-24 sm:min-h-screen"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 animate-pulse rounded-full bg-blue-600/10 blur-[100px]" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 animate-pulse rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="relative z-10 mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let’s Build"
            accent="Something Great Together."
          />
          <p className="mx-auto -mt-7 mb-12 max-w-2xl text-center text-sm leading-7 text-neutral-400 sm:text-base">
            Interested in building scalable applications, improving software
            architecture, integrating platforms, or automating business
            processes? Let&apos;s connect and discuss how we can build reliable
            solutions together.
          </p>

          <div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:border-blue-500/30 hover:bg-white/[0.06]">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Contact details
              </h3>
              <p className="mt-3 text-sm leading-6 text-neutral-400">
                Open to fully remote roles and collaborations.
              </p>
              <div className="mt-7 space-y-3">
                <a
                  href="mailto:punitkanwar8503@gmail.com"
                  className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-blue-500/10"
                >
                  <span aria-hidden="true" className="text-lg">
                    ✉
                  </span>
                  <span>
                    <span className="block text-xs text-neutral-500">
                      Email
                    </span>
                    <span className="mt-1 block text-sm font-medium text-white">
                      punitkanwar8503@gmail.com
                    </span>
                  </span>
                </a>
                <a
                  href="tel:+918094365101"
                  className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-purple-500/10"
                >
                  <span aria-hidden="true" className="text-lg">
                    ☎
                  </span>
                  <span>
                    <span className="block text-xs text-neutral-500">
                      Phone
                    </span>
                    <span className="mt-1 block text-sm font-medium text-white">
                      +91 8094365101
                    </span>
                  </span>
                </a>
                <div className="grid gap-3">
                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                    <p className="text-xs text-neutral-500">Location</p>
                    <p className="mt-1 text-sm font-medium text-white">
                      Jodhpur, Rajasthan, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:border-purple-500/30 hover:bg-white/[0.06]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
                  Let&apos;s work together
                </p>
                <h3 className="mt-3 text-2xl font-bold text-white">
                  Have a system to build or improve?
                </h3>
                <p className="mt-4 text-sm leading-7 text-neutral-400">
                  Send a note about your project, integration needs, or remote
                  role. I&apos;ll be glad to talk through the details.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:punitkanwar8503@gmail.com?subject=Let%27s%20build%20something%20great"
                  className="rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20"
                >
                  Send Email
                </a>
                <ResumeDownloadButton className="rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
