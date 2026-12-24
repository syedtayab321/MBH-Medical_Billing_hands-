"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowLeft, ArrowRight, SlidersHorizontal } from "lucide-react";
import type { BlogPost } from "@/content/blog";
import { BlogCard } from "@/components/blog/BlogCard";

export function BlogExplorer({posts}:{posts:BlogPost[]}) {
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState("All topics");
  const categories=["All topics",...Array.from(new Set(posts.map(post=>post.category)))];
  const filtered=useMemo(()=>posts.filter(post=>
    (category==="All topics"||post.category===category) &&
    `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query.trim().toLowerCase())
  ),[posts,category,query]);
  const [page,setPage]=useState(1);
  const perPage=12;
  const pages=Math.max(1,Math.ceil(filtered.length/perPage));
  const current=Math.min(page,pages);
  const visible=filtered.slice((current-1)*perPage,current*perPage);
  function changeQuery(value:string){setQuery(value);setPage(1)}
  function changeCategory(value:string){setCategory(value);setPage(1)}
  return <div className="blog-explorer">
    <div className="blog-explorer-toolbar">
      <label className="blog-search"><Search size={18}/><input value={query} onChange={e=>changeQuery(e.target.value)} placeholder="Search billing articles..." aria-label="Search blog articles"/></label>
      <label className="blog-category-filter"><SlidersHorizontal size={16}/><select value={category} onChange={e=>changeCategory(e.target.value)} aria-label="Filter blog by topic">{categories.map(c=><option key={c}>{c}</option>)}</select></label>
      <span className="blog-result-count">{filtered.length} articles</span>
    </div>
    {visible.length?<div className="blog-grid">{visible.map(post=><BlogCard post={post} key={post.slug}/>)}</div>:<div className="blog-empty"><Search/><h3>No articles found</h3><p>Try a different keyword or choose another topic.</p><button onClick={()=>{setQuery("");setCategory("All topics")}}>Clear filters</button></div>}
    {pages>1&&<nav className="pagination" aria-label="Blog pagination">{current>1&&<button onClick={()=>setPage(current-1)}><ArrowLeft size={14}/> Previous</button>}{Array.from({length:pages},(_,i)=>i+1).map(n=><button className={n===current?"current":""} onClick={()=>setPage(n)} key={n}>{n}</button>)}{current<pages&&<button onClick={()=>setPage(current+1)}>Next <ArrowRight size={14}/></button>}</nav>}
    <div className="blog-topic-links"><div><b>Explore services</b><Link href="/services">Medical billing services</Link><Link href="/services/denial-management">Denial management</Link><Link href="/services/medical-coding">Medical coding</Link><Link href="/services/revenue-cycle-management">Revenue cycle management</Link></div><div><b>Explore specialties</b><Link href="/specialties">All specialties</Link><Link href="/specialties/cardiology">Cardiology</Link><Link href="/specialties/psychiatry">Behavioral health</Link><Link href="/specialties/orthopedics">Orthopedics</Link></div><div><b>Explore locations</b><Link href="/locations">United States state directory</Link><Link href="/locations/florida">Florida</Link><Link href="/locations/texas">Texas</Link><Link href="/locations/california">California</Link></div></div>
  </div>;
}
