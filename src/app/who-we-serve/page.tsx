import {CTA} from "@/components/sections/CTA";
import {SectionHeading} from "@/components/sections/SectionHeading";
import {Building2,Stethoscope,HeartPulse,Hospital,Users,HeartHandshake,FileText,ClipboardCheck} from "lucide-react";
const groups=[
{slug:"physicians",title:"Physicians & provider groups",text:"Billing workflow support for independent providers and multi-provider practices.",icon:Stethoscope},
{slug:"hospitals",title:"Hospitals & health systems",text:"Operational support conversations for organizations with complex revenue cycle requirements.",icon:Hospital},
{slug:"small-practices",title:"Small & growing practices",text:"Flexible support discussions designed around smaller teams and their priorities.",icon:Building2},
{slug:"behavioral-health",title:"Behavioral health practices",text:"A workflow-aware approach to behavioral health billing and payer processes.",icon:HeartPulse},
{slug:"physician-practices",title:"Physician practices",text:"Support for independent and multi-provider practice operations.",icon:Stethoscope},
{slug:"specialty-clinics",title:"Specialty clinics",text:"Billing conversations shaped around specialty-specific services and documentation.",icon:FileText},
{slug:"medical-billing-companies",title:"Medical billing companies",text:"Explore operational support, overflow capacity and defined service responsibilities.",icon:Users},
{slug:"dental-practices",title:"Dental practices",text:"Discuss dental billing workflows, payer requirements and practice-management needs.",icon:Building2},
{slug:"outsource-medical-billing",title:"Organizations outsourcing billing",text:"Understand potential scope, handoffs, communication and reporting before outsourcing.",icon:HeartHandshake},
{slug:"mental-health",title:"Mental health providers",text:"Discuss behavioral and mental health visit workflows, coverage and authorization checks.",icon:HeartPulse}
];
export const metadata={title:"Who We Serve",description:"Explore medical billing support information for physicians, hospitals, dental practices, medical billing companies and healthcare organizations."};
export default function Who(){return <><section className="page-hero"><div className="container"><div className="breadcrumbs"><a href="/">Home</a> / Who We Serve</div><span className="eyebrow">WHO WE SERVE</span><h1>Support for the people and teams delivering care.</h1><p>Different care settings have different billing workflows. Explore the organizations we aim to support and discuss the requirements that matter to your team.</p></div></section><section className="section section-soft"><div className="container"><SectionHeading eyebrow="ORGANIZATIONS & PRACTICES" title="A place to start for every kind of care team." description="Select an audience to learn about common workflow considerations and the services that may be relevant." center/><div className="service-grid">{groups.map(g=>{const I=g.icon;return <a className="service-card audience-card" href={`/who-we-serve/${g.slug}`} key={g.slug}><div className="service-icon"><I/></div><h3>{g.title}</h3><p>{g.text}</p><span className="read-link">Explore support <span>↗</span></span></a>})}</div></div></section><CTA/></>}
