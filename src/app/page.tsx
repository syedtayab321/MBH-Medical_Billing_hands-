import { ArrowRight, ArrowUpRight, Check, CheckCircle2, ClipboardCheck, FileCheck2, HeartHandshake, ShieldCheck, ChartNoAxesCombined, Stethoscope, WalletCards, Activity, Users, Building2, FileText, FlaskConical, BookOpen, BadgeCheck, CircleDollarSign } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { specialties } from "@/content/specialties";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { StoryScroll } from "@/components/animations/StoryScroll";
import { blogPosts } from "@/content/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { HomeGrowthSections } from "@/components/sections/HomeGrowthSections";

const serviceIcons = [WalletCards, FileCheck2, ChartNoAxesCombined, ShieldCheck, Activity, ClipboardCheck];
const capabilities = [
  { icon: Users, title: "Healthcare practices", text: "Support designed around the day-to-day needs of independent and growing practices." },
  { icon: Building2, title: "Hospitals & facilities", text: "Structured billing workflows for teams managing complex operational requirements." },
  { icon: Stethoscope, title: "Specialty providers", text: "Billing support that recognizes the differences between clinical specialties." },
  { icon: CircleDollarSign, title: "Revenue teams", text: "Clear follow-up, useful reporting and a practical view of the revenue cycle." },
];

function NetworkVisual() {
  return <div className="network-visual" aria-label="Illustration of connected healthcare providers and billing workflows">
    <div className="network-lines" />
    <div className="network-node node-practice"><Stethoscope/><span>Medical<br/>Practices</span></div>
    <div className="network-node node-payer"><Building2/><span>Insurance<br/>Payers</span></div>
    <div className="network-node node-lab"><FlaskConical/><span>Laboratories</span></div>
    <div className="network-node node-hospital"><Activity/><span>Health<br/>Systems</span></div>
    <div className="network-core"><span className="core-mark">MBH</span><strong>Claims workflow</strong><small>Connected revenue cycle</small><div className="core-pills"><i/><i/><i/></div></div>
    <div className="network-node node-specialty"><HeartHandshake/><span>Specialty<br/>Providers</span></div>
  </div>;
}

function ClearinghouseVisual() {
  return <div className="clearing-visual"><div className="dot-matrix"/><div className="flow-card flow-source"><strong>YOUR PRACTICE</strong><div className="flow-dots">● ● ● ● ●<br/>● ● ● ● ●</div></div><div className="flow-card flow-hub"><span className="hub-symbol">M</span><strong>MBH MEDICAL BILLING</strong><small>Billing workflow</small><div className="flow-dots">● ● ● ● ● ●<br/>● ● ● ● ● ●</div></div><div className="flow-card flow-payer"><strong>INSURANCE PAYER</strong><div className="flow-dots">● ● ●<br/>● ● ●</div></div><div className="flow-connector connector-one"/><div className="flow-connector connector-two"/><span className="flow-check"><Check size={17}/></span></div>;
}

function RecoveryVisual() {
  return <div className="recovery-visual"><div className="recovery-orbit orbit-a"/><div className="recovery-orbit orbit-b"/><div className="recovery-person"><Users size={55}/><span>Revenue<br/>team</span></div><div className="recovery-board"><div className="board-top"><i/><i/><i/><b>CLAIM REVIEW</b></div><div className="board-row"><span/><b>Eligibility review</b><CheckCircle2/></div><div className="board-row"><span/><b>Denial follow-up</b><CheckCircle2/></div><div className="board-row"><span/><b>Payment posting</b><CheckCircle2/></div></div></div>;
}

export default function Home() {
  return <>
    {/* Reference-inspired hero: copy on the left, independent media/illustration on the right. */}
    <section className="oa-hero">
      <div className="oa-hero-grid container">
        <Reveal><div className="oa-hero-copy">
          <span className="eyebrow">MEDICAL BILLING · CODING · REVENUE CYCLE MANAGEMENT</span>
          <h1>Medical billing solutions for <span>healthier revenue</span> cycles.</h1>
          <p>MBH Medical Billing Hands helps healthcare providers bring clarity to billing, coding and revenue cycle workflows—so your team can spend more time focused on patient care.</p>
          <div className="hero-actions"><Button href="/contact">Get a free consultation <ArrowRight size={16}/></Button><Button href="/services" variant="outline">Explore solutions</Button></div>
          <div className="oa-hero-points"><span><CheckCircle2/> Practice-focused support</span><span><CheckCircle2/> Clear billing workflows</span></div>
        </div></Reveal>
        <Reveal delay={0.12}><div className="oa-hero-media">
          <video autoPlay muted loop playsInline poster={siteConfig.media.heroPoster} aria-label="Healthcare revenue cycle workflow video"><source src={siteConfig.media.heroVideo} type="video/mp4"/></video>
          <NetworkVisual/>
          <div className="media-caption"><span className="live-dot"/> A clearer path from claim to payment</div>
        </div></Reveal>
      </div>
      <div className="container"><div className="oa-blue-banner"><div className="banner-rating"><strong>MBH</strong><span>Your billing partner</span></div><div className="banner-copy"><strong>A more confident approach to your revenue cycle.</strong><span>From eligibility verification and claim submission to payment posting and follow-up.</span></div><Button href="/contact" variant="light">Get started <ArrowRight size={15}/></Button></div></div>
    </section>

    <section className="mbh-benefit-strip" aria-label="MBH service principles"><div className="container mbh-benefit-grid"><div><ShieldCheck/><span><b>Careful claim workflows</b><small>Detail-oriented billing support</small></span></div><div><HeartHandshake/><span><b>Responsive partnership</b><small>Communication that keeps you informed</small></span></div><div><ChartNoAxesCombined/><span><b>Revenue cycle visibility</b><small>Useful follow-up and reporting</small></span></div><div><Stethoscope/><span><b>Healthcare focused</b><small>Support shaped around your practice</small></span></div></div></section>

    <section className="about-story-wrap home-about-story"><div className="container"><SectionHeading eyebrow="ABOUT MBH" title="A partner in every step of your revenue cycle." description="Scroll through our approach. The story and visual update together, then the rest of the homepage continues naturally." center/></div><StoryScroll/></section>

    <section className="oa-service-stories section">
      <div className="container oa-story-row">
        <Reveal><ClearinghouseVisual/></Reveal>
        <Reveal><div className="oa-story-copy"><span className="eyebrow">SIMPLIFY CLAIMS REIMBURSEMENT</span><h2>Make every claim move through a clearer process.</h2><a className="oa-inline-link" href="/services">Explore medical billing services <ArrowRight size={16}/></a><ul className="oa-checks"><li><Check/> Verify insurance eligibility before services</li><li><Check/> Review claims for missing or inconsistent details</li><li><Check/> Submit claims and monitor their progress</li><li><Check/> Follow up on unpaid and outstanding claims</li></ul></div></Reveal>
      </div>
      <div className="container oa-story-row oa-story-reverse">
        <Reveal><RecoveryVisual/></Reveal>
        <Reveal><div className="oa-story-copy"><span className="eyebrow">SUPPORT PAYER–PROVIDER RELATIONSHIPS</span><h2>Bring structure to the work behind every reimbursement.</h2><a className="oa-inline-link" href="/services/denial-management">Explore denial management <ArrowRight size={16}/></a><ul className="oa-checks"><li><Check/> Identify claim issues and denial patterns</li><li><Check/> Coordinate corrections and appropriate resubmissions</li><li><Check/> Support payer follow-up and appeals workflows</li><li><Check/> Keep teams informed with meaningful reporting</li></ul></div></Reveal>
      </div>
      <div className="container oa-story-row">
        <Reveal><div className="insight-visual"><div className="insight-window"><div className="insight-window-head"><span>REVENUE CYCLE OVERVIEW</span><i>•••</i></div><div className="insight-big">Performance <b>insights</b></div><div className="insight-bars"><i/><i/><i/><i/><i/><i/><i/></div><div className="insight-legend"><span><i/> Claims activity</span><span><i/> Follow-up</span></div></div><div className="insight-float"><ChartNoAxesCombined/><span><b>Actionable reporting</b><small>See patterns. Plan next steps.</small></span></div></div></Reveal>
        <Reveal><div className="oa-story-copy"><span className="eyebrow">BOOST REVENUE CYCLE VISIBILITY</span><h2>Turn billing activity into useful operational insight.</h2><a className="oa-inline-link" href="/services/accounts-receivable">Explore accounts receivable <ArrowRight size={16}/></a><ul className="oa-checks"><li><Check/> Review aging and outstanding receivables</li><li><Check/> Prioritize follow-up based on claim status</li><li><Check/> Understand recurring workflow bottlenecks</li><li><Check/> Use reporting to guide ongoing improvements</li></ul></div></Reveal>
      </div>
    </section>

    <section className="oa-products section section-soft"><div className="container"><SectionHeading eyebrow="OUR SOLUTIONS" title="Revenue cycle services built around your organization" description="Explore the capabilities that help support accurate billing, organized follow-up and a more informed revenue cycle." center/><div className="oa-product-grid">{services.slice(0,5).map((s,i)=>{const Icon=serviceIcons[i%serviceIcons.length];return <Reveal key={s.slug} delay={i*.05}><a className="oa-product-card" href={`/services/${s.slug}`}><span className="oa-product-icon"><Icon/></span><h3>{s.title}</h3><small>Medical billing & revenue cycle services</small><p>{s.short}</p><b>More details <ArrowRight size={15}/></b></a></Reveal>})}<a className="oa-product-more" href="/services"><strong>Explore all services</strong><ArrowRight size={27}/></a></div></div></section>

    <section className="oa-resources section"><div className="container"><SectionHeading eyebrow="KNOWLEDGE & SUPPORT" title="Resources for a more informed practice" description="Explore practical information about billing operations, claim workflows and revenue cycle management."/><div className="oa-resource-grid"><a href="/blog"><BookOpen/><strong>Billing insights</strong><span>Read articles and practical guidance</span><ArrowUpRight/></a><a href="/specialties"><Stethoscope/><strong>Specialty support</strong><span>Explore specialty-focused services</span><ArrowUpRight/></a><a href="/contact"><FileText/><strong>Talk with our team</strong><span>Discuss your billing requirements</span><ArrowUpRight/></a></div></div></section>

    <section className="section home-blog-section">
      <div className="container">
        <div className="home-blog-heading">
          <div><span className="eyebrow">THE MBH BLOG</span><h2>Practical insights for a healthier revenue cycle.</h2><p>Explore clear, useful guidance on medical billing, coding and the day-to-day work behind practice revenue.</p></div>
          <Button href="/blog" variant="outline">View all articles <ArrowRight size={15}/></Button>
        </div>
        <div className="blog-grid home-blog-grid">{blogPosts.slice(0,3).map(post=><BlogCard post={post} key={post.slug}/>)}</div>
      </div>
    </section>

    <section className="oa-trust section"><div className="container"><div className="oa-trust-head"><div><span className="eyebrow">A PARTNER YOU CAN WORK WITH</span><h2>Solutions built on clarity, communication and care.</h2></div><p>We believe strong billing operations depend on consistent processes, transparent communication and attention to the details that matter to your organization.</p></div><div className="oa-trust-grid"><div><BadgeCheck/><strong>Process-minded</strong><span>Structured workflows and attention to detail.</span></div><div><ShieldCheck/><strong>Security-conscious</strong><span>Respect for sensitive healthcare information.</span></div><div><HeartHandshake/><strong>People-focused</strong><span>Responsive communication and collaboration.</span></div><div><ChartNoAxesCombined/><strong>Insight-driven</strong><span>Reporting that helps teams plan next steps.</span></div></div></div></section>

    <section className="section oa-specialties"><div className="container"><SectionHeading eyebrow="WHO WE SUPPORT" title="Specialty-aware support for different care settings" description="Every specialty has its own operational details. Explore the practice areas we can support and discuss the requirements that matter to your organization." center/><div className="specialty-grid">{specialties.slice(0,12).map(s=><a className="specialty-chip" href={`/specialties/${s.slug}`} key={s.slug}><Stethoscope size={16}/>{s.name}</a>)}</div><div className="oa-centered-cta"><Button href="/specialties" variant="outline">View all specialties <ArrowRight size={15}/></Button></div></div></section>

    <section className="section partnership-principles"><div className="container"><div className="testimonial-heading"><div><span className="eyebrow">THE MBH APPROACH</span><h2>What a thoughtful billing partnership should deliver.</h2><p>Clear expectations and accountable workflows matter more than unsupported promises.</p></div><div className="testimonial-heading-mark"><span>MBH</span><small>MEDICAL BILLING HANDS</small></div></div><div className="partnership-principle-grid"><article><span>01</span><ShieldCheck/><h3>Clear responsibilities</h3><p>Agree on who owns each task, handoff, escalation and approval before work begins.</p></article><article><span>02</span><HeartHandshake/><h3>Responsive communication</h3><p>Set practical communication channels and review cadence that fit the practice's needs.</p></article><article><span>03</span><ChartNoAxesCombined/><h3>Useful operational insight</h3><p>Use agreed definitions and reporting to understand activity, exceptions and next steps.</p></article></div><p className="partnership-principle-note">Verified client testimonials and case studies can be added when MBH has approved quotes, names, roles and permission to publish them.</p></div></section>
    <HomeGrowthSections/>
    <CTA/>
  </>;
}
