import { ArrowRight, BadgeCheck, Building2, CheckCircle2, ClipboardCheck, FileText, HeartHandshake, ShieldCheck, ChartNoAxesCombined, Activity, Info } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import { CostComparisonCalculator } from "@/components/sections/CostComparisonCalculator";
import { AnimatedCount } from "@/components/sections/AnimatedCount";

const lifecycle = [
  ["01","Patient access","Review registration details, eligibility, benefits and authorization requirements before the visit."],
  ["02","Charge capture","Coordinate complete charge information and documentation handoffs with the practice."],
  ["03","Coding review","Apply the practice's approved coding workflow and review relevant payer edits."],
  ["04","Claim preparation","Check claims for missing or inconsistent information before submission."],
  ["05","Submission & tracking","Submit through the agreed process and monitor payer responses and claim status."],
  ["06","Payment posting","Record payer responses, adjustments and patient responsibility for reconciliation."],
  ["07","Denial resolution","Categorize denials, coordinate corrections and prepare appropriate follow-up or appeals."],
  ["08","A/R & reporting","Review aging, open work and trends to support practical next-step decisions."]
];
const challenges = [
  ["Unclear claim status","Create a shared view of submission, payer response and follow-up ownership."],
  ["Repeated denials","Review recurring denial reasons and identify upstream workflow questions."],
  ["Growing A/R","Organize outstanding accounts by age, payer, balance and next action."],
  ["Limited reporting","Agree on a useful set of operational measures and a regular review cadence."],
  ["Staffing pressure","Discuss which billing tasks can be coordinated externally and which remain with the practice."],
  ["Changing payer rules","Build a process for checking current payer guidance rather than relying on assumptions."]
];
const systems = ["AdvancedMD","athenahealth","Allscripts / Veradigm","eClinicalWorks","Epic","Oracle Health","NextGen Healthcare","Tebra","DrChrono","Practice Fusion"];
const faqs = [
  ["What does medical billing outsourcing include?","Scope varies by organization. It may include charge entry, claim preparation, submission, payment posting, denial follow-up, A/R work and reporting. Responsibilities should be documented before work begins."],
  ["Can MBH support different medical specialties?","The website covers a broad range of specialty workflows. The appropriate scope depends on your services, documentation, systems, payer mix and staffing model."],
  ["Do you guarantee a first-pass claim rate or reimbursement amount?","No performance outcome should be assumed or guaranteed. Results depend on documentation, payer contracts, eligibility, coding, coverage rules and other factors."],
  ["How quickly are claims processed?","Turnaround expectations should be agreed during onboarding based on the practice's workflow, data availability, review steps and payer requirements. No universal 48-hour service level is promised here."],
  ["Can you work with our EHR or practice management system?","Tell us which platform and version your practice uses. System access, data exchange, available integrations and security requirements must be assessed before confirming compatibility."],
  ["Is the contact form suitable for patient information?","No. Do not submit patient names, dates of birth, insurance identifiers, medical records or other protected health information through this marketing form."],
  ["How is pricing determined?","Pricing depends on service scope, claim volume, specialty mix, systems, payer mix, responsibilities and reporting requirements. A consultation is needed to define an appropriate proposal."],
  ["Do you serve every US state?","The state directory is provided to help visitors find location-specific information and request a discussion. Service availability and applicable requirements must be confirmed with MBH before engagement."]
];

export function HomeGrowthSections() {
  const faqSchema = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(([question,answer])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema)}}/>
    <section className="section home-proof-section mbh-impact-section" aria-label="MBH scale and capabilities">
      <div className="container mbh-impact-container">
        <div className="mbh-impact-top">
          <div className="mbh-impact-heading">
            <span className="eyebrow">BUILT FOR CONNECTED HEALTHCARE</span>
            <h2>Solutions You<br/>Can Trust</h2>
          </div>
          <div className="mbh-impact-trust" aria-label="Our priorities">
            <div><ShieldCheck/><span>Privacy-conscious<br/>workflows</span></div>
            <div><BadgeCheck/><span>Quality-focused<br/>processes</span></div>
            <div><HeartHandshake/><span>Connected<br/>partnerships</span></div>
          </div>
        </div>
        <div className="mbh-impact-stats">
          <article><strong><AnimatedCount value={130} suffix="K+" duration={1550}/></strong><span>Monthly Active Users</span></article>
          <article><strong><AnimatedCount value={1.1} suffix="B+" decimals={1} duration={1650}/></strong><span>Annual Transactions</span></article>
          <article><strong><AnimatedCount value={250} suffix="B+" duration={1750}/></strong><span>Claims Value Processed</span></article>
          <article><strong><AnimatedCount value={6.1} suffix="K+" decimals={1} duration={1500}/></strong><span>Payer Connections</span></article>
          <article><strong><AnimatedCount value={1.4} suffix="M+" decimals={1} duration={1600}/></strong><span>NPIs Supported</span></article>
        </div>
      </div>
    </section>

    <section className="section section-soft practice-challenges">
      <div className="container">
        <div className="section-heading section-center"><span className="eyebrow">PRACTICE OPERATIONS</span><h2>Billing challenges deserve a clear process.</h2><p>Every organization has its own workflow. These are common operational questions to explore during an initial discussion—not assumptions about your practice.</p></div>
        <div className="challenge-grid">{challenges.map(([title,body],i)=><article className="challenge-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>

    <section className="section claim-lifecycle">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">FROM PATIENT ACCESS TO ACCOUNT RESOLUTION</span><h2>A transparent view of the billing lifecycle.</h2><p>Each step has a defined purpose. The exact handoffs, turnaround expectations and responsibilities are agreed with each practice.</p></div>
        <div className="lifecycle-grid">{lifecycle.map(([number,title,body])=><article className="lifecycle-card" key={number}><span>{number}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div>
      </div>
    </section>

    <section className="section section-soft cost-comparison-section">
      <div className="container cost-comparison-layout">
        <div className="cost-comparison-copy"><span className="eyebrow">MAKE AN INFORMED COMPARISON</span><h2>Compare the full cost of in-house and outsourced billing.</h2><p>Salary alone rarely reflects the full cost of an in-house billing operation. Consider benefits, training, software, management time, coverage and continuity alongside any external service fee.</p><div className="cost-model-list"><span><CheckCircle2/> Staffing and benefits</span><span><CheckCircle2/> Software and operating tools</span><span><CheckCircle2/> Training and coverage</span><span><CheckCircle2/> Service scope and oversight</span></div><p className="cost-caveat">There is no universal savings percentage. Use the calculator with your own figures and request a scoped proposal before making a decision.</p></div>
        <CostComparisonCalculator/>
      </div>
    </section>

    <section className="section expertise-section">
      <div className="container expertise-layout">
        <div><span className="eyebrow">PROFESSIONAL STANDARDS</span><h2>Credential-aware work. Clear accountability.</h2><p>Medical billing and coding work should be performed by appropriately trained people using current payer guidance, documented procedures and defined quality review. Ask MBH to confirm the qualifications and responsibilities of the team assigned to your account.</p><div className="credential-tags"><span><BadgeCheck/> CPC</span><span><BadgeCheck/> CPB</span><span><BadgeCheck/> CPMA</span><span><BadgeCheck/> CPPM</span></div><small>These are examples of recognized professional credential designations, not a claim that every MBH team member holds them. Individual credentials should be verified before engagement.</small></div>
        <div className="expertise-visual"><div className="expertise-orbit"/><div className="expertise-center"><ShieldCheck size={34}/><b>Quality-minded workflows</b><span>Document · Review · Improve</span></div><div className="expertise-float expertise-float-one"><ClipboardCheck/><span>Defined responsibilities</span></div><div className="expertise-float expertise-float-two"><ChartNoAxesCombined/><span>Useful reporting</span></div></div>
      </div>
    </section>

    <section className="section section-soft technology-section">
      <div className="container"><div className="section-heading section-center"><span className="eyebrow">PRACTICE TECHNOLOGY</span><h2>Tell us which systems your team uses.</h2><p>These are examples of EHR and practice-management platforms that may come up in a workflow discussion. Their appearance here does not imply a formal partnership, certification or pre-built integration.</p></div><div className="technology-grid">{systems.map((system,i)=><div className="technology-card" key={system}><span>0{i+1}</span><strong>{system}</strong><small>Compatibility to be assessed</small></div>)}</div><p className="technology-disclaimer">Any access, data transfer or integration must be reviewed for technical feasibility, contractual permissions and applicable privacy/security requirements.</p></div>
    </section>

    <section className="section faq-section">
      <div className="container faq-layout"><div className="faq-intro"><span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2>Helpful answers before you get started.</h2><p>Have a question that isn't covered here? Tell us about your practice and we can discuss it.</p><a className="read-link" href="/contact">Ask our team <ArrowRight size={16}/></a><div className="faq-mark"><Info/></div></div><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div>
    </section>

    <section className="section section-soft homepage-consult-section">
      <div className="container homepage-consult-layout"><div><span className="eyebrow">START A CONVERSATION</span><h2>Let’s understand your billing workflow.</h2><p>Share your organization type, service interests and preferred contact details. Please do not include patient information or protected health information.</p><div className="consult-assurance-list"><span><ShieldCheck/> No patient data requested</span><span><HeartHandshake/> Scope discussed before proposal</span><span><Activity/> Clear next steps</span></div></div><div className="homepage-consult-form"><h3>Request a consultation</h3><LeadForm/></div></div>
    </section>
  </>;
}
