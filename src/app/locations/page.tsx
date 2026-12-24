import { CTA } from "@/components/sections/CTA";
import { StateDirectory } from "@/components/locations/StateDirectory";
import { Globe, MapPin, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Medical Billing Locations Across the United States",
  description: "Explore MBH's state-by-state medical billing and revenue cycle information for healthcare practices across the United States.",
};

export default function Locations() {
  return <>
    <section className="locations-hero">
      <div className="container locations-hero-inner">
        <div className="locations-hero-copy">
          <span className="eyebrow">UNITED STATES · LOCATION DIRECTORY</span>
          <h1>Medical billing conversations, wherever your practice is located.</h1>
          <p>Explore all 50 US state guides, review common payer and practice workflow considerations, and contact MBH to confirm whether the service scope you need is available for your organization.</p>
          <div className="locations-hero-actions"><a className="button button-primary" href="/contact">Discuss your location <MapPin size={16}/></a><a className="locations-text-link" href="#state-directory">Find your state <Globe size={15}/></a></div>
          <div className="locations-hero-assurance"><ShieldCheck size={16}/> Location-specific requirements are confirmed during consultation.</div>
        </div>
        <div className="locations-country-visual">
          <div className="country-flag-frame"><img src="/images/united-states-flag.svg" alt="United States flag" width="900" height="520"/></div>
          <div className="country-visual-caption"><span className="country-pin"><MapPin/></span><span><b>United States of America</b><small>50 state information guides</small></span><strong>USA</strong></div>
          <div className="country-orbit country-orbit-one"/><div className="country-orbit country-orbit-two"/>
        </div>
      </div>
    </section>
    <section className="section locations-directory" id="state-directory">
      <div className="container">
        <div className="locations-section-heading"><div><span className="eyebrow">STATE-BY-STATE DIRECTORY</span><h2>Find your state and explore its guide.</h2><p>Use the schematic tile map, search by state name or abbreviation, or browse the regional image cards.</p></div><div className="locations-count"><strong>50</strong><span>state guides</span></div></div>
        <StateDirectory/>
        <div className="locations-support-note"><ShieldCheck/><div><b>Service availability and payer requirements are not assumed.</b><p>Coverage, participation, Medicaid arrangements, commercial payer policies, authorization rules and filing limits can change. Confirm current requirements with the relevant payer and discuss your specific needs with MBH.</p></div><a href="/contact">Contact MBH <MapPin size={15}/></a></div>
      </div>
    </section>
    <CTA/>
  </>;
}
