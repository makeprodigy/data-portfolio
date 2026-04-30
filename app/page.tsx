"use client";

import { useState } from "react";

/* ── Inline SVG Icons ── */
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/>
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.7A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);
const IconLinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const IconLocation = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
  </svg>
);
const IconMapPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
    <circle cx="12" cy="9" r="2.5"/>
  </svg>
);
const IconDocument = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
  </svg>
);

/* ── Tab definitions ── */
const TABS = ["Projects", "Skills", "Education"] as const;
type Tab = (typeof TABS)[number];

/* ── Main Page ── */
export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("Projects");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <span className="header-logo">PSP</span>
          <div className="header-status">
            <span className="status-dot" />
            <span>OPEN TO OPPORTUNITIES</span>
          </div>
        </div>
      </header>

      <main>
        <div className="container">
          <div className="page-content two-column-layout">
            {/* Left Column: Hero Details */}
            <div className="left-column">
              <section className="hero">
                <div className="hero-layout">
                  <div className="hero-left">
                    <div className="hero-eyebrow">Portfolio</div>
                    <h1 className="hero-name">
                      Pushpendra Singh Parihar
                    </h1>
                    <p className="hero-role">Data Visualization &amp; Analytics</p>
                    <p className="hero-tagline">
                      Data Visualization &amp; Analytics Student with hands-on experience building analytics pipelines
                      and interactive Tableau dashboards on real-world datasets (345K+ records). Skilled in Python
                      (Pandas, NumPy, Matplotlib, Seaborn), Excel, and Google Sheets, with a strong foundation in
                      ETL, EDA, and translating complex data into actionable business insights.
                    </p>
                  </div>
                  <div className="hero-right">
                    <a id="cta-resume" href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className="contact-chip" style={{ borderColor: "var(--accent)", color: "var(--accent)", background: "var(--accent-dim)" }}>
                      <IconDocument />View Resume
                    </a>
                    <button id="contact-email" onClick={() => handleCopy("payneparihar13@gmail.com", "email")} className="contact-chip">
                      <IconMail />{copiedEmail ? "Copied!" : "payneparihar13@gmail.com"}
                    </button>
                    <button id="contact-phone" onClick={() => handleCopy("+91 87550 18183", "phone")} className="contact-chip">
                      <IconPhone />{copiedPhone ? "Copied!" : "+91 87550 18183"}
                    </button>
                    <a id="contact-linkedin" href="https://www.linkedin.com/in/pushpendra-parihar2025/" target="_blank" rel="noopener noreferrer" className="contact-chip">
                      <IconLinkedIn />LinkedIn
                    </a>
                    <span className="contact-chip" id="contact-location">
                      <IconLocation />New Delhi, India
                    </span>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Toggleable Sections */}
            <div className="right-column">
              {/* Tabs */}
              <nav className="tabs-nav" role="tablist" aria-label="Portfolio sections">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    id={`tab-${tab.toLowerCase()}`}
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`tab-btn${activeTab === tab ? " active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </nav>

              {/* Panels */}
              <div role="tabpanel" className="tab-panel" key={activeTab} aria-labelledby={`tab-${activeTab.toLowerCase()}`}>
                {activeTab === "Projects" && <ProjectsPanel />}
                {activeTab === "Skills" && <SkillsPanel />}
                {activeTab === "Education" && <EducationPanel />}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-text">© 2026 Pushpendra Singh Parihar</span>
          <div className="footer-links">
            <a href="mailto:payneparihar13@gmail.com" className="footer-link" id="footer-email">EMAIL</a>
            <a href="https://www.linkedin.com/in/pushpendra-parihar2025/" target="_blank" rel="noopener noreferrer" className="footer-link" id="footer-linkedin">LINKEDIN</a>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ═══════════════════════════════════════════════════
   PROJECTS — side-by-side, impact-focused bullets
   ═══════════════════════════════════════════════════ */
function ProjectsPanel() {
  const projects = [
    {
      title: "India Agricultural Productivity Analysis",
      date: "April 2026",
      context: "DVA Capstone",
      stack: ["Python", "Pandas", "Tableau", "Jupyter"],
      link: "https://public.tableau.com/app/profile/pushpendra.parihar/viz/Group17_SectionA_Dashboard_Final/1ExecutiveSummary",
      linkText: "View Dashboard ↗",
      bullets: [
        "Collaborated in a 6-member team analyzing yield patterns across 707 districts and 55+ crops over a 22-year span",
        "Built Python ETL pipeline resolving 4,948 data quality issues in raw government datasets",
        "Designed interactive Tableau dashboard with state, crop, and year filters for yield KPI tracking",
        "Identified eastern states\u2019 yield deficit vs. national median \u2014 informing NABARD credit allocation strategy",
      ],
    },
    {
      title: "Renewable Energy Potential vs. Generation Gap",
      date: "December 2025",
      context: "DVA Capstone",
      stack: ["Google Sheets", "Excel"],
      link: "https://github.com/makeprodigy/DVA-capstone-group-15",
      linkText: "View Repository ↗",
      bullets: [
        "Collaborated in a 6-member team assessing generation-to-potential gaps across 5 renewable sources and Indian states",
        "Standardized mixed-unit government data (MW/MU) using Excel and Google Sheets for cross-source comparison",
        "Defined CUF and Potential\u2013Capacity Gap KPIs to rank states by untapped investment opportunity",
        "Developed comprehensive spreadsheet reports and charts to support renewable infrastructure planning",
      ],
    },
  ];

  return (
    <div className="projects-grid">
      {projects.map((p, i) => (
        <article key={i} className="project-card">
          <h2 className="project-title">{p.title}</h2>
          <div className="project-meta-row">
            <span className="project-context">{p.context}</span>
            <span className="project-date">{p.date}</span>
          </div>
          <div className="project-stack">
            {p.stack.map((s) => (
              <span key={s} className="stack-tag">{s}</span>
            ))}
          </div>
          <ul className="project-bullets">
            {p.bullets.map((b, j) => (
              <li key={j}><span>{b}</span></li>
            ))}
          </ul>
          {p.link && (
            <div className="project-link-wrapper">
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-link">
                {p.linkText}
              </a>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SKILLS — grouped by job function, not tool type
   ═══════════════════════════════════════════════════ */
function SkillsPanel() {
  const categories = [
    {
      label: "Dashboard & Reporting",
      desc: "Building interactive visual layers for stakeholder decisions",
      tags: ["Tableau", "Dashboards", "Filters", "Calculated Fields", "KPIs", "Matplotlib", "Seaborn"],
    },
    {
      label: "Data Engineering",
      desc: "Cleaning, transforming, and preparing data for analysis",
      tags: ["Python", "Pandas", "NumPy", "ETL Pipelines", "Data Cleaning", "EDA", "Jupyter"],
    },
    {
      label: "Business Intelligence",
      desc: "Translating patterns into actionable recommendations",
      tags: ["Statistical Analysis", "KPI Design", "Data Storytelling", "Business Insights"],
    },
    {
      label: "Productivity Tools",
      desc: "Day-to-day analysis and collaboration workflows",
      tags: ["Excel", "Pivot Tables", "VLOOKUP", "Google Sheets"],
    },
  ];

  return (
    <div className="skills-grid">
      {categories.map((cat) => (
        <div key={cat.label} className="skill-category">
          <p className="skill-cat-label">{cat.label}</p>
          <p className="skill-cat-desc">{cat.desc}</p>
          <div className="skill-tags">
            {cat.tags.map((tag) => (
              <span key={tag} className="skill-tag">{tag}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   EDUCATION
   ═══════════════════════════════════════════════════ */
function EducationPanel() {
  return (
    <div className="edu-panel-inner">
      <div className="edu-card">
        <div className="edu-header">
          <h2 className="edu-degree">Bachelor of Computer Science and AI</h2>
          <span className="edu-gpa">8.1 CGPA</span>
        </div>
        <p className="edu-school">Newton School of Technology</p>
        <div className="edu-meta">
          <span className="edu-period"><IconCalendar />08/2024 – Present</span>
          <span className="edu-location"><IconMapPin />Sonipat, Haryana</span>
        </div>
      </div>
    </div>
  );
}
