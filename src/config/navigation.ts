export const mainNavigation = [
  { label: "Home", href: "/" },
  {
    label: "Services", href: "/services", mega: true,
    intro: "Complete billing and revenue cycle support, organized around your practice.",
    columns: [
      { title: "Core services", items: [
        { label: "Medical Billing Services", href: "/services/medical-billing", description: "Claim preparation, submission and follow-up" },
        { label: "Medical Coding Services", href: "/services/medical-coding", description: "Documentation-led coding coordination" },
        { label: "Revenue Cycle Management", href: "/services/revenue-cycle-management", description: "Connected support across the billing lifecycle" },
      ] },
      { title: "Additional solutions", items: [
        { label: "Denial Management", href: "/services/denial-management", description: "Review, correct and appeal denials" },
        { label: "Accounts Receivable (A/R)", href: "/services/accounts-receivable", description: "Prioritize outstanding claims and balances" },
        { label: "Provider Credentialing", href: "/services/provider-credentialing", description: "Coordinate enrollment and payer participation" },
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
      ] },
      { title: "More specialties", items: [
        { label: "Dermatology", href: "/specialties/dermatology" },
        { label: "Psychiatry", href: "/specialties/psychiatry" },
        { label: "Anesthesia", href: "/specialties/anesthesia" },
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
  {
    label: "Resources", href: "/blog", mega: true,
    intro: "Practical guidance, specialty information and location resources for healthcare organizations.",
    columns: [
      { title: "Guides & insights", items: [
        { label: "Resource Center", href: "/blog", description: "Articles and practical billing guidance" },
        { label: "Specialty Guides", href: "/specialties", description: "Explore specialty-specific workflows" },
        { label: "Search the Website", href: "/search", description: "Find information across MBH" },
      ] },
      { title: "Explore MBH", items: [
        { label: "State Guides", href: "/locations", description: "Browse all 50 state information pages" },
        { label: "Who We Serve", href: "/who-we-serve", description: "Explore organizations we support" },
        { label: "About MBH", href: "/about", description: "Learn about our approach" },
      ] },
    ],
  },
  { label: "Locations", href: "/locations" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
