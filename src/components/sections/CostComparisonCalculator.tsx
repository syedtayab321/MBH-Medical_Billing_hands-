"use client";

import { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

export function CostComparisonCalculator() {
  const [staff, setStaff] = useState("");
  const [benefits, setBenefits] = useState("");
  const [software, setSoftware] = useState("");
  const [other, setOther] = useState("");
  const [outsourced, setOutsourced] = useState("");
  const annualInHouse = useMemo(() => [staff, benefits, software, other].reduce((sum, value) => sum + Math.max(0, Number(value) || 0), 0), [staff, benefits, software, other]);
  const annualOutsourced = Math.max(0, Number(outsourced) || 0);
  const difference = annualInHouse - annualOutsourced;
  const hasInHouseValues = [staff, benefits, software, other].some(value => value.trim() !== "");
  const hasOutsourcedValue = outsourced.trim() !== "";
  const hasValues = hasInHouseValues && hasOutsourcedValue;
  const fields = [
    { label: "Annual staff cost", value: staff, set: setStaff },
    { label: "Benefits, payroll taxes & training", value: benefits, set: setBenefits },
    { label: "Billing software and tools", value: software, set: setSoftware },
    { label: "Other operating costs", value: other, set: setOther },
  ];
  return <div className="cost-calculator">
    <div className="cost-calculator-intro"><span className="cost-calculator-icon"><Calculator/></span><div><b>Estimate your current billing cost</b><p>Enter your own annual figures to compare an in-house estimate with an outsourced budget you provide.</p></div></div>
    <div className="cost-calculator-fields">
      {fields.map(field=><label key={field.label}>{field.label}<span><b>$</b><input inputMode="decimal" type="number" min="0" value={field.value} onChange={event=>field.set(event.target.value)}/></span></label>)}
      <label>Estimated annual outsourced fee<span><b>$</b><input inputMode="decimal" type="number" min="0" value={outsourced} onChange={event=>setOutsourced(event.target.value)}/></span></label>
    </div>
    <div className="cost-calculator-results"><div><small>Estimated in-house annual cost</small><strong>{hasInHouseValues ? money(annualInHouse) : "—"}</strong></div><div><small>Outsourced budget entered</small><strong>{hasOutsourcedValue ? money(annualOutsourced) : "—"}</strong></div><div className={difference >= 0 ? "cost-result-positive" : "cost-result-negative"}><small>{difference >= 0 ? "Potential difference" : "Additional outsourced cost"}</small><strong>{hasValues ? money(Math.abs(difference)) : "—"}</strong></div></div>
    <p className="cost-calculator-disclaimer"><Info size={14}/> Illustrative calculator only. Results depend entirely on the figures you enter and do not represent a quote, guaranteed savings or a prediction of MBH pricing. Include transition, oversight, scope and contract costs in a full comparison.</p>
  </div>;
}
