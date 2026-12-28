"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, Phone, ArrowUpRight, ShieldCheck, ArrowRight, Search } from "lucide-react";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

type MegaItem = { label: string; href: string; description?: string };
type MegaColumn = { title: string; items: readonly MegaItem[] };
type NavItem = { label: string; href: string; mega?: boolean; intro?: string; columns?: readonly MegaColumn[] };

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const navItems = mainNavigation as readonly NavItem[];

  const toggleMobileNavigation = () => {
    if (mobileOpen) setActiveMega(null);
    setMobileOpen(!mobileOpen);
  };

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-promise"><ShieldCheck size={14}/> A dedicated partner for your medical billing operations</span>
          <div className="topbar-contact">
            <a href={`tel:${siteConfig.contact.phoneHref}`}><Phone size={13}/> {siteConfig.contact.phone}</a>
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          </div>
        </div>
      </div>
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label={`${siteConfig.name} ${siteConfig.fullName} home`} onClick={() => setMobileOpen(false)}>
          <img src={siteConfig.logo} alt={`${siteConfig.name} ${siteConfig.fullName}`} width="190" height="62" />
        </Link>
        <button className="mobile-toggle" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={toggleMobileNavigation}>
          {mobileOpen ? <X/> : <Menu/>}
        </button>
        <nav className={`main-nav ${mobileOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <div
              className={`nav-item ${activeMega === item.label ? "nav-item-active" : ""}`}
              key={item.href}
              onMouseEnter={() => { if (item.mega && !mobileOpen) setActiveMega(item.label); }}
              onMouseLeave={() => setActiveMega(null)}
            >
              <Link href={item.href} onClick={() => { setMobileOpen(false); setActiveMega(null); }}>{item.label}</Link>
              {item.mega && item.columns && (
                <>
                  <button className="submenu-toggle" aria-label={`Toggle ${item.label} menu`} aria-expanded={activeMega === item.label} onClick={() => setActiveMega(activeMega === item.label ? null : item.label)}><ChevronDown size={14}/></button>
                  <div className={`mega-menu ${activeMega === item.label ? "mega-open" : ""}`} onMouseEnter={() => setActiveMega(item.label)}>
                    <div className="mega-intro">
                      <span className="mega-kicker">EXPLORE MBH</span>
                      <strong>{item.label === "Services" ? "Complete revenue cycle support" : item.label}</strong>
                      <p>{item.intro}</p>
                      <Link href={item.href} onClick={() => { setMobileOpen(false); setActiveMega(null); }}>Explore all <ArrowRight size={14}/></Link>
                    </div>
                    {item.columns.map((column) => (
                      <div className="mega-column" key={column.title}>
                        <h3>{column.title}</h3>
                        {column.items.map((child) => (
                          <Link className="mega-link" href={child.href} key={child.href + child.label} onClick={() => { setMobileOpen(false); setActiveMega(null); }}>
                            <span><b>{child.label}</b>{child.description && <small>{child.description}</small>}</span><ArrowUpRight size={14}/>
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </nav>
        <Link href="/search" className="header-search-link" aria-label="Search website"><Search size={19}/></Link><Button href="/contact" className="nav-cta">Free Consultation <ArrowUpRight size={15}/></Button>
      </div>
    </header>
  );
}
