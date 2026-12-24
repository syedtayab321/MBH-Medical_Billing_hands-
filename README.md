# MBH Medical Billing Hands — Next.js Website

A component-based, responsive medical billing and revenue cycle management website built with Next.js App Router, React, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Centralized brand settings

Edit `src/config/site.ts` to change the company name, full name, logo path, phone, email, address, brand colors, SEO defaults, video path and lead-popup behavior. Navigation structure is in `src/config/navigation.ts`; editable page content is in `src/content/`.

## Logo

The MBH logo mark is at `public/logo.svg`. Replace that file to update the logo site-wide. The header and footer both read the logo path from `src/config/site.ts`.

## Homepage video

Place your licensed MP4 video at `public/videos/home-hero.mp4`. The hero is a split layout: copy on the left and a separate media panel on the right, not a full-page background video. The poster fallback is configured in `src/config/site.ts`.

## Before publishing

- Replace the placeholder email `replace-with-your-company-email@example.com` in `src/config/site.ts` with MBH's real business email.
- Replace `https://www.your-domain.com` with the final domain in `src/config/site.ts`.
- Confirm the phone number and service area.
- Replace sample testimonials with real, approved client reviews.
- Confirm all service claims, certifications, compliance statements, performance metrics and company history before publishing. Do not imply certifications or guarantees that MBH does not hold.
- Connect the demo lead form to a secure server-side endpoint and email/CRM integration. The current form stores demo submissions in browser session storage only. Do not submit patient information or protected health information through the demo form.
- Add the licensed homepage MP4 video. The supplied project includes a poster fallback.

## Main features

- Responsive homepage with separate hero media panel, animated reveal sections and service storytelling.
- Responsive multi-column mega menus for Services, Specialties, Who We Serve and Resources.
- About page with interactive scroll storytelling.
- Services, specialties, audience and US location pages.
- Blog listing with 12 posts per page and article sidebar, table of contents, sharing links and recent posts.
- Global lead popup and reusable lead form UI.
- Metadata, Open Graph defaults, JSON-LD organization schema, sitemap and robots route.

## Notes

This is a development-ready website starter. Run `npm install` and `npm run build` in your environment before deployment. Some specialty/audience mega-menu destinations are navigation placeholders; confirm the final page inventory and add any missing landing pages before launch.


## December 2026 content and locations upgrade

This revision expands the public site while retaining the existing MBH visual system and route structure.

### Added website content
- 12 service detail pages, including Medical Billing Consulting.
- 46 specialty detail pages, including Plastic Surgery, Home Health, Sleep Medicine and Podiatry.
- 10 audience pages in Who We Serve, including Dental Practices and Medical Billing Companies.
- 50 US state guide pages, with a searchable directory, region illustrations, US flag artwork and a schematic state tile map.
- 16 blog articles, with 12 articles per page, search and topic filters.
- Homepage lifecycle explanation, practice challenges, credential-awareness content, EHR/practice-management platform discussion, cost comparison calculator, FAQ and consultation form.
- HTML sitemap and expanded XML sitemap.
- Search page across services, specialties, articles, audiences and state guides.

### Contact form delivery
The public consultation form posts to `/api/leads`. To deliver enquiries by email, configure these environment variables in the deployment platform:

```env
NEXT_PUBLIC_SITE_URL=https://mdbcpro.com
RESEND_API_KEY=your_resend_api_key
LEADS_TO_EMAIL=info@mdbcpro.com
LEADS_FROM_EMAIL=website@your-verified-sending-domain.com
```

`LEADS_FROM_EMAIL` must be a sender/domain verified in the Resend account. Without these variables the form deliberately displays an error and does not claim that a request was sent. The API route includes basic validation and a best-effort in-memory rate limit; add a persistent rate limiter/WAF for production-scale abuse protection.

### Important content verification before launch
- Confirm the legal business name, contact email, phone and office address.
- Confirm the actual social media profile URLs and add them in `src/config/site.ts`.
- Confirm which professional credentials are held by team members before publishing individual credential claims.
- Confirm which EHR/PM platforms are supported. The platform names displayed are examples for discussion and are not represented as partners or integrations.
- Confirm service availability in each state before representing active coverage. The 50 pages are informational state guides, not proof of active contracts or payer participation.
- Replace any remaining placeholder company assets with approved brand photography.
- Have qualified legal/privacy counsel review the Privacy Policy and Terms before launch.
- Add only verified client testimonials and approved case studies. The homepage now uses partnership principles instead of invented testimonials.
- Review current state and payer-specific guidance with official sources before adding named Medicaid plans, payer rules, filing limits or reimbursement claims.

### Local verification
```bash
npm ci
npm run build
npm run start
```
