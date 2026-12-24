export const mainNavigation = [
  { label: "Home", href: "/" },
  {
    label: "Services", href: "/services", mega: true,
    intro: "Complete billing and revenue cycle support, organized around your practice.",
    columns: [
      { title: "Core services", items: [
        { label: "Medical Billing Services", href: "/services/medical-billing", description: "Accurate claims and timely follow-up" },
        { label: "Medical Coding Services", href: "/services/medical-coding", description: "Documentation-led coding support" },
        { label: "Revenue Cycle Management", href: "/services/revenue-cycle-management", description: "Support across the billing lifecycle" },
        { label: "Denial Management", href: "/services/denial-management", description: "Review, correct and appeal denials" },
      ] },
      { title: "Additional solutions", items: [
        { label: "Accounts Receivable (A/R)", href: "/services/accounts-receivable", description: "Follow-up on outstanding claims" },
        { label: "Provider Credentialing", href: "/services/provider-credentialing", description: "Enrollment and payer participation" },
        { label: "Eligibility Verification", href: "/services/eligibility-benefits-verification", description: "Coverage checks before visits" },
        { label: "Practice Billing Audit", href: "/services/practice-billing-audit", description: "Review workflows and identify process gaps" },
        { label: "Medical Billing Consulting", href: "/services/medical-billing-consulting", description: "Review operations and improvement priorities" },
        { label: "Reporting & Analytics", href: "/services/reporting-analytics", description: "Operational insight and KPI reporting" },
        { label: "Appointment Scheduling", href: "/services/patient-appointment-scheduling", description: "Patient access workflow coordination" },
        { label: "Eligibility & Benefits", href: "/services/eligibility-benefits-verification", description: "Pre-visit coverage and benefit checks" },
        { label: "Authorization Verification", href: "/services/authorization-verification", description: "Track payer authorization requirements" },
      ] },
    ],
  },
  {
    label: "Specialties", href: "/specialties", mega: true,
    intro: "Explore billing support shaped around the workflows of different care specialties.",
    columns: [
      { title: "Clinical specialties", items: [
        { label: "Cardiology", href: "/specialties/cardiology" },
        { label: "Nephrology", href: "/specialties/nephrology" },
        { label: "Gastroenterology", href: "/specialties/gastroenterology" },
        { label: "Dermatology", href: "/specialties/dermatology" },
      ] },
      { title: "More specialties", items: [
        { label: "Psychiatry", href: "/specialties/psychiatry" },
        { label: "Anesthesia", href: "/specialties/anesthesia" },
        { label: "Laboratory", href: "/specialties/laboratory" },
        { label: "Geriatrics", href: "/specialties/geriatrics" },
        { label: "Gynecology", href: "/specialties/gynecology" },
        { label: "Telehealth", href: "/specialties/telehealth" },
        { label: "Plastic Surgery", href: "/specialties/plastic-surgery" },
        { label: "Home Health", href: "/specialties/home-health" },
        { label: "Sleep Medicine", href: "/specialties/sleep-medicine" },
        { label: "Podiatry", href: "/specialties/podiatry" },
        { label: "View all specialties", href: "/specialties" },
      ] },
    ],
  },
  {
    label: "Who We Serve", href: "/who-we-serve", mega: true,
    intro: "Flexible support for healthcare organizations at different stages of growth.",
    columns: [
      { title: "Healthcare providers", items: [
        { label: "Physician Practices", href: "/who-we-serve/physician-practices" },
        { label: "Hospitals & Facilities", href: "/who-we-serve/hospitals" },
        { label: "Small & Growing Practices", href: "/who-we-serve/small-practices" },
      ] },
      { title: "Care organizations", items: [
        { label: "Mental Health Providers", href: "/who-we-serve/mental-health" },
        { label: "Specialty Clinics", href: "/who-we-serve/specialty-clinics" },
        { label: "Medical Billing Companies", href: "/who-we-serve/medical-billing-companies" },
        { label: "Dental Practices", href: "/who-we-serve/dental-practices" },
        { label: "Explore who we serve", href: "/who-we-serve" },
      ] },
    ],
  },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
