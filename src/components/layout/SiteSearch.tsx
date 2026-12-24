"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {Search,ArrowUpRight} from "lucide-react";
import {services} from "@/content/services";
import {specialties} from "@/content/specialties";
import {blogPosts} from "@/content/blog";
import {stateLocations} from "@/content/locations";
const audiences=[{title:"Physicians & provider groups",href:"/who-we-serve/physicians"},{title:"Hospitals & health systems",href:"/who-we-serve/hospitals"},{title:"Small & growing practices",href:"/who-we-serve/small-practices"},{title:"Dental practices",href:"/who-we-serve/dental-practices"},{title:"Medical billing companies",href:"/who-we-serve/medical-billing-companies"},{title:"Organizations outsourcing medical billing",href:"/who-we-serve/outsource-medical-billing"}];
const entries=[
 ...services.map(x=>({title:x.title,description:x.short,href:`/services/${x.slug}`,type:"Service"})),
 ...specialties.map(x=>({title:x.name,description:x.description,href:`/specialties/${x.slug}`,type:"Specialty"})),
 ...blogPosts.map(x=>({title:x.title,description:x.excerpt,href:`/blog/${x.slug}`,type:"Article"})),
 ...stateLocations.map(x=>({title:x.name,description:`${x.region} region · United States location guide`,href:`/locations/${x.slug}`,type:"Location"})),
 ...audiences.map(x=>({...x,description:"Explore organization-specific billing workflow information.",type:"Who we serve"}))
];
export function SiteSearch(){const [query,setQuery]=useState("");const results=useMemo(()=>query.trim().length<2?[]:entries.filter(x=>`${x.title} ${x.description} ${x.type}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0,40),[query]);return <div className="site-search-page"><label className="site-search-input"><Search/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search services, specialties, articles or states..." aria-label="Search website"/></label><p className="site-search-hint">Enter at least two characters. Results include service pages, specialty guides, articles, audiences and US state guides.</p>{query.trim().length>=2&&<div className="site-search-results">{results.map((r,i)=><Link href={r.href} key={`${r.type}-${r.href}`}><span><small>{r.type}</small><b>{r.title}</b><p>{r.description}</p></span><ArrowUpRight/></Link>)}{!results.length&&<div className="blog-empty"><Search/><h3>No matching pages</h3><p>Try a broader keyword or browse the main navigation.</p></div>}</div>}</div>}
