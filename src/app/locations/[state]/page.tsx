import { notFound } from "next/navigation";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";
import { stateLocations, getStateBySlug } from "@/content/locations";
import { MapPin, Building2, ShieldCheck, ArrowRight, ClipboardCheck, ChartNoAxesCombined, Landmark, FileSearch, Users } from "lucide-react";

export function generateStaticParams(){return stateLocations.map(state=>({state:state.slug}))}
export async function generateMetadata({params}:{params:Promise<{state:string}>}){
  const {state}=await params;const item=getStateBySlug(state);
  return {title:item?`Medical Billing Information for ${item.name}`:"Location",description:item?`Explore medical billing workflow and payer considerations for healthcare practices in ${item.name}.`:"Explore MBH location guides."};
}
export default async function StatePage({params}:{params:Promise<{state:string}>}){
  const {state}=await params;const item=getStateBySlug(state);if(!item)notFound();
  return <>
    <section className="state-detail-hero">
      <div className="container">
        <div className="breadcrumbs"><a href="/">Home</a> / <a href="/locations">United States locations</a> / {item.name}</div>
        <span className="eyebrow">UNITED STATES · {item.region.toUpperCase()} REGION</span>
        <div className="state-detail-title"><span className="state-detail-code state-detail-flag"><img src={`https://flagcdn.com/us-${item.abbr.toLowerCase()}.svg`} alt={`${item.name} state flag`} width="72" height="48" onError={(event)=>{event.currentTarget.onerror=null;event.currentTarget.src="/images/united-states-flag.svg";}}/><b>{item.abbr}</b></span><div><h1>Medical billing information for {item.name}.</h1><p>A state guide to help start a conversation about your practice's billing workflow, payer mix and operational requirements.</p></div></div>
        <div className="state-detail-proof"><span><ShieldCheck/> Practice-focused workflows</span><span><ClipboardCheck/> Organized billing support</span><span><ChartNoAxesCombined/> Clear operational insight</span></div>
      </div>
    </section>
    <section className="state-region-banner"><div className="container"><img src={item.image} alt={`${item.region} region illustration for ${item.name}`} width="900" height="520"/><div><span className="eyebrow">REGIONAL CONTEXT</span><h2>{item.name} · {item.region}</h2><p>This location page is part of MBH's United States state directory. It provides general workflow information and is not a statement of payer participation or a guarantee of service availability.</p></div></div></section>
    <section className="section state-detail-content">
      <div className="container state-detail-grid">
        <main>
          <span className="eyebrow">LOCAL PRACTICE CONSIDERATIONS</span>
          <h2>Start with the needs of your organization.</h2>
          <p>Healthcare practices in {item.name} may work with different Medicare contractors, Medicaid arrangements, commercial payer contracts and specialty-specific requirements. The relevant rules depend on the payer, plan, service, provider participation and current policy. MBH should confirm the proposed scope and operational responsibilities with your team before any engagement.</p>
          <div className="state-benefit-grid">
            <article><Landmark/><h3>Medicare requirements</h3><p>Confirm the applicable Medicare contractor, enrollment status, documentation and current coverage guidance for the services provided.</p></article>
            <article><Users/><h3>Medicaid arrangements</h3><p>Check the current state Medicaid program, managed-care plan requirements, provider participation and authorization processes.</p></article>
            <article><FileSearch/><h3>Commercial payers</h3><p>Review each payer contract, timely filing rules, claim edits, eligibility and appeal requirements independently.</p></article>
          </div>
          <h2>Workflow areas to review</h2>
          <div className="state-workflow-list">
            {["Eligibility and benefits verification before scheduled services","Authorization and referral requirements where applicable","Charge capture, documentation and coding handoffs","Claim preparation, submission and payer response tracking","Payment posting, denial follow-up and A/R prioritization","Reporting cadence, escalation paths and account ownership"].map((text,i)=><div key={text}><span>0{i+1}</span><p>{text}</p><ShieldCheck size={17}/></div>)}
          </div>
          <section className="state-official-resources"><span className="eyebrow">OFFICIAL STATE PROGRAM RESOURCES</span><h2>Check current state Medicaid information.</h2><p>Medicaid and CHIP programs are administered by states and their requirements can change. Use the official federal directories to locate the current state program and agency contacts, then confirm operational and billing requirements with the relevant payer.</p><div><a href="https://www.medicaid.gov/state-overviews" target="_blank" rel="noopener noreferrer">CMS Medicaid State Overviews <ArrowRight size={15}/></a><a href="https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip" target="_blank" rel="noopener noreferrer">State Medicaid agency contacts <ArrowRight size={15}/></a></div></section>
          <div className="state-detail-note"><ShieldCheck/><p>This guide is general information, not legal, coding, reimbursement or payer advice. Verify current requirements with the relevant payer and state program. Do not send patient information or protected health information through the website form.</p></div>
          <Button href="/locations">Browse all 50 states <ArrowRight size={15}/></Button>
        </main>
        <aside className="state-contact-card"><span className="eyebrow eyebrow-light">LET’S CONNECT</span><h3>Have a practice in {item.name}?</h3><p>Tell us about your specialty, payer mix, current billing process and the services you want to discuss. MBH can review whether the proposed scope is a fit.</p><Button href="/contact">Request a consultation <ArrowRight size={15}/></Button><small>Service availability and any state-specific requirements must be confirmed before engagement.</small></aside>
      </div>
    </section>
    <CTA/>
  </>;
}
