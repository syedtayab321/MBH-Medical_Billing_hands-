import Link from "next/link";
import {siteConfig} from "@/config/site";
import {mainNavigation} from "@/config/navigation";
import {Mail,Phone,MapPin,ArrowUpRight,ShieldCheck,Globe2,Facebook,Linkedin,Instagram,Youtube} from "lucide-react";
export function Footer(){
 const social=[{label:"Facebook",href:siteConfig.social.facebook,icon:Facebook},{label:"LinkedIn",href:siteConfig.social.linkedin,icon:Linkedin},{label:"Instagram",href:siteConfig.social.instagram,icon:Instagram},{label:"YouTube",href:siteConfig.social.youtube,icon:Youtube}].filter(item=>item.href);
 const services=[["Medical Billing","/services/medical-billing"],["Medical Coding","/services/medical-coding"],["Revenue Cycle Management","/services/revenue-cycle-management"],["Denial Management","/services/denial-management"],["Accounts Receivable","/services/accounts-receivable"],["Medical Billing Consulting","/services/medical-billing-consulting"]];
 return <footer className="footer">
  <div className="container footer-grid">
   <div className="footer-brand"><Link href="/" className="brand brand-light footer-logo-badge"><img src={siteConfig.logo} alt={`${siteConfig.name} ${siteConfig.fullName}`}/></Link><p>{siteConfig.description}</p><p className="footer-note">Helping healthcare teams bring clarity to billing operations.</p>{social.length>0&&<div className="footer-social-links" aria-label="Social media">{social.map(({label,href,icon:Icon})=><a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={16}/></a>)}</div>}<div className="footer-privacy-note"><ShieldCheck size={16}/> Please do not send patient or protected health information through website forms.</div></div>
   <div><h4>Explore</h4>{mainNavigation.filter(n=>["Home","About Us","Services","Specialties","Who We Serve","Locations","Contact"].includes(n.label)).map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}<Link href="/search">Search the website</Link></div>
   <div><h4>Our Services</h4>{services.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}<Link href="/services">View all services <ArrowUpRight size={13}/></Link></div>
   <div className="footer-contact"><h4>Get in touch</h4><a href={`mailto:${siteConfig.contact.email}`}><Mail size={15}/>{siteConfig.contact.email}</a><a href={`tel:${siteConfig.contact.phoneHref}`}><Phone size={15}/>{siteConfig.contact.phone}</a><span><MapPin size={15}/>{siteConfig.contact.address}</span><Link href="/locations"><Globe2 size={15}/>United States location directory</Link><Link href="/contact" className="footer-link-cta">Request a consultation <ArrowUpRight size={15}/></Link></div>
  </div>
  <div className="container footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span><div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms of Use</Link><Link href="/sitemap.xml">XML Sitemap</Link><Link href="/sitemap">HTML Sitemap</Link></div></div>
 </footer>;
}
