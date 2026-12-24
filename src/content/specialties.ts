const names = [
 "Geriatrics","Gynecology","Allergy and Immunology","Telehealth","Laboratory","Neonatology","Family Medicine","ENT (Otolaryngology)","Endocrinology","Emergency Medicine","Durable Medical Equipment (DME)","Neurology","Anesthesia","Rheumatology","Audiology","Cardiology","Colorectal Surgery","CRNA","Dental","Dermatology","Internal Medicine","Gastroenterology","General Surgery","Nephrology","OB-GYN","Obstetrics","Oncology","Ophthalmology","Orthopedics","Pathology","Pediatrics","Physical Therapy","Psychiatry","Psychology","Pulmonology","Radiology","Urology","Wound Care","Pain Management","Chiropractic","Vascular Surgery","Urgent Care","Plastic Surgery","Home Health","Sleep Medicine","Podiatry"
];
const specialtyFocus: Record<string, string[]> = {
  "Cardiology": ["Procedure and diagnostic service documentation review","Charge capture and coding workflow coordination","Payer edits, claim status and denial follow-up","A/R visibility across service types"],
  "Orthopedics": ["Procedure, visit and treatment documentation workflows","Coding and modifier review coordination where applicable","Authorization and eligibility workflow visibility","Claim follow-up and denial trend review"],
  "Dermatology": ["Office visit and procedure charge capture workflows","Documentation and coding consistency review","Payer-specific claim edits and follow-up","Denial and A/R reporting"],
  "Gastroenterology": ["Visit and procedure billing workflow coordination","Documentation and coding review","Authorization and payer follow-up workflows","A/R and denial trend visibility"],
  "Mental Health": ["Visit and session documentation workflows","Coverage, benefits and authorization checks","Claim submission and payer follow-up","Denial and account status reporting"],
  "Telehealth": ["Telehealth visit and coverage workflow checks","Documentation and coding coordination","Payer requirements and claim edits","Claim status and reimbursement follow-up"]
};
export const specialties = names.map((name)=>({
  slug:name.toLowerCase().replaceAll(" ","-").replaceAll("(","").replaceAll(")","").replaceAll("&","and").replaceAll("--","-"),
  name,
  description:`Medical billing and revenue cycle workflows shaped around the documentation, coding considerations, payer requirements and operational needs commonly associated with ${name.toLowerCase()} practices.`,
  focus:specialtyFocus[name] || [
    `Documentation and charge capture workflows for ${name.toLowerCase()} services`,
    "Specialty-related coding and claim review coordination",
    "Eligibility, authorization and payer requirement workflows where applicable",
    "Claim submission, denial follow-up and account resolution",
    "A/R visibility and operational reporting"
  ],
  workflow:[
    {title:"Understand the practice",text:`Review the services, documentation patterns, systems and payer mix relevant to the ${name.toLowerCase()} practice.`},
    {title:"Coordinate billing activity",text:"Organize charge capture, coding coordination, claim preparation and payer follow-up around agreed responsibilities."},
    {title:"Review performance",text:"Use claim status, denial patterns and A/R information to identify questions and practical workflow improvements."}
  ]
}));
