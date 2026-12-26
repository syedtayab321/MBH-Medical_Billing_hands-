import { specialties } from "@/content/specialties";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CTA } from "@/components/sections/CTA";
import { Stethoscope, ArrowUpRight, ClipboardCheck, ShieldCheck, ChartNoAxesCombined } from "lucide-react";

export const metadata = {
  title: "Medical Billing Specialties",
  description: "Explore specialty-aware medical billing and revenue cycle support across a broad range of healthcare practice areas."
};

function specialtyArtwork(name: string) {
  const n = name.toLowerCase();
  if (/cardio|vascular|heart/.test(n)) return "/images/blog-reporting.svg";
  if (/dermat|plastic|wound/.test(n)) return "/images/blog-compliance.svg";
  if (/dental|oral/.test(n)) return "/images/blog-eligibility.svg";
  if (/radiology|imaging|pathology|laboratory/.test(n)) return "/images/blog-coding.svg";
  if (/mental|psych|psychiatry|neurology|sleep/.test(n)) return "/images/blog-outsourcing.svg";
  if (/orth|surgery|anesthesia|crna|pain/.test(n)) return "/images/blog-denials.svg";
  if (/pedi|neonat|family|geri|internal|urgent/.test(n)) return "/images/blog-billing.svg";
  if (/gastro|nephro|endo|rheum|pulmon|allergy/.test(n)) return "/images/blog-payment.svg";
  return "/images/blog-credentialing.svg";
}

const highlights = [
  { icon: ClipboardCheck, title: "Documentation-aware workflows", text: "Consider the service, visit type, supporting documentation and charge-capture handoffs that shape each specialty's billing process." },
  { icon: ShieldCheck, title: "Payer and authorization detail", text: "Review eligibility, benefit, referral and authorization requirements where they apply to the service and payer." },
  { icon: ChartNoAxesCombined, title: "Visibility beyond submission", text: "Connect claim status, denials, payment follow-up and A/R information so teams can see where work needs attention." }
];

export default function Specialties() {
  return <>
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumbs"><a href="/">Home</a> / Specialties</div>
        <span className="eyebrow">SPECIALTY BILLING SUPPORT</span>
        <h1>Support shaped around the way your specialty works.</h1>
        <p>Different specialties have different documentation, coding, payer and operational considerations. Explore the practice areas and start a conversation about your requirements.</p>
      </div>
    </section>

    <section className="section specialty-directory">
      <div className="container">
        <SectionHeading eyebrow="EXPLORE PRACTICE AREAS" title="A broad range of specialty workflows." description="Choose a specialty to explore common billing considerations, workflow priorities and the service areas that may be relevant to your practice." center/>
        <div className="specialty-directory-intro">
          <div><span className="specialty-directory-intro-icon"><Stethoscope/></span><div><b>Built around the details of your specialty</b><p>Start with the services you provide, the documentation your team creates and the payer rules that affect your workflow.</p></div></div>
          <span className="specialty-total"><strong>{specialties.length}</strong><small>practice areas</small></span>
        </div>
        <div className="specialty-grid specialty-directory-grid">
          {specialties.map((s, i) => <a className="specialty-chip specialty-directory-card specialty-image-card" href={`/specialties/${s.slug}`} key={s.slug}>
            <div className="specialty-card-art">
              <img src={specialtyArtwork(s.name)} alt="" loading="lazy"/>
              <span className="specialty-number">{String(i + 1).padStart(2, "0")}</span>
              <span className="specialty-chip-icon"><Stethoscope size={19}/></span>
            </div>
            <div className="specialty-card-copy">
              <b>{s.name}</b>
              <p>{s.description}</p>
              <div className="specialty-card-tags">{s.focus.slice(0, 2).map(item => <span key={item}>{item}</span>)}</div>
              <span className="read-link">Explore specialty <ArrowUpRight size={15}/></span>
            </div>
          </a>)}
        </div>
      </div>
    </section>

    <section className="section specialty-value-section">
      <div className="container">
        <SectionHeading eyebrow="SPECIALTY-AWARE SUPPORT" title="Look beyond the specialty name." description="A practical billing conversation connects clinical service patterns with the administrative details that move claims through the revenue cycle." center/>
        <div className="specialty-value-grid">
          {highlights.map(item => { const Icon = item.icon; return <article key={item.title}><span><Icon/></span><h3>{item.title}</h3><p>{item.text}</p></article>; })}
        </div>
      </div>
    </section>
    <CTA/>
  </>;
}
