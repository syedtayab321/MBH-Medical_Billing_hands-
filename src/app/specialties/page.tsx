import { specialties } from "@/content/specialties";
import { CTA } from "@/components/sections/CTA";
import { SpecialtyExplorer } from "@/components/specialties/SpecialtyExplorer";
import { ArrowRight, BadgeCheck, ClipboardCheck, ShieldCheck, ChartNoAxesCombined } from "lucide-react";

export const metadata = {
  title: "Medical Billing Specialties | MBH",
  description: "Explore specialty-aware medical billing and revenue cycle support across 46 healthcare practice areas.",
};

const benefits = [
  { icon: ClipboardCheck, title: "Workflow-aware billing", text: "Billing support shaped around the services, documentation and charge-capture steps of each practice." },
  { icon: ShieldCheck, title: "Payer detail", text: "Eligibility, authorization and payer requirements considered where they apply." },
  { icon: ChartNoAxesCombined, title: "Clearer follow-through", text: "Claim status, denials and A/R activity organized for better operational visibility." },
];

export default function Specialties() {
  return <>
    <section className="specialties-hero">
      <div className="container specialties-hero-grid">
        <div className="specialties-hero-copy">
          <div className="breadcrumbs"><a href="/">Home</a><span>/</span>Specialties</div>
          <span className="eyebrow"><BadgeCheck size={14}/> SPECIALTY-AWARE REVENUE CYCLE SUPPORT</span>
          <h1>Billing that understands the details of <em>your specialty.</em></h1>
          <p>Explore focused billing support across healthcare practice areas. Find your specialty and see the workflows that matter most.</p>
          <div className="specialties-hero-actions">
            <a className="button button-primary" href="#specialty-explorer">Explore specialties <ArrowRight size={16}/></a>
            <span><strong>{specialties.length}</strong> practice areas</span>
          </div>
          <div className="specialties-hero-proof"><span><ShieldCheck size={16}/> Specialty-aware workflows</span><span><ClipboardCheck size={16}/> Clear claim follow-up</span></div>
        </div>
        <div className="specialties-hero-visual" aria-label="Illustration of connected healthcare specialties and revenue cycle workflows" role="img">
          <div className="specialties-hero-orbit orbit-one"/><div className="specialties-hero-orbit orbit-two"/>
          <div className="specialties-hero-main-art"><img src="/images/specialty-hero.svg" alt=""/></div>
          <div className="specialty-float-card specialty-float-top"><span className="specialty-float-icon"><ClipboardCheck size={17}/></span><span><b>Practice workflows</b><small>Built around your specialty</small></span></div>
          <div className="specialty-float-card specialty-float-bottom"><span className="specialty-float-icon teal"><ChartNoAxesCombined size={17}/></span><span><b>Revenue visibility</b><small>From claim to follow-up</small></span></div>
          <span className="specialty-visual-dot dot-a"/><span className="specialty-visual-dot dot-b"/>
        </div>
      </div>
    </section>

    <section className="section specialty-directory specialty-explorer-section" id="specialty-explorer">
      <div className="container">
        <div className="specialty-explorer-heading"><div><span className="eyebrow">FIND YOUR PRACTICE AREA</span><h2>Explore our specialties</h2><p>Choose a practice area to explore its billing workflow.</p></div><div className="specialty-count-pill"><strong>{specialties.length}</strong><span>specialties covered</span></div></div>
        <SpecialtyExplorer specialties={specialties}/>
      </div>
    </section>

    <section className="section specialty-value-section specialty-value-refresh">
      <div className="container"><div className="specialty-benefit-heading"><span className="eyebrow">THE MBH APPROACH</span><h2>More clarity at every step.</h2><p>Connect the clinical work with the administrative details that keep revenue moving.</p></div>
        <div className="specialty-value-grid">{benefits.map((item, index) => { const Icon = item.icon; return <article key={item.title}><span className="specialty-benefit-number">0{index + 1}</span><div className="specialty-benefit-icon"><Icon size={23}/></div><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div>
      </div>
    </section>
    <CTA/>
  </>;
}
