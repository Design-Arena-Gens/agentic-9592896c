"use client";

import { useState } from "react";
import styles from "./page.module.css";

type SlideMeta = {
  label: string;
  value: string;
};

type Slide = {
  id: number;
  label: string;
  title: string;
  summary: string;
  script: string;
  highlights: string[];
  meta: SlideMeta[];
};

const slides: Slide[] = [
  {
    id: 1,
    label: "Slide 1",
    title: "The Evolution of Poverty Intervention",
    summary:
      "Introduce the journey from traditional aid to cash-based programs and prime the audience for evidence-driven insights.",
    script:
      "Today we’re going to explore how approaches to poverty intervention have changed over time. We’ll look at the limitations of traditional aid methods, the emergence of direct cash transfers, and what current research suggests about their impact.",
    highlights: [
      "Frame the session as a guided tour of shifting anti-poverty paradigms.",
      "Signal that each section is backed by rigorous evaluation research.",
      "Invite the audience to consider both program design and lived outcomes."
    ],
    meta: [
      { label: "Objective", value: "Set context and preview the story arc." },
      { label: "Audience Prompt", value: "Listen for how evidence reshapes strategies." }
    ]
  },
  {
    id: 2,
    label: "Slide 2",
    title: "Traditional Aid: The Starting Point",
    summary:
      "Describe the legacy toolbox of anti-poverty programs that dominated the late 20th century and the ambitions behind them.",
    script:
      "For decades, many families around the world have lived in extreme poverty. Beginning in the 1960s, charitable organizations invested billions of dollars in traditional aid programs. These included education initiatives, job training, agricultural support, infrastructure development, and health programs, all intended to help people achieve long-term financial independence.",
    highlights: [
      "Emphasize breadth: schools, clinics, roads, agriculture, and microenterprise.",
      "Acknowledge hopeful intent—aid agencies were chasing structural change.",
      "Set up the question of whether these inputs consistently delivered outcomes."
    ],
    meta: [
      { label: "Era", value: "1960s – 1990s development orthodoxy" },
      { label: "Investment", value: "Billions channeled through large NGO and multilateral programs" }
    ]
  },
  {
    id: 3,
    label: "Slide 3",
    title: "What Researchers Found",
    summary:
      "Surface the turning point when rigorous randomized controlled trials challenged assumptions about traditional aid.",
    script:
      "In the late 1990s and early 2000s, economists began using randomized controlled trials to evaluate these programs. The results were surprising: many of these interventions had minimal or short-lived effects on income, and often failed to deliver the transformative change donors expected.",
    highlights: [
      "Call out pioneers such as Banerjee, Duflo, and Kremer who popularized RCTs.",
      "Note that some programs worked, but replications showed mixed or modest gains.",
      "Create space for nuance—implementation quality and context mattered greatly."
    ],
    meta: [
      { label: "Evidence Shift", value: "Rise of RCTs in development economics" },
      { label: "Implication", value: "Demand grew for interventions with measurable, scalable impact" }
    ]
  },
  {
    id: 4,
    label: "Slide 4",
    title: "The Rise of Direct Cash Transfers",
    summary:
      "Explain how technology, behavioral insights, and cost-effectiveness nudged the field toward simply giving people money.",
    script:
      "As skepticism about traditional aid grew, a different idea gained momentum: what if we trusted people to know what they need? With the spread of mobile banking and lower transaction costs, organizations like GiveDirectly began delivering unconditional cash directly to households. Cash became a way to respect choice while avoiding overhead and delays.",
    highlights: [
      "Stress the combination of mobile money, biometric ID, and digital rails enabling scale.",
      "Mention both unconditional and conditional cash transfer models.",
      "Underscore dignity and agency as core design principles."
    ],
    meta: [
      { label: "Catalysts", value: "Mobile money, lower remittance costs, behavioral economics" },
      { label: "Program Icon", value: "GiveDirectly’s early pilots in Kenya and Uganda" }
    ]
  },
  {
    id: 5,
    label: "Slide 5",
    title: "What the Evidence Says Today",
    summary:
      "Share headline findings from recent meta-analyses comparing cash to traditional programs across wellbeing metrics.",
    script:
      "Current research shows that cash transfers reliably increase consumption, resilience, and mental well-being in the short to medium term. Meta-analyses from 2019 onward also suggest that in many cases, cash performs on par with or better than traditional aid at a lower administrative cost. However, cash is not a silver bullet—it works best when markets function and when complemented by public goods like health and education systems.",
    highlights: [
      "Quote effect sizes on consumption, assets, and psychological health where relevant.",
      "Flag cost-per-impact comparisons that favor cash in numerous studies.",
      "Add nuance: spillovers, local inflation, and political economy risks."
    ],
    meta: [
      { label: "Findings", value: "Consistent gains in consumption, assets, food security" },
      { label: "Caveats", value: "Less effective in thin markets or without social protection" }
    ]
  },
  {
    id: 6,
    label: "Slide 6",
    title: "Designing the Next Generation",
    summary:
      "Conclude with guidance on blending cash with systems change and evaluation to keep learning.",
    script:
      "Progress against poverty accelerates when we combine direct cash with thoughtful program design. The charge for practitioners now is to pair cash with the services that create opportunity—like education, healthcare, and job pathways—while keeping rigorous evaluation at the center. That balance lets us honor what we’ve learned and stay accountable to the communities we serve.",
    highlights: [
      "Encourage integrated approaches that treat cash as a platform, not the full solution.",
      "Reinforce commitment to testing, iteration, and feedback from recipients.",
      "End on optimism about the field’s capacity to adapt."
    ],
    meta: [
      { label: "Action", value: "Blend cash with complementary public goods" },
      { label: "Measurement", value: "Invest in continuous evaluation and community input" }
    ]
  }
];

const timeline = [
  {
    year: "1960s–1980s",
    title: "Infrastructure-Led Aid",
    body: "Large NGOs and governments fund schools, clinics, and agricultural extension with limited real-time feedback on impact."
  },
  {
    year: "1997",
    title: "PROGRESA Launches",
    body: "Mexico’s conditional cash transfer paired with RCT evaluation signals a new appetite for measured results."
  },
  {
    year: "2009",
    title: "GiveDirectly Pilots",
    body: "Direct mobile transfers in Kenya demonstrate feasibility of no-strings cash at scale."
  },
  {
    year: "2019–2023",
    title: "Meta-Analytic Evidence",
    body: "Global reviews find cash comparable or superior to many legacy programs on cost-adjusted outcomes."
  },
  {
    year: "Today",
    title: "Blended Playbooks",
    body: "Humanitarian agencies mix cash, vouchers, and services while embedding ongoing impact evaluation."
  }
];

const takeaways = [
  {
    heading: "Evidence First",
    body: "Start with rigorous measurement, stay honest about what the data say, and keep iterating when outcomes fall short."
  },
  {
    heading: "Cash as Platform",
    body: "Treat direct transfers as a flexible foundation that can unlock demand for education, health, and employment services."
  },
  {
    heading: "Design with Dignity",
    body: "Co-create programs with recipients so interventions reinforce agency, trust, and long-term resilience."
  }
];

export default function PresentationPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.badgeRow}>
          <span className={styles.badge}>🎤 Speaker Script</span>
          <span className={styles.badge}>📊 Evidence-Based Narrative</span>
          <span className={styles.badge}>🚀 Vercel Ready</span>
        </div>
        <h1 className={styles.heroTitle}>The Evolution of Poverty Intervention</h1>
        <p className={styles.heroLead}>
          A slide-by-slide script that traces how poverty interventions shifted from large-scale aid projects to direct cash—and what the latest research means for practitioners today.
        </p>
      </section>

      <section className={styles.presentation}>
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <span className={styles.sidebarTitle}>Slide Navigator</span>
            <span className={styles.sidebarHint}>Click to jump to any section</span>
          </div>
          <div className={styles.slideList}>
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              const className = [styles.slideButton, isActive ? styles.slideButtonActive : ""].join(" ").trim();

              return (
                <button
                  key={slide.id}
                  type="button"
                  className={className}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={styles.slideLabel}>{slide.label}</span>
                  <div className={styles.slideTitle}>{slide.title}</div>
                </button>
              );
            })}
          </div>
        </aside>

        <article className={styles.slideContent}>
          <header>
            <h2 className={styles.slideHeading}>{activeSlide.title}</h2>
            <p className={styles.slideSummary}>{activeSlide.summary}</p>
          </header>

          <section className={styles.scriptBlock}>
            <span className={styles.scriptLabel}>Full Script</span>
            <p className={styles.scriptText}>{activeSlide.script}</p>
          </section>

          <section>
            <ul className={styles.highlightList}>
              {activeSlide.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.metaRow}>
            {activeSlide.meta.map((meta) => (
              <div key={meta.label} className={styles.metaCard}>
                <span className={styles.metaLabel}>{meta.label}</span>
                <p className={styles.metaValue}>{meta.value}</p>
              </div>
            ))}
          </section>
        </article>
      </section>

      <section className={styles.timelineSection}>
        <h3 className={styles.sectionTitle}>Context Timeline</h3>
        <div className={styles.timelineGrid}>
          {timeline.map((event) => (
            <div key={event.year} className={styles.timelineCard}>
              <span className={styles.timelineYear}>{event.year}</span>
              <h4 className={styles.timelineHeading}>{event.title}</h4>
              <p className={styles.timelineBody}>{event.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.timelineSection}>
        <h3 className={styles.sectionTitle}>Presenter Takeaways</h3>
        <div className={styles.takeaways}>
          {takeaways.map((takeaway) => (
            <div key={takeaway.heading} className={styles.takeawayCard}>
              <strong>{takeaway.heading}</strong>
              <span>{takeaway.body}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
