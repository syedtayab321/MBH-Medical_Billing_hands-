import { services } from "@/content/services";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";
import {
  ArrowUpRight, Activity, FileCheck2, ChartNoAxesCombined, ShieldCheck,
  WalletCards, Users, ClipboardCheck, CalendarDays, CheckCircle2,
  ClipboardList, SearchCheck, Handshake
} from "lucide-react";

export const metadata = {
  title: "Medical Billing Services",
  description: "Explore connected medical billing, coding, revenue cycle, denial management, A/R, credentialing, audit, analytics and patient access support."
};

const icons = [Activity, WalletCards, FileCheck2, ChartNoAxesCombined, ShieldCheck, Users, ClipboardCheck, ChartNoAxesCombined, CalendarDays, CheckCircle2, ShieldCheck];
const artwork = [
  "/images/blog-billing.svg", "/images/blog-billing.svg", "/images/blog-coding.svg",
  "/images/blog-ar.svg", "/images/blog-denials.svg", "/images/blog-credentialing.svg",
  "/images/blog-compliance.svg", "/images/blog-reporting.svg", "/images/blog-eligibility.svg",
  "/images/blog-eligibility.svg", "/images/blog-outsourcing.svg"
];
const stages = [
  { icon: SearchCheck, title: "Understand the workflow", text: "Review patient access, billing responsibilities, systems, payer mix and the points where work gets delayed." },
  { icon: ClipboardList, title: "Define practical support", text: "Agree which tasks, work queues, handoffs and escalation responsibilities belong in the service scope." },
  { icon: Handshake, title: "Review and refine", text: "Use agreed reporting and regular discussions to review open items, recurring issues and process improvements." }
];

export default function Services() {
  return <>
    <section className="page-hero service-page-hero">
      <div className="container service-page-hero-inner">
        <div className="breadcrumbs"><a href="/">Home</a> / Services</div>
        <span className="eyebrow">MEDICAL BILLING HANDS · OUR SERVICES</span>
        <h1>Connected support for every part of your revenue cycle.</h1>
        <p>From patient access to payment follow-up, explore practical services that help keep your billing workflows clear, coordinated and moving forward.</p>
        <div className="hero-actions">
          <Button href="/contact">Request a consultation</Button>
          <Button href="#service-directory" variant="outline">Explore our services <ArrowUpRight size={15}/></Button>
        </div>
        <div className="service-hero-highlights" aria-label="Service overview">
          <span><CheckCircle2 size={16}/> Connected workflows</span>
          <span><CheckCircle2 size={16}/> Clear responsibilities</span>
          <span><CheckCircle2 size={16}/> Practical reporting</span>
        </div>
      </div>
    </section>

    <section className="section service-directory service-directory-refresh" id="service-directory">
      <div className="container">
        <SectionHeading
          eyebrow="THE MBH SERVICE DIRECTORY"
          title="The right support at every step."
          description="Explore our core capabilities. Choose a service to see how its workflow can fit your practice."
          center
        />
        <div className="service-directory-intro">
          <div><span className="service-directory-kicker">BUILT AROUND YOUR WORKFLOW</span><h2>Explore our capabilities</h2></div>
          <p>Each service can stand alone or connect with the wider revenue cycle, based on your practice's needs.</p>
        </div>
        <div className="service-grid service-directory-grid service-directory-grid-refresh">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return <a className="service-card service-directory-card service-image-card service-directory-card-refresh" href={`/services/${s.slug}`} key={s.slug}>
              <div className="service-card-art service-card-art-refresh">
                <img src={artwork[i % artwork.length]} alt={`${s.title} illustration`} loading={i < 3 ? "eager" : "lazy"}/>
                <span className="service-card-art-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="service-icon"><Icon aria-hidden="true"/></span>
                <span className="service-art-label">MBH SERVICE</span>
              </div>
              <div className="service-card-copy service-card-copy-refresh">
                <span className="service-card-number">SERVICE {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <div className="service-card-capabilities service-card-capabilities-refresh">
                  {s.items.slice(0, 2).map(item => <span key={item}><CheckCircle2 size={14}/>{item}</span>)}
                </div>
                <span className="read-link">Explore service <ArrowUpRight size={16}/></span>
              </div>
            </a>;
          })}
        </div>
      </div>
    </section>

    <section className="section service-approach-section service-approach-refresh">
      <div className="container">
        <SectionHeading eyebrow="A CLEAR, PRACTICAL APPROACH" title="A thoughtful process. A clearer workflow." description="We start by understanding your practice, then define responsibilities and agree how the work will be reviewed." center/>
        <div className="service-approach-grid">
          {stages.map((stage, i) => { const Icon = stage.icon; return <article key={stage.title}>
            <span className="service-approach-number">0{i + 1}</span>
            <div className="service-approach-icon"><Icon/></div>
            <h3>{stage.title}</h3><p>{stage.text}</p>
          </article>; })}
        </div>
        <div className="service-approach-note"><ShieldCheck/><p>Service availability, responsibilities, technical access, payer requirements and timelines are confirmed during consultation. No performance outcome is guaranteed.</p></div>
      </div>
    </section>

    <section className="section section-soft">
      <div className="container service-bottom-note service-bottom-note-refresh">
        <div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Let’s map your current workflow.</h2><p>Tell us about your practice, payer mix and current billing process. We can discuss which areas may be relevant to your needs.</p></div>
        <Button href="/contact">Talk with MBH <ArrowUpRight size={16}/></Button>
      </div>
    </section>
    <CTA/>
  </>;
}
