"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X, Stethoscope } from "lucide-react";

type Specialty = { slug: string; name: string; description: string; focus: string[] };
type Category = "All specialties" | "Primary & family care" | "Surgical & procedural" | "Diagnostics & imaging" | "Behavioral & neurological" | "Medical specialties" | "Other care";
const categories: Category[] = ["All specialties", "Primary & family care", "Surgical & procedural", "Diagnostics & imaging", "Behavioral & neurological", "Medical specialties", "Other care"];

function categoryFor(name: string): Category {
  const n = name.toLowerCase();
  if (/family|internal medicine|pediatrics|geriatrics|urgent care|emergency medicine|neonatology|telehealth/.test(n)) return "Primary & family care";
  if (/surgery|anesthesia|crna|orthopedics|plastic|colorectal|vascular|ob-gyn|obstetrics|gynecology/.test(n)) return "Surgical & procedural";
  if (/laboratory|radiology|pathology|audiology|ophthalmology|dental/.test(n)) return "Diagnostics & imaging";
  if (/psychiatry|psychology|neurology|sleep medicine/.test(n)) return "Behavioral & neurological";
  if (/cardiology|dermatology|gastroenterology|nephrology|endocrinology|rheumatology|pulmonology|oncology|urology|allergy|immunology|pain management/.test(n)) return "Medical specialties";
  return "Other care";
}
function artworkFor(name: string) {
  const n = name.toLowerCase();
  if (/cardio|vascular|heart/.test(n)) return "specialty-cardiology.svg";
  if (/dermat|plastic|wound/.test(n)) return "specialty-dermatology.svg";
  if (/dental|oral|audiology|ophthalmology|ent/.test(n)) return "specialty-diagnostics.svg";
  if (/radiology|imaging|pathology|laboratory/.test(n)) return "specialty-imaging.svg";
  if (/mental|psych|psychiatry|neurology|sleep/.test(n)) return "specialty-neuro.svg";
  if (/orth|surgery|anesthesia|crna|pain|obstetric|gynecology/.test(n)) return "specialty-surgery.svg";
  if (/pedi|neonat|family|geri|internal|urgent|emergency|telehealth/.test(n)) return "specialty-primary-care.svg";
  return "specialty-medical.svg";
}

export function SpecialtyExplorer({ specialties }: { specialties: Specialty[] }) {
  const [active, setActive] = useState<Category>("All specialties");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => specialties.filter((item) => {
    const matchesCategory = active === "All specialties" || categoryFor(item.name) === active;
    const term = query.trim().toLowerCase();
    return matchesCategory && (!term || item.name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term));
  }), [active, query, specialties]);

  return <div className="specialty-explorer">
    <div className="specialty-explorer-controls">
      <div className="specialty-filter-list" role="group" aria-label="Filter specialties">
        {categories.map((category) => <button key={category} type="button" className={active === category ? "is-active" : ""} onClick={() => setActive(category)}>{category}</button>)}
      </div>
      <label className="specialty-search"><Search size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a specialty..." aria-label="Search specialties"/>{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={15}/></button>}</label>
    </div>
    <div className="specialty-results-line"><span>Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "specialty" : "specialties"}</span><span>Explore practice areas <ArrowUpRight size={14}/></span></div>
    <motion.div layout className="specialty-visual-grid">
      <AnimatePresence mode="popLayout">
        {filtered.map((item, index) => <motion.a layout key={item.slug} href={`/specialties/${item.slug}`} className="specialty-visual-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .32, delay: Math.min(index % 8, 7) * .035 }}>
          <div className="specialty-visual-image"><img src={`/images/${artworkFor(item.name)}`} alt="" loading={index < 8 ? "eager" : "lazy"}/><span className="specialty-card-index">{String(index + 1).padStart(2, "0")}</span><span className="specialty-card-symbol"><Stethoscope size={17}/></span></div>
          <div className="specialty-visual-card-copy"><span className="specialty-category-label">{categoryFor(item.name)}</span><h3>{item.name}</h3><p>{item.focus[0]}</p><span className="specialty-card-link">Explore specialty <ArrowUpRight size={16}/></span></div>
        </motion.a>)}
      </AnimatePresence>
    </motion.div>
    {filtered.length === 0 && <div className="specialty-empty"><Stethoscope size={25}/><strong>No matching specialties</strong><span>Try another search or choose a different category.</span><button type="button" onClick={() => { setActive("All specialties"); setQuery(""); }}>Show all specialties</button></div>}
  </div>;
}
