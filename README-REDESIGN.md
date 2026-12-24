# ERCC Pastors' College, Obi — Website redesign

Responsive multi-route public website inspired by the supplied Rhema Bible Training College reference video and screenshots. It retains the React + TypeScript + Vite + React Router foundation.

## Run locally

Requirements: Node.js 20.18+ and npm 10.8+.

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Public routes

- `/` — Homepage
- `/about`, `/vision-mission`, `/leadership`, `/faculty`
- `/admissions`, `/admissions/apply`, `/admissions/faq`
- `/programmes` and individual `/programmes/<slug>` pages
- `/academics`, `/library`, `/campus-life`, `/gallery`, `/visit`
- `/news`, `/announcements`, `/contact`, `/give`, `/privacy-policy`
- `/portal/login` — existing portal placeholder

Each public URL is a separate React Router route and returns to the shared homepage navigation. The home and inner-page code are lazy-loaded.

## Where to edit content

- `apps/web/src/content/site.ts` — college details, navigation, programme cards, leadership and page copy.
- `apps/web/src/pages/public/HomePage.tsx` — homepage sections and hero image.
- `apps/web/src/pages/public/ContentPage.tsx` — reusable inner-page layouts and gallery images.
- `apps/web/src/components/navigation/` — shared header and footer.
- `apps/web/src/components/ui/EnquiryForm.tsx` — enquiry form UI.
- `apps/web/src/styles/index.css` — design tokens, responsive styles and shared visual system.
- `apps/web/public/assets/logo.jpg` — supplied college logo/crest.

## Important content and integration notes

- The six programme names are provisional placeholders and must be confirmed by the College before launch.
- Leadership names and titles reflect information supplied for this project. Replace sample portraits with approved photographs; no biographies have been invented.
- Sample stock photography is labelled in the interface and must be replaced with College-owned/approved photographs before launch.
- The enquiry form validates in the browser only. It does not send or store personal data. Connect it to an approved backend endpoint and publish a privacy notice before collecting real enquiries.
- Admissions dates, fees, entry requirements, phone numbers, email, donation details, campus directions and official social accounts have intentionally not been fabricated.
- Student and admin portal routes remain integration placeholders from the starter project.

## Dedicated public pages added

- `/admissions/apply` — standalone applicant-interest form with personal details, academic background, programme selection and optional document selection.
- `/request-information` — separate short enquiry form for general questions, programmes and campus visits.
- `/give` — standalone giving page with donation purposes and clearly marked sample bank placeholders. Replace these only with banking details verified in writing by the College; the sample values must never be used for payment.

The application and information forms are front-end previews only. They do not transmit, save or upload submitted data. Connect them to an approved backend and publish an appropriate privacy notice before collecting real applicant information. File selection on the application form is also a preview and does not upload files.

A Netlify `_redirects` file is included so direct page URLs and browser refreshes resolve through the React application. For S3/CloudFront or another static host, configure equivalent SPA fallback routing to `index.html` while preserving real asset 404 responses.
