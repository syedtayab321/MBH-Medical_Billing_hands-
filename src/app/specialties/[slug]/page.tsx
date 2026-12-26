import {notFound} from "next/navigation";
import {specialties} from "@/content/specialties";
import {services} from "@/content/services";
import {CTA} from "@/components/sections/CTA";
import {Button} from "@/components/ui/Button";
import {CheckCircle2,ArrowRight,Stethoscope,ClipboardCheck,ChartNoAxesCombined,ShieldCheck} from "lucide-react";

export function generateStaticParams(){return specialties.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const s=specialties.find(x=>x.slug===slug);
  return {title:`${s?.name||"Specialty"} Medical Billing`,description:s?.description};
}
export default async function Specialty({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const s=specialties.find(x=>x.slug===slug);if(!s)notFound();
  return <>
    <section className="specialty-detail-hero">
      <div className="container">
        <div className="breadcrumbs"><a href="/">Home</a> / <a href="/specialties">Specialties</a> / {s.name}</div>
        <span className="eyebrow">SPECIALTY BILLING SUPPORT</span>
        <h1>{s.name} medical billing support.</h1>
        <p>{s.description}</p>
        <div className="hero-actions"><Button href="/contact">Discuss your practice <ArrowRight size={16}/></Button><Button href="/specialties" variant="outline">Explore all specialties</Button></div>
        <div className="specialty-hero-tags"><span><ShieldCheck/> Workflow-aware support</span><span><ClipboardCheck/> Organized claim processes</span><span><ChartNoAxesCombined/> Useful reporting</span></div>
      </div>
    </section>
    <section className="section specialty-detail-section">
      <div className="container">
        <div className="specialty-detail-intro">
          <div><span className="eyebrow">BUILT AROUND YOUR PRACTICE</span><h2>Billing support that starts with understanding your specialty.</h2></div>
          <p>{s.description} We begin by understanding the way your team works, then discuss a practical scope for billing coordination, follow-up and reporting.</p>
        </div>
        <div className="specialty-workflow-grid">
          {s.workflow.map((step,i)=><article className="specialty-workflow-card" key={step.title}><span>0{i+1}</span><div className="specialty-workflow-icon">{i===0?<Stethoscope/>:i===1?<ClipboardCheck/>:<ChartNoAxesCombined/>}</div><h3>{step.title}</h3><p>{step.text}</p></article>)}
        </div>
        <section className="specialty-context-section">
          <div className="specialty-context-heading">
            <span className="eyebrow">MAKE THE WORKFLOW SPECIFIC</span>
            <h2>Details worth understanding before work begins.</h2>
            <p>These questions help connect the specialty's day-to-day services with the administrative process. The exact requirements should be checked against current payer guidance and your practice's own policies.</p>
          </div>
          <div className="specialty-context-grid">
            <article><span><Stethoscope/></span><h3>Services and visit mix</h3><p>Clarify the visits, procedures, settings and provider types that make up the practice's service mix.</p></article>
            <article><span><ClipboardCheck/></span><h3>Documentation and coding</h3><p>Understand what documentation is available, how charges are captured and where coding review or clarification is needed.</p></article>
            <article><span><ShieldCheck/></span><h3>Payer rules and follow-up</h3><p>Identify eligibility, authorization, claim edits, appeal pathways and follow-up responsibilities that apply.</p></article>
          </div>
        </section>
        <div className="specialty-detail-columns">
          <main className="specialty-detail-main">
            <span className="eyebrow">PRACTICE-SPECIFIC CONSIDERATIONS</span>
            <h2>Areas we can review together</h2>
            <p className="service-lead">The exact workflow depends on the services your practice provides, payer requirements, documentation and internal responsibilities. These are common areas to discuss when shaping a specialty-aware billing process.</p>
            <div className="specialty-focus-list">{s.focus.map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p><CheckCircle2/></div>)}</div>
            <div className="specialty-detail-note"><ShieldCheck/><p>All services are scoped to your organization’s needs. Coding, coverage and authorization requirements should be confirmed against current documentation and payer guidance.</p></div>
            <h2>Connected revenue cycle services</h2>
            <p>These services may support different stages of your practice’s billing workflow.</p>
            <div className="related-services">{services.slice(0,6).map(x=><a href={`/services/${x.slug}`} key={x.slug}><b>{x.title}</b><ArrowRight size={16}/></a>)}</div>
          </main>
          <aside className="specialty-aside"><Stethoscope size={32}/><span className="eyebrow eyebrow-light">LET’S TALK</span><h3>Let’s understand your practice.</h3><p>Tell us about your specialty, current billing process and the areas where you need support.</p><Button href="/contact">Request a consultation</Button><a href="/specialties">Browse all specialties <ArrowRight size={14}/></a></aside>
        </div>
      </div>
    </section>
    <CTA/>
  </>;
}
