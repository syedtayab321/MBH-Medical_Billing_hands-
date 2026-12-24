"use client";
import {useState} from "react";
import {CheckCircle2,Send,AlertCircle} from "lucide-react";

export function LeadForm({compact=false}:{compact?:boolean}){
  const [sent,setSent]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();setBusy(true);setError("");
    const form=e.currentTarget;
    const data=Object.fromEntries(new FormData(form).entries());
    try{
      const response=await fetch("/api/leads",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||"Your request could not be sent.");
      setSent(true);form.reset();
    }catch(err){setError(err instanceof Error?err.message:"Your request could not be sent. Please try again.");}
    finally{setBusy(false);}
  }
  if(sent)return <div className="form-success"><CheckCircle2 size={34}/><h3>Thank you for reaching out.</h3><p>Your consultation request has been sent. Our team can follow up using the contact details you provided.</p><button className="text-button" onClick={()=>setSent(false)}>Send another request</button></div>;
  return <form className={`lead-form ${compact?"lead-form-compact":""}`} onSubmit={submit}>
    <div className="form-row"><label>First name<input name="firstName" placeholder="First name" required autoComplete="given-name" maxLength={80}/></label><label>Last name<input name="lastName" placeholder="Last name" required autoComplete="family-name" maxLength={80}/></label></div>
    <label>Work email<input type="email" name="email" placeholder="you@practice.com" required autoComplete="email" maxLength={160}/></label>
    <label>Phone number<input type="tel" name="phone" placeholder="(555) 000-0000" required autoComplete="tel" maxLength={60}/></label>
    <label>Practice / organization<input name="organization" placeholder="Your practice name" maxLength={160}/></label>
    <label>How can we help?<select name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Medical Billing</option><option>Medical Billing Consulting</option><option>Medical Coding</option><option>Revenue Cycle Management</option><option>Denial Management</option><option>Accounts Receivable</option><option>Provider Credentialing</option><option>Practice Billing Audit</option><option>Reporting and Analytics</option><option>Patient Appointment Scheduling</option><option>Eligibility and Benefits Verification</option><option>Authorization Verification</option><option>Other</option></select></label>
    <label>Message (optional)<textarea name="message" placeholder="Briefly describe your organization and what you would like to discuss." rows={3} maxLength={1500}/></label>
    <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    {error&&<p className="form-error" role="alert"><AlertCircle size={16}/>{error}</p>}
    <button className="button button-primary form-submit" disabled={busy}>{busy?"Sending…":<>Request a Consultation <Send size={16}/></>}</button>
    <p className="form-privacy">By submitting, you agree to be contacted about your inquiry. Do not include patient names, dates of birth, insurance identifiers, medical records or other protected health information.</p>
  </form>;
}
