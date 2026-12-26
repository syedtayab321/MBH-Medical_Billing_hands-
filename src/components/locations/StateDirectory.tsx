"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { stateLocations, stateRegions } from "@/content/locations";

function StateFlag({ abbr, name, compact = false }: { abbr: string; name: string; compact?: boolean }) {
  return <span className={`state-flag-frame ${compact ? "state-flag-compact" : ""}`}>
    <img
      src={`https://flagcdn.com/us-${abbr.toLowerCase()}.svg`}
      alt={`${name} state flag`}
      loading="lazy"
      decoding="async"
      onError={(event) => {
        const image = event.currentTarget;
        image.onerror = null;
        image.src = "/images/united-states-flag.svg";
        image.alt = `${name} state flag unavailable; United States flag shown`;
        image.classList.add("state-flag-fallback");
      }}
    />
  </span>;
}

export function StateDirectory() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All regions");
  const filtered = useMemo(() => stateLocations.filter(state =>
    (region === "All regions" || state.region === region) &&
    `${state.name} ${state.abbr}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [query, region]);

  return <div className="state-directory-app">
    <div className="state-directory-controls">
      <label className="state-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a state or abbreviation" aria-label="Search states"/></label>
      <label className="state-region-filter"><SlidersHorizontal size={16}/><select value={region} onChange={e=>setRegion(e.target.value)} aria-label="Filter by region"><option>All regions</option>{stateRegions.map(item=><option key={item}>{item}</option>)}</select></label>
      <span className="state-result-count">{filtered.length} of 50 states</span>
    </div>
    <div className="state-directory-layout">
      <div className="state-tile-map" aria-label="Schematic United States state tile map. Select a state tile to open its guide.">
        <div className="state-tile-map-head"><span>USA</span><small>STATE DIRECTORY MAP · SCHEMATIC</small></div>
        <div className="state-tile-grid">{stateLocations.map(state=><Link key={state.slug} href={`/locations/${state.slug}`} title={`${state.name} location guide`} aria-label={`${state.name} state flag and location guide`} className={`state-tile ${region!=="All regions"&&region!==state.region?"state-tile-muted":""} ${query&&!(state.name+" "+state.abbr).toLowerCase().includes(query.trim().toLowerCase())?"state-tile-muted":""}`} style={{gridColumnStart:state.col,gridRowStart:state.row}}>
          <StateFlag abbr={state.abbr} name={state.name} compact/>
          <span>{state.abbr}</span>
        </Link>)}</div>
        <div className="state-tile-map-foot"><span><i/> Select a state to open its guide</span><span>50 state guides</span></div>
      </div>
      <div className="state-directory-results">
        {stateRegions.map(item=>{
          const regionStates=filtered.filter(s=>s.region===item);
          if(!regionStates.length)return null;
          const image=regionStates[0].image;
          return <section className="state-region-panel" key={item}>
            <div className="state-region-image"><img src={image} alt={`${item} United States region illustration`} loading="lazy"/><div><small>UNITED STATES · REGION</small><h3>{item}</h3><span>{regionStates.length} matching states</span></div></div>
            <div className="state-region-cards">{regionStates.map(state=><Link className="state-location-card" href={`/locations/${state.slug}`} key={state.slug}>
              <StateFlag abbr={state.abbr} name={state.name}/>
              <span><b>{state.name}</b><small>{state.abbr} · View location guide</small></span><ArrowUpRight size={16}/>
            </Link>)}</div>
          </section>;
        })}
        {!filtered.length&&<div className="state-empty"><MapPin/><b>No matching states found</b><p>Try another state name or select a different region.</p></div>}
      </div>
    </div>
  </div>;
}
