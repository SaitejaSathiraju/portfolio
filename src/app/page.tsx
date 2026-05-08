"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { ContactForm } from "@/components/ui/contact-form";
import { motion } from "framer-motion";

/* ─── Design tokens ─────────────────────────────────────────── */
const NAV_ITEMS = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
];

const EXPERIENCES = [
  {
    company: "ParadigmIT",
    role: "AI/ML Engineer",
    period: "2025 – Present",
    location: "India",
    current: true,
    logo: "https://media.licdn.com/dms/image/v2/C4D1BAQEhwK-OoPG9wg/company-background_10000/company-background_10000/0/1637935453258/paradigmitgroup_cover?e=2147483647&v=beta&t=6ji8PGxrRvIn1NIXfjxuUEFExgDFomJ80Fr_JsbPZZo",
    initial: "P",
    url: null,
    description:
      "Leading two production ML initiatives: a Revenue Forecasting pipeline processing millions of rows of time-series data with Prophet, SARIMA, and ARIMA models; and the Swarna Andhra project — a production analytics agent for massive AP government datasets with Google as active stakeholder.",
    tags: ["Prophet", "SARIMA/ARIMA", "LLM Agents", "Google Cloud", "Swarna Andhra"],
  },
  {
    company: "Tech Bharat AI Fellowship",
    role: "AI Fellow — Government of India",
    period: "Mar 2025 – Present",
    location: "Hyderabad & Delhi",
    current: true,
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Emblem_of_Andhra_Pradesh.svg/1280px-Emblem_of_Andhra_Pradesh.svg.png",
    initial: "TB",
    url: null,
    description:
      "Selected from hundreds of applicants nationwide. Built an English-to-Telugu NLP translation system for AP Government documents, currently in beta with the Translation Department and GAD. Represented RTGS, AP Government at India AI Impact Summit 2026, New Delhi. Automation workflows cut manual effort by ~50%.",
    tags: ["English-to-Telugu NLP", "AP Govt Beta", "India AI Summit 2026", "~50% automation"],
  },
  {
    company: "ISRO — National Remote Sensing Centre",
    role: "Software Engineering Intern",
    period: "Aug 2025 – Sep 2025",
    location: "Hyderabad, India",
    current: false,
    logo: "/isro-nrsc-logo.jpg",
    initial: "I",
    url: "https://www.nrsc.gov.in",
    description:
      "Built the Live Smart Search for nrsc.gov.in — in production — indexing 3,000+ web pages and 1,500+ PDFs via a custom PHP/SQL search engine with inverted indices. Built a facial recognition employee lookup system using Python, OpenCV, dlib, and face_recognition. Designed a Next.js/React prototype to modernise legacy PHP infrastructure.",
    tags: ["Live Production", "4,500+ docs", "Face Recognition", "PHP/SQL Custom Engine"],
  },
  {
    company: "AI Research Centre — Woxsen University",
    role: "Project Associate",
    period: "Mar 2025 – Aug 2025",
    location: "Hyderabad, India",
    current: false,
    logo: "https://media.licdn.com/dms/image/v2/D4D0BAQHZHDEPjsbBvA/company-logo_200_200/company-logo_200_200/0/1716202752548/airesearchcentre_logo?e=2147483647&v=beta&t=hEG7j1rf2GC-Bh23Pyo1OQHT5-sWRzwgCqo2n8104mo",
    initial: "A",
    url: "https://woxsen.edu.in",
    description:
      "Developed ML-powered web tools with React and Express. Managed containerised infrastructure with Docker, Kubernetes, and Terraform IaC. Deployed subdomains for client companies and applied ML algorithms to automate key business processes.",
    tags: ["Docker · Kubernetes", "Terraform", "React + Express"],
  },
  {
    company: "MonkeyMonk",
    role: "Co-Founder",
    period: "Jun 2023 – Present",
    location: "India",
    current: false,
    logo: "https://media.licdn.com/dms/image/v2/D560BAQFJcQlC7caxag/company-logo_200_200/company-logo_200_200/0/1690966698483?e=2147483647&v=beta&t=wWqIGtk2uTepD_UfovPgGNSROs_NAYWTnsVcX4FfOtY",
    initial: "M",
    url: "https://monkeymonk.com",
    description:
      "Built and shipped the full MVP in 10 weeks on the MERN stack — connecting spiritual seekers with mentors. Led product design, onboarding flows, and feedback-driven iteration. Recognised by F6S as a top startup for innovation and impact.",
    tags: ["MERN Stack", "10-week launch", "F6S Top Startup"],
  },
];

const FEATURED_PROJECTS = [
  {
    label: "Production · Google Stakeholder",
    title: "Swarna Andhra Analytics Agent",
    description:
      "Production-grade AI analytics agent for Andhra Pradesh state leadership. Handles massive government datasets with intelligent querying and LLM-powered insight generation. Google is an active stakeholder and cloud partner on this project.",
    stack: ["Python", "LLM Agents", "Google Cloud", "FastAPI", "React"],
    color: "from-blue-600 to-violet-600",
    partnerLogo: "https://storage.googleapis.com/gd-prod/images/a910d418-7123-4bc4-aa3b-ef7e25e74ae6.60c498c559810aa0.webp",
    partnerLabel: "Google",
  },
  {
    label: "Enterprise · Millions of Rows",
    title: "Revenue Forecast System",
    description:
      "Enterprise time-series forecasting pipeline at ParadigmIT processing millions of rows of financial and operational data. Implements Prophet, SARIMA, and ARIMA with automated model selection and production-ready REST APIs.",
    stack: ["Prophet", "SARIMA", "ARIMA", "Python", "Pandas"],
    color: "from-indigo-500 to-blue-600",
    partnerLogo: "https://media.licdn.com/dms/image/v2/C4D1BAQEhwK-OoPG9wg/company-background_10000/company-background_10000/0/1637935453258/paradigmitgroup_cover?e=2147483647&v=beta&t=6ji8PGxrRvIn1NIXfjxuUEFExgDFomJ80Fr_JsbPZZo",
    partnerLabel: "ParadigmIT",
  },
];

const OTHER_PROJECTS = [
  {
    title: "AP English-to-Telugu Translation",
    desc: "NLP system for AP Government documents. Beta deployment with Translation Dept & GAD.",
    badge: "Beta · Government",
    url: null,
    stack: ["NLP", "Python", "Telugu"],
  },
  {
    title: "NRSC Smart Search",
    desc: "Live search for nrsc.gov.in. 4,500+ docs indexed. Custom PHP/SQL, no third-party APIs.",
    badge: "Production · ISRO",
    url: "https://www.nrsc.gov.in",
    stack: ["PHP", "SQL", "Crawlers"],
  },
  {
    title: "Cultnode",
    desc: "Community curation platform for blockchain creators and collectors.",
    badge: "Live",
    url: "https://cultnode.com",
    stack: ["Web3", "Full-Stack"],
  },
  {
    title: "EasyDCF",
    desc: "Beginner-friendly DCF automation for financial analysis and valuation.",
    badge: "Live",
    url: "https://easydcf.com",
    stack: ["Finance", "React"],
  },
];

const SKILLS = [
  {
    label: "AI / ML",
    items: ["Time Series Forecasting", "Prophet · SARIMA · ARIMA", "NLP & Translation", "LLM Agents", "Computer Vision", "Face Recognition", "Scikit-learn · Pandas"],
  },
  {
    label: "Full-Stack",
    items: ["React.js · Next.js", "Node.js · Express", "Python · PHP", "TypeScript · JS", "MongoDB · MySQL", "REST APIs", "MERN Stack"],
  },
  {
    label: "Cloud & DevOps",
    items: ["Google Cloud", "Docker · Kubernetes", "Terraform (IaC)", "Linux Server", "CI/CD", "Shell Scripting"],
  },
  {
    label: "Data & Analytics",
    items: ["Large-scale Datasets", "Data Pipelines", "Analytics Dashboards", "SQL · NoSQL", "Corporate Finance", "DCF Valuation"],
  },
];

/* ─── Micro-components ──────────────────────────────────────── */
function Btn({ children, onClick, variant = "primary" }: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full text-[15px] font-semibold cursor-pointer select-none active:scale-[0.97] transition-all duration-150";
  const styles = {
    primary:
      "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:bg-slate-700 dark:hover:bg-slate-100 shadow-sm",
    outline:
      "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5",
  };
  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
      {children}
    </span>
  );
}

/* ─── Animation helpers ─────────────────────────────────────── */
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.48, delay, ease: "easeOut" as const },
  viewport: { once: true, margin: "-40px" },
});

/* ─── Page ──────────────────────────────────────────────────── */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#060A14] text-slate-900 dark:text-slate-50">

      {/* ════════════════════════════════ NAV */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 dark:border-white/[0.06] bg-white/80 dark:bg-[#060A14]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto h-16 px-6 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display font-700 text-[17px] tracking-tight text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Saiteja Sathiraju
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_ITEMS.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className="text-[14px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <AnimatedThemeToggler />
            <button
              onClick={() => setMenuOpen((p) => !p)}
              className="md:hidden p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <motion.div
            className="md:hidden border-t border-slate-100 dark:border-white/[0.06] bg-white dark:bg-[#060A14] px-6 py-4 space-y-1"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {NAV_ITEMS.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className="block w-full text-left py-2.5 text-[15px] font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {n.label}
              </button>
            ))}
          </motion.div>
        )}
      </header>

      {/* ════════════════════════════════ HERO */}
      <section className="pt-28 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-center">

            {/* Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" as const }}
            >
              {/* Status pill */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-[13px] font-semibold"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for opportunities
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" as const }}
                className="font-display text-6xl sm:text-7xl lg:text-[82px] xl:text-[92px] font-extrabold tracking-[-0.04em] leading-[0.95] mb-5 text-slate-900 dark:text-white"
              >
                Sai Teja
                <br />
                <span className="text-blue-600 dark:text-blue-400">Sathiraju</span>
              </motion.h1>

              {/* Role */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="text-[15px] font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-slate-500 mb-5"
              >
                AI / ML Engineer &nbsp;·&nbsp; Full-Stack &nbsp;·&nbsp; Tech Bharat AI Fellow
              </motion.p>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32 }}
                className="text-[17px] text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed mb-8"
              >
                Building <span className="font-semibold text-slate-800 dark:text-slate-200">production-grade AI</span> for
                governments and enterprises — from{" "}
                <span className="text-blue-600 dark:text-blue-400 font-medium">revenue forecasting at millions-of-rows scale</span> to{" "}
                <span className="text-blue-600 dark:text-blue-400 font-medium">NLP for AP state governance</span>.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.38 }}
                className="flex flex-wrap items-center gap-3 mb-8"
              >
                <Btn onClick={() => scrollTo("experience")}>View My Work</Btn>
                <Btn variant="outline" onClick={() => window.open("/cv.pdf", "_blank")}>Download CV</Btn>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.46 }}
                className="flex items-center gap-5"
              >
                {[
                  { label: "LinkedIn", url: "https://linkedin.com/in/saiteja-sathiraju" },
                  { label: "GitHub", url: "https://github.com/SaitejaSathiraju" },
                  { label: "sattirajusaiteja@gmail.com", url: "mailto:sattirajusaiteja@gmail.com" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target={link.url.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="text-[13px] text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* Profile photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-[340px] xl:h-[340px]">
                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-blue-100 to-slate-100 dark:from-blue-950/40 dark:to-slate-900" />
                <div className="absolute inset-[3px] rounded-[25px] overflow-hidden">
                  <Image
                    src="https://media.licdn.com/dms/image/v2/D5603AQF9DEC9_d7gJA/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1716036182743?e=1779926400&v=beta&t=ooJ902TqDN_XEmLlOFklaugMjMUGh6J1Jl0X581cRHA"
                    alt="Saiteja Sathiraju"
                    fill
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 288px, 340px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Achievement strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-16 pt-8 border-t border-slate-100 dark:border-white/[0.06]"
          >
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-slate-400 dark:text-slate-600 mb-4">
              Recognition &amp; presence
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: "🏛️", text: "India AI Impact Summit 2026, New Delhi" },
                { icon: "🇮🇳", text: "Tech Bharat AI Fellow — Govt. of India" },
                { icon: "🚀", text: "Production Systems @ ISRO NRSC" },
                { icon: "☁️", text: "Google Stakeholder — Swarna Andhra" },
                { icon: "🏆", text: "F6S Top Startup — MonkeyMonk" },
              ].map((a) => (
                <span
                  key={a.text}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/[0.08] text-[13px] font-medium text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-white/[0.03]"
                >
                  <span>{a.icon}</span> {a.text}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════ INDIA AI SUMMIT — EDITORIAL */}
      <section className="bg-[#03060F] dark:bg-[#020508] relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
          <div className="absolute top-1/2 left-1/4 w-[600px] h-[400px] bg-blue-900/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Top content */}
          <div className="px-6 pt-20 pb-14 text-center">
            <motion.div {...reveal(0)}>
              <div className="inline-flex items-center gap-3 mb-8">
                <span className="w-10 h-px bg-blue-500/50" />
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-blue-500">
                  National Stage · New Delhi · 2026
                </span>
                <span className="w-10 h-px bg-blue-500/50" />
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.08] tracking-[-0.03em] mb-5">
                Represented AP Government
                <br className="hidden sm:block" />
                <span className="text-blue-400"> at India AI Impact Summit 2026</span>
              </h2>

              <p className="text-[16px] text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8">
                Showcased RTGS AI-powered governance solutions to national policymakers, industry leaders,
                and AI researchers at India&apos;s premier AI policy summit in New Delhi.
              </p>

              <div className="flex flex-wrap justify-center gap-2.5 mb-12">
                {["RTGS · AP Government", "National AI Summit 2026", "New Delhi", "AI Governance", "Public Policy"].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full border border-white/[0.08] text-[13px] text-slate-400 bg-white/[0.03]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Photo grid */}
          <motion.div
            {...reveal(0.1)}
            className="grid grid-cols-3 gap-2 sm:gap-3 px-4 sm:px-6 pb-6"
          >
            {/* Large left photo — summit */}
            <div className="col-span-2 relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[16/10]">
              <Image
                src="/event-photo-a.jpg"
                alt="Saiteja Sathiraju at India AI Impact Summit 2026, New Delhi"
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-4 text-[12px] font-medium text-white/80">
                India AI Impact Summit 2026 · New Delhi
              </div>
            </div>

            {/* Right column — two stacked */}
            <div className="flex flex-col gap-2 sm:gap-3">
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden flex-1">
                <Image
                  src="/event-photo-b.jpg"
                  alt="Saiteja at India AI Summit 2026"
                  fill
                  sizes="33vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              <div className="relative rounded-xl sm:rounded-2xl overflow-hidden flex-1">
                <Image
                  src="/event-photo-c.jpg"
                  alt="Saiteja at Tech Bharat event"
                  fill
                  sizes="33vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-2 left-3 text-[11px] font-medium text-white/70">
                  Tech Bharat · AI Fellowship
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════ ABOUT */}
      <section id="about" className="py-24 px-6 bg-white dark:bg-[#060A14]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

          <motion.div {...reveal(0)}>
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-4">
              Background
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-8">
              About Me
            </h2>
            <div className="space-y-5 text-[16px] text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                I&apos;m an <strong className="font-semibold text-slate-900 dark:text-white">AI/ML Engineer at ParadigmIT</strong> and
                a <strong className="font-semibold text-slate-900 dark:text-white">Tech Bharat AI Fellow</strong> under the
                Government of India. I build production ML systems — time-series forecasting pipelines
                handling millions of rows, NLP translation tools deployed by state governments, and
                analytics agents backed by Google.
              </p>
              <p>
                My footprint: <strong className="font-semibold text-slate-900 dark:text-white">nrsc.gov.in</strong> (4,500+
                indexed documents), the{" "}
                <strong className="font-semibold text-slate-900 dark:text-white">Swarna Andhra analytics platform</strong>, and
                the <strong className="font-semibold text-slate-900 dark:text-white">AP English-to-Telugu translation system</strong>{" "}
                in beta with the Translation Department and GAD.
              </p>
              <p>
                B.Tech Computer Science, Woxsen University. Co-Founder of MonkeyMonk. Former President,
                Centre of Excellence in Business Development &amp; Entrepreneurship.
              </p>
              <p className="text-blue-600 dark:text-blue-400 font-medium not-italic">
                &ldquo;Jack of all trades, master of none, but oftentimes better than a master of one.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Code block */}
          <motion.div {...reveal(0.1)}>
            <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/[0.07] shadow-xl shadow-black/[0.04] dark:shadow-black/40">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-5 py-3.5 bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200 dark:border-white/[0.06]">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
                <span className="ml-3 text-[12px] text-slate-400 font-mono">engineer.ts</span>
              </div>
              {/* Code body */}
              <div className="bg-[#0D1117] dark:bg-[#0D1117] p-6 overflow-x-auto">
                <pre className="font-mono text-[13px] leading-[1.8]">
                  <span className="text-purple-400">const </span>
                  <span className="text-sky-300">engineer</span>
                  <span className="text-white"> = {"{"}</span>{"\n"}
                  {"  "}
                  <span className="text-sky-300">name</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-green-300">&apos;Saiteja Sathiraju&apos;</span>
                  <span className="text-slate-400">,</span>{"\n"}
                  {"  "}
                  <span className="text-sky-300">role</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-green-300">&apos;AI/ML Engineer @ ParadigmIT&apos;</span>
                  <span className="text-slate-400">,</span>{"\n"}
                  {"  "}
                  <span className="text-sky-300">fellowship</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-green-300">&apos;Tech Bharat AI Fellow&apos;</span>
                  <span className="text-slate-400">,</span>{"\n"}
                  {"  "}
                  <span className="text-sky-300">ml</span>
                  <span className="text-slate-400">: [</span>
                  <span className="text-orange-300">&apos;Prophet&apos;</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-orange-300">&apos;SARIMA&apos;</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-orange-300">&apos;NLP&apos;</span>
                  <span className="text-slate-400">, </span>
                  <span className="text-orange-300">&apos;LLM&apos;</span>
                  <span className="text-slate-400">],</span>{"\n"}
                  {"  "}
                  <span className="text-sky-300">live</span>
                  <span className="text-slate-400">: [</span>{"\n"}
                  {"    "}
                  <span className="text-orange-300">&apos;Swarna Andhra Analytics&apos;</span>
                  <span className="text-slate-400">,</span>{"\n"}
                  {"    "}
                  <span className="text-orange-300">&apos;AP Translation System&apos;</span>
                  <span className="text-slate-400">,</span>{"\n"}
                  {"    "}
                  <span className="text-orange-300">&apos;NRSC Smart Search&apos;</span>{"\n"}
                  {"  "}
                  <span className="text-slate-400">],</span>{"\n"}
                  {"  "}
                  <span className="text-sky-300">summit</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-green-300">&apos;India AI Impact Summit 2026&apos;</span>{"\n"}
                  <span className="text-white">{"}"}</span>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════ EXPERIENCE */}
      <section id="experience" className="py-24 px-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal(0)} className="mb-14">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Career
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Work Experience
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-[7px] top-3 bottom-3 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />

            <div className="space-y-5">
              {EXPERIENCES.map((job, i) => (
                <motion.div
                  key={job.company}
                  {...reveal(i * 0.07)}
                  className="relative md:pl-10"
                  onClick={() => job.url && window.open(job.url, "_blank")}
                  style={{ cursor: job.url ? "pointer" : "default" }}
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-0 top-7 w-3.5 h-3.5 rounded-full hidden md:block flex-shrink-0 ${
                    job.current
                      ? "bg-blue-500 ring-4 ring-blue-500/20"
                      : "bg-slate-300 dark:bg-slate-700"
                  }`} />

                  {/* Card */}
                  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 sm:p-8 hover:border-blue-200 dark:hover:border-blue-900/60 hover:shadow-sm transition-all duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div className="flex items-start gap-4">
                        {/* Logo */}
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 flex items-center justify-center flex-shrink-0 shadow-sm">
                          {job.logo ? (
                            <Image
                              src={job.logo}
                              alt={job.company}
                              width={48}
                              height={48}
                              className="w-full h-full object-contain p-1"
                            />
                          ) : (
                            <span className="text-lg font-bold text-slate-600 dark:text-slate-300">
                              {job.initial}
                            </span>
                          )}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <span className="font-display text-[17px] font-bold text-slate-900 dark:text-white">
                              {job.company}
                            </span>
                            {job.current && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-[14px] font-semibold text-blue-600 dark:text-blue-400">{job.role}</p>
                        </div>
                      </div>
                      <div className="sm:text-right shrink-0 pl-16 sm:pl-0">
                        <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400">{job.period}</p>
                        <p className="text-[12px] text-slate-400 dark:text-slate-600">{job.location}</p>
                      </div>
                    </div>

                    <p className="text-[14px] sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {job.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ STATS */}
      <section className="py-20 px-6 bg-white dark:bg-[#060A14] border-y border-slate-100 dark:border-white/[0.05]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-slate-100 dark:divide-slate-900">
            {[
              { n: "2M+", label: "Rows processed", sub: "Revenue forecasting pipeline" },
              { n: "4,500+", label: "Docs indexed", sub: "Live at nrsc.gov.in" },
              { n: "3", label: "Gov deployments", sub: "NRSC · AP Translation · Swarna Andhra" },
              { n: "2026", label: "National summit", sub: "India AI Impact Summit, Delhi" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                {...reveal(i * 0.08)}
                className="text-center md:px-8"
              >
                <div className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-1">
                  {s.n}
                </div>
                <div className="text-[14px] font-semibold text-slate-700 dark:text-slate-300 mb-1">{s.label}</div>
                <div className="text-[12px] text-slate-400 dark:text-slate-600">{s.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ PHOTO STRIP */}
      <div className="bg-slate-50 dark:bg-slate-950 px-6 pb-12 overflow-x-auto scrollbar-none">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-3 sm:gap-4">
            {[
              { src: "/summit-openai.jpg", caption: "AI Summit — OpenAI" },
              { src: "/summit-ap-booth.jpg", caption: "Andhra Pradesh · AI Summit" },
              { src: "/professional-photo-1.jpg", caption: "Saiteja Sathiraju" },
              { src: "/event-photo-d.jpg", caption: "May 2026" },
              { src: "/professional-photo-2.jpg", caption: "Professional" },
              { src: "/graduation-cert.jpg", caption: "Certificate · Award" },
            ].map((photo) => (
              <motion.div
                key={photo.src}
                {...reveal(0.05)}
                className="relative flex-shrink-0 w-56 sm:w-64 h-36 sm:h-44 rounded-2xl overflow-hidden"
              >
                <Image src={photo.src} alt={photo.caption} fill sizes="256px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white/80">{photo.caption}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════ PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal(0)} className="mb-14">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Work
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Projects
            </h2>
          </motion.div>

          {/* Hero 2-up */}
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            {FEATURED_PROJECTS.map((p, i) => (
              <motion.div
                key={p.title}
                {...reveal(i * 0.1)}
                className="relative overflow-hidden bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-8 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                {/* Accent gradient strip */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${p.color} opacity-80`} />

                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide text-white bg-gradient-to-r from-blue-600 to-indigo-600">
                    {p.label}
                  </span>
                  {p.partnerLogo && (
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white flex-shrink-0 p-1">
                      <Image src={p.partnerLogo} alt={p.partnerLabel} width={40} height={40} className="w-full h-full object-contain" />
                    </div>
                  )}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {p.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => <Tag key={t}>{t}</Tag>)}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 4-up grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OTHER_PROJECTS.map((p, i) => (
              <motion.div
                key={p.title}
                {...reveal(i * 0.07)}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                style={{ cursor: p.url ? "pointer" : "default" }}
                onClick={() => p.url && window.open(p.url, "_blank")}
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-semibold text-[14px] text-slate-900 dark:text-white leading-snug">{p.title}</h3>
                  <span className="shrink-0 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-900/50">
                    {p.badge}
                  </span>
                </div>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ SKILLS */}
      <section id="skills" className="py-24 px-6 bg-white dark:bg-[#060A14]">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal(0)} className="mb-14">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Capabilities
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Skills &amp; Expertise
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILLS.map((cat, i) => (
              <motion.div key={cat.label} {...reveal(i * 0.08)}>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-400 dark:text-slate-600 mb-4">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full text-[13px] font-medium border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-300 dark:hover:border-blue-800 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ PUBLICATIONS */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal(0)} className="mb-14">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Research
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Publications
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                type: "Book Chapter",
                title: "Enhancing Recovery: Statistical Approaches for Personalized Rehabilitation",
                publisher: "IGI Global Scientific Publishing — Predictive Algorithms for Rehabilitation and Assistive Systems",
                date: "May 2025",
                authors: "Dr. Revathi Ravilisetty, Sai Teja Sathiraju",
                url: "https://www.igi-global.com",
              },
              {
                type: "Industry Article",
                title: "Can Monkeymonk do it?",
                publisher: "The Indianpreneur",
                date: "Jul 2024",
                authors: "Sai Teja Sathiraju",
                url: "https://theindianpreneur.com",
              },
              {
                type: "Industry Article",
                title: "Saiteja Sathiraju: Pioneering Success with MONKEYMONK",
                publisher: "Audience Reports",
                date: "Jul 2024",
                authors: "Sai Teja Sathiraju",
                url: "https://audiencereports.com",
              },
            ].map((p, i) => (
              <motion.div
                key={p.title}
                {...reveal(i * 0.08)}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-7 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                onClick={() => window.open(p.url, "_blank")}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/50">
                    {p.type}
                  </span>
                  <span className="text-[12px] text-slate-400">{p.date}</span>
                </div>
                <h3 className="font-semibold text-[15px] text-slate-900 dark:text-white mb-2 leading-snug">{p.title}</h3>
                <p className="text-[13px] text-slate-500 dark:text-slate-500 mb-3 leading-relaxed">{p.publisher}</p>
                <p className="text-[12px] text-slate-400">{p.authors}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ RECOMMENDATIONS */}
      <section className="py-24 px-6 bg-white dark:bg-[#060A14]">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal(0)} className="mb-14">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Testimonials
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Recommendations
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              {
                name: "Tarun Kotagiri",
                role: "Professional Colleague",
                quote:
                  "It's rare to come across professionals as passionate and hardworking as Sai Teja. His eagerness to take on challenges and ability to adapt quickly are truly impressive. He doesn't just complete tasks — he takes ownership and strives for excellence.",
              },
              {
                name: "Avani Reddy",
                role: "Team Member",
                quote:
                  "I've had the pleasure of working with Sai Teja and he's an exceptional entrepreneur. His visionary mindset and ability to help others are truly impressive. His approachable personality makes collaboration effortless — he's a great asset to any team.",
              },
            ].map((r, i) => (
              <motion.div
                key={r.name}
                {...reveal(i * 0.1)}
                className="bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-8"
              >
                <p className="text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[14px] font-bold">
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-[14px] text-slate-900 dark:text-white">{r.name}</div>
                    <div className="text-[13px] text-slate-400">{r.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ EDUCATION */}
      <section className="py-24 px-6 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div {...reveal(0)} className="mb-14">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Academic
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Education
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                institution: "Woxsen University",
                degree: "B.Tech — Computer Science",
                period: "Nov 2021 – Aug 2025",
                location: "Hyderabad, India",
                note: "Focus: AI/ML, Full-Stack Development, Entrepreneurship. Led the Centre of Excellence for Business Development as President. Active in AI Research Centre.",
                logo: "https://upload.wikimedia.org/wikipedia/commons/9/98/Woxsen.png",
                url: "https://woxsen.edu.in",
                photo: "/woxsen-graduation.jpg",
              },
              {
                institution: "New York Institute of Finance",
                degree: "Certificate — Corporate Finance, Banking & Securities",
                period: "Dec 2024",
                location: "Online",
                note: "Financial analysis, DCF valuation, capital structure, and risk management. Complements engineering work with strategic financial reasoning.",
                logo: "https://nyif.com/pub/media/images/NYIF103_Logo_Main_HighRes.png",
                url: "https://nyif.com",
              },
            ].map((e, i) => (
              <motion.div
                key={e.institution}
                {...reveal(i * 0.1)}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:border-blue-200 dark:hover:border-blue-900/60 hover:shadow-sm transition-all duration-200 cursor-pointer"
                onClick={() => window.open(e.url, "_blank")}
              >
                {"photo" in e && e.photo && (
                  <div className="relative w-full h-52 sm:h-64 overflow-hidden">
                    <Image
                      src={e.photo as string}
                      alt={`${e.institution} graduation`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-[center_35%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/70 dark:from-slate-900/80 via-transparent to-transparent" />
                  </div>
                )}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row items-start gap-5">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1.5 flex-shrink-0">
                      <Image src={e.logo} alt={e.institution} width={40} height={40} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 mb-1">
                        <div>
                          <h3 className="font-display font-bold text-[17px] text-slate-900 dark:text-white">{e.institution}</h3>
                          <p className="text-[14px] font-semibold text-blue-600 dark:text-blue-400">{e.degree}</p>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <p className="text-[13px] font-medium text-slate-500 dark:text-slate-400">{e.period}</p>
                          <p className="text-[12px] text-slate-400 dark:text-slate-600">{e.location}</p>
                        </div>
                      </div>
                      <p className="text-[14px] text-slate-500 dark:text-slate-400 leading-relaxed mt-2">{e.note}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════ CONTACT */}
      <section id="contact" className="py-24 px-6 bg-white dark:bg-[#060A14]">
        <div className="max-w-2xl mx-auto">
          <motion.div {...reveal(0)} className="text-center mb-12">
            <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-slate-400 dark:text-slate-600 mb-3">
              Get in touch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Let&apos;s Build
              <br />
              Something.
            </h2>
            <p className="text-[16px] text-slate-500 dark:text-slate-400">
              Open to AI/ML consulting, speaking engagements, and interesting collaborations.
            </p>
            <a
              href="mailto:sattirajusaiteja@gmail.com"
              className="inline-block mt-2 text-[15px] font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              sattirajusaiteja@gmail.com ↗
            </a>
          </motion.div>

          <motion.div {...reveal(0.1)}>
            <ContactForm />
          </motion.div>

          <motion.div {...reveal(0.2)} className="mt-10 text-center">
            <button
              onClick={() => window.open("/cv.pdf", "_blank")}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white border border-slate-200 dark:border-slate-700 rounded-full px-6 py-2.5 hover:border-slate-400 dark:hover:border-slate-500 transition-all duration-150"
            >
              Download Full CV ↓
            </button>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════ FOOTER */}
      <footer className="py-10 px-6 border-t border-slate-100 dark:border-white/[0.06] bg-slate-50 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-slate-400 dark:text-slate-600">
            © 2026 Saiteja Sathiraju — Building AI that ships.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: "GitHub", url: "https://github.com/SaitejaSathiraju" },
              { label: "LinkedIn", url: "https://linkedin.com/in/saiteja-sathiraju" },
              { label: "Email", url: "mailto:sattirajusaiteja@gmail.com" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.url}
                target={l.url.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-[13px] text-slate-400 dark:text-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
