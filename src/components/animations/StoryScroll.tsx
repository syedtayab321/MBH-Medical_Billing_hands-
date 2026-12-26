"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity, ArrowRight, Building2, ChartNoAxesCombined,
  Check, Search, ShieldCheck, Stethoscope, Workflow
} from "lucide-react";

const panels = [
  {
    id: "01",
    eyebrow: "CLAIMS REIMBURSEMENT",
    title: "Simplify claims reimbursement",
    link: "Explore medical billing services",
    href: "/services",
    points: [
      "Verify insurance eligibility before intake",
      "Review claims for missing or inconsistent details",
      "Submit claims and monitor payer responses",
      "Track claim status through the billing workflow",
    ],
    visualTitle: "Connected claims workflow",
    visualLabel: "CLAIM ROUTING",
    icon: Workflow,
    chips: ["Eligibility", "Claim review", "Submission"],
  },
  {
    id: "02",
    eyebrow: "PAYER–PROVIDER RELATIONSHIPS",
    title: "Support payer-provider relations",
    link: "Explore payer gateway solutions",
    href: "/services/denial-management",
    points: [
      "Review payer responses and rejection patterns",
      "Coordinate corrections and appropriate resubmissions",
      "Support claim routing and payer follow-up",
      "Keep workflow responsibilities clear",
    ],
    visualTitle: "Payer coordination",
    visualLabel: "CONNECTED PARTNERS",
    icon: Building2,
    chips: ["Your practice", "MBH workflow", "Payers"],
  },
  {
    id: "03",
    eyebrow: "REVENUE RECOVERY",
    title: "Strengthen revenue recovery",
    link: "Explore accounts receivable",
    href: "/services/accounts-receivable",
    points: [
      "Review aging and outstanding receivables",
      "Prioritize follow-up by payer, age and status",
      "Identify recurring denial and payment issues",
      "Support appropriate appeals and next steps",
    ],
    visualTitle: "A/R follow-up overview",
    visualLabel: "REVENUE VISIBILITY",
    icon: Search,
    chips: ["Review", "Prioritize", "Follow up"],
  },
  {
    id: "04",
    eyebrow: "PRACTICE-AWARE SUPPORT",
    title: "Support informed practice decisions",
    link: "Explore who we serve",
    href: "/who-we-serve",
    points: [
      "Understand the needs of each care setting",
      "Consider specialty and payer workflow differences",
      "Coordinate information and administrative handoffs",
      "Keep teams informed with useful updates",
    ],
    visualTitle: "Practice-first coordination",
    visualLabel: "PRACTICE CONTEXT",
    icon: Stethoscope,
    chips: ["Care setting", "Specialty", "Payer mix"],
  },
  {
    id: "05",
    eyebrow: "WORKFLOW VISIBILITY",
    title: "Run a more organized practice",
    link: "Talk with our team",
    href: "/contact",
    points: [
      "Clarify roles, handoffs and task ownership",
      "Coordinate billing and documentation workflows",
      "Review operational information regularly",
      "Identify practical opportunities to improve",
    ],
    visualTitle: "One clear operating picture",
    visualLabel: "ONGOING REVIEW",
    icon: ChartNoAxesCombined,
    chips: ["People", "Process", "Progress"],
  },
];

function StoryArtwork({ active }: { active: number }) {
  const panel = panels[active];
  const Icon = panel.icon;
  return (
    <div className={`mbh-story-artwork mbh-story-artwork-${active + 1}`}>
      <div className="mbh-story-orbit mbh-story-orbit-one" />
      <div className="mbh-story-orbit mbh-story-orbit-two" />
      <div className="mbh-story-orbit-dot dot-a" />
      <div className="mbh-story-orbit-dot dot-b" />
      <div className="mbh-story-orbit-dot dot-c" />
      <div className="mbh-story-visual-main">
        <div className="mbh-story-visual-icon"><Icon size={39} strokeWidth={1.7} /></div>
        <span className="mbh-story-visual-label">{panel.visualLabel}</span>
        <strong>{panel.visualTitle}</strong>
        <div className="mbh-story-visual-chips">
          {panel.chips.map((chip, index) => (
            <span key={chip}><i>{String(index + 1).padStart(2, "0")}</i>{chip}<Check size={13} /></span>
          ))}
        </div>
      </div>
      <div className="mbh-story-float-card mbh-story-float-top">
        <span className="mbh-story-float-icon"><Activity size={17}/></span>
        <span><b>Workflow connected</b><small>Clear next steps</small></span>
      </div>
      <div className="mbh-story-float-card mbh-story-float-bottom">
        <ShieldCheck size={19}/>
        <span><b>Practice-first support</b><small>Built around your process</small></span>
      </div>
      <div className="mbh-story-art-glow" />
    </div>
  );
}

export function StoryScroll() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-story-panel]"));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const next = Number((visible.target as HTMLElement).dataset.storyPanel);
      if (Number.isFinite(next)) setActive(next);
    }, {
      root: null,
      rootMargin: "-38% 0px -38% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const current = panels[active];

  return (
    <section ref={rootRef} className="mbh-scroll-story" aria-label="How MBH supports your revenue cycle">
      <div className="mbh-scroll-story-inner">
        <div className="mbh-scroll-story-visual-column">
          <div className="mbh-scroll-story-sticky">
            <div className="mbh-scroll-story-visual-heading">
              <span>THE MBH APPROACH</span>
              <b>{String(active + 1).padStart(2, "0")} <i>/ 05</i></b>
            </div>
            <div className="mbh-scroll-story-visual-stage">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  className="mbh-story-scene"
                  initial={{ opacity: 0, y: 24, scale: .96, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -18, scale: 1.025, filter: "blur(4px)" }}
                  transition={{ duration: .55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <StoryArtwork active={active} />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mbh-scroll-story-progress" aria-hidden="true">
              {panels.map((panel, index) => <i key={panel.id} className={index <= active ? "is-active" : ""} />)}
            </div>
          </div>
        </div>

        <div className="mbh-scroll-story-content">
          {panels.map((panel, index) => (
            <article
              className={`mbh-story-panel ${index === active ? "is-current" : ""}`}
              data-story-panel={index}
              key={panel.id}
            >
              <div className="mbh-story-panel-copy">
                <span className="mbh-story-panel-number">{panel.id}</span>
                <span className="mbh-story-panel-eyebrow">{panel.eyebrow}</span>
                <h2>{panel.title}</h2>
                <a href={panel.href} className="mbh-story-panel-link">{panel.link}<ArrowRight size={17}/></a>
                <ul>
                  {panel.points.map((point) => <li key={point}><Check size={16}/>{point}</li>)}
                </ul>
              </div>
              <div className="mbh-story-mobile-art"><StoryArtwork active={index}/></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
