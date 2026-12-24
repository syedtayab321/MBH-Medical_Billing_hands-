# MBH website update notes

## What changed
- Added a scroll-driven, sticky story section to the homepage and About page. The left-side story copy and right-side visual update as the visitor scrolls through four stages.
- Redesigned the testimonial presentation with elevated cards, quote styling and responsive layout. The content remains explicitly marked as illustrative until MBH supplies approved client reviews.
- Expanded the service catalog to 11 detailed service pages, including every service shown in the supplied references.
- Added a consultation panel to each service detail page, plus related-service navigation.
- Expanded the specialty directory to 42 specialty pages based on the supplied reference list.
- Added audience route aliases for destinations already linked from navigation.
- Updated the service and specialty directories, navigation destinations and sitemap.

## Important before launch
- The existing lead form still stores submissions in browser session storage as a demo. Connect a secure server-side form/email/CRM service before relying on it for real inquiries.
- Replace illustrative testimonial copy with client-approved, attributable testimonials before publishing as endorsements.
- Review company contact details and the production domain in `src/config/site.ts`.
- Run `npm ci`, `npm run lint` and `npm run build` in an environment with package registry access before deployment.
