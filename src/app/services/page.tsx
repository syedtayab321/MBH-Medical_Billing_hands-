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
  { icon: SearchCheck, title: "Understand the workflow", text: "Review your current patient access, billing responsibilities, systems, payer mix and the points where work gets delayed." },
  { icon: ClipboardList, title: "Define practical support", text: "Agree which tasks, work queues, handoffs, communication channels and escalation responsibilities belong in the service scope." },
  { icon: Handshake, title: "Review and refine", text: "Use agreed reporting and regular discussions to review open items, recurring issues and opportunities to improve the process." }
];

export default function Services() {
  return <>
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumbs"><a href="/">Home</a> / Services</div>
        <span className="eyebrow">OUR SERVICES · END-TO-END SUPPORT</span>
        <h1>Connected billing services for a healthier revenue cycle.</h1>
        <p>Explore the capabilities that support each stage of your practice's billing and patient access workflows—from eligibility and coding to claims, reimbursement and reporting.</p>
        <div className="hero-actions">
          <Button href="/contact">Request a consultation</Button>
          <Button href="#service-directory" variant="outline">Browse services <ArrowUpRight size={15}/></Button>
        </div>
      </div>
    </section>

    <section className="section service-directory" id="service-directory">
      <div className="container">
        <SectionHeading eyebrow="THE MBH SERVICE DIRECTORY" title="The right support at every step." description="Explore each capability in more detail. Every service can be discussed as a standalone workflow or as part of a wider revenue cycle scope." center/>
        <div className="service-grid service-directory-grid">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return <a className="service-card service-directory-card service-image-card" href={`/services/${s.slug}`} key={s.slug}>
              <div className="service-card-art">
                <img src={artwork[i % artwork.length]} alt="" loading="lazy"/>
                <span className="service-card-art-index">0{i + 1}</span>
                <span className="service-icon"><Icon/></span>
              </div>
              <div className="service-card-copy">
                <span className="service-card-number">SERVICE {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="service-card-capabilities">
                  {s.items.slice(0, 3).map(item => <span key={item}><CheckCircle2 size={13}/>{item}</span>)}
                </div>
                <span className="read-link">Explore service <ArrowUpRight size={15}/></span>
              </div>
            </a>;
          })}
        </div>
      </div>
    </section>

    <section className="section service-approach-section">
      <div className="container">
        <SectionHeading eyebrow="A CLEAR, PRACTICAL APPROACH" title="From discovery to a defined workflow." description="A useful service relationship starts with understanding the practice, setting clear responsibilities and agreeing how progress will be reviewed." center/>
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
      <div className="container service-bottom-note">
        <div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Let’s map your current workflow.</h2><p>Tell us about your practice, payer mix and current billing process. We can discuss which areas may be relevant to your needs.</p></div>
        <Button href="/contact">Talk with MBH <ArrowUpRight size={16}/></Button>
      </div>
    </section>
    <CTA/>
  </>;
}
