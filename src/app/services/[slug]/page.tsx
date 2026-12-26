import {notFound} from "next/navigation";
import {services} from "@/content/services";
import {CTA} from "@/components/sections/CTA";
import {Button} from "@/components/ui/Button";
import {LeadForm} from "@/components/forms/LeadForm";
import {CheckCircle2,ArrowRight,ShieldCheck,Clock3,FileCheck2} from "lucide-react";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(x=>x.slug===slug);return {title:s?.title||"Service",description:s?.short}}
export default async function ServiceDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const s=services.find(x=>x.slug===slug);if(!s)notFound();return <><section className="service-detail-hero"><div className="container"><div className="breadcrumbs"><a href="/">Home</a> / <a href="/services">Services</a> / {s.title}</div><span className="eyebrow">MBH MEDICAL BILLING HANDS · SERVICES</span><h1>{s.title}</h1><p>{s.short}</p><div className="hero-actions"><Button href="/contact">Discuss your needs <ArrowRight size={16}/></Button><Button href="/services" variant="outline">Explore all services</Button></div><div className="service-hero-proof"><span><ShieldCheck/> Practice-focused workflows</span><span><Clock3/> Consistent follow-up</span><span><FileCheck2/> Clear reporting</span></div></div></section><section className="section service-detail-section"><div className="container service-detail-grid"><main className="service-detail-main"><span className="eyebrow">HOW WE CAN HELP</span><h2>A clearer process for the details that matter.</h2><p className="service-lead">{s.description}</p><div className="service-detail-panel"><h3>What this service can include</h3><div className="service-includes">{s.items.map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p><CheckCircle2/></div>)}</div></div>
            <section className="service-detail-extra">
              <span className="eyebrow">HOW THE WORK CONNECTS</span>
              <h3>From clear inputs to accountable follow-up.</h3>
              <div className="service-detail-extra-grid">
                <article><span>01</span><b>Agree the scope</b><p>Identify the tasks, systems, work queues and handoffs included in the service.</p></article>
                <article><span>02</span><b>Coordinate the work</b><p>Organize the agreed activities with clear ownership, documentation and exception handling.</p></article>
                <article><span>03</span><b>Review what matters</b><p>Discuss open items, recurring issues and reporting that helps the practice decide what to address next.</p></article>
              </div>
            </section>
            <div className="service-note"><ShieldCheck/><p>Every engagement is scoped around your practice, systems, payer mix and operational requirements. Service availability, responsibilities and timelines are confirmed during consultation.</p></div><h2>Connected to your wider revenue cycle</h2><p>Explore related capabilities that may work alongside {s.title.toLowerCase()}.</p><div className="related-services">{services.filter(x=>x.slug!==s.slug).slice(0,3).map(x=><a href={`/services/${x.slug}`} key={x.slug}><b>{x.title}</b><ArrowRight size={16}/></a>)}</div></main><aside className="service-consult-panel"><div className="consult-panel-head"><span className="eyebrow">LET’S TALK</span><h3>Request a consultation</h3><p>Tell us a little about your practice and the support you’re looking for.</p></div><LeadForm compact/><small className="consult-assurance">Please do not submit patient information or protected health information.</small></aside></div></section><CTA/></>}
