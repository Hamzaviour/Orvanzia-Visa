<p align="center">
  <a href="https://orvanziavisa.co.uk/"><img src="src/app/opengraph-image.jpg" width="640" alt="Orvanzia Visa logo" /></a>
</p>

<h1 align="center">Orvanzia Visa</h1>

<p align="center">
  <b>Trusted visa assistance for travellers in the UK.</b><br />
  The website for a UK visa consultancy: Schengen, USA, Canada, UAE and 196 destinations worldwide.
</p>

<p align="center">
  <a href="https://orvanziavisa.co.uk/"><b>🌐 Live site: orvanziavisa.co.uk</b></a>
</p>

Orvanzia Visa helps UK travellers with eligibility checks, document guidance and application support. The site:

- has a **page for every destination** (196 countries), with a destination search and a flag marquee,
- covers **six visa services**: tourist, business, student, work, family and transit,
- takes **enquiries and consultation bookings** through a server-side form with a honeypot, plus WhatsApp and a floating contact button,
- includes **visa guidance, a FAQ, an About page** and the privacy, refund and terms pages,
- is built for **SEO**: metadata, Open Graph images, JSON-LD, a sitemap, robots rules and a full favicon and PWA icon set.

## Pages

| Route | |
|---|---|
| `/` | Home: hero slider, destinations, services, process, FAQ |
| `/destinations` | All 196 destinations, with search |
| `/destinations/[code]` | One destination, e.g. `/destinations/fr` |
| `/services`, `/services/[slug]` | Visa services (`tourist-visa`, `business-visa`, `student-visa`, `work-visa`, `family-visa`, `transit-visa`) |
| `/apply` | Application and consultation form |
| `/visa-guidance`, `/faq`, `/about`, `/contact` | Information pages |
| `/privacy-policy`, `/refund-policy`, `/terms` | Legal pages |
| `/api/enquiry` | Form handler: validates and emails each enquiry |

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (`https://orvanziavisa.co.uk`); falls back to the Vercel production URL |
| `ENQUIRY_TO` | Inbox that receives enquiries (server-side only, never sent to the browser) |
| `RESEND_API_KEY`, `ENQUIRY_FROM` | Optional: send enquiries with Resend from a verified domain; without them the FormSubmit relay is used |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION`, `NEXT_PUBLIC_BING_VERIFICATION` | Search Console and Bing Webmaster verification |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · motion · Lenis smooth scroll · Lucide icons · Resend

## Structure

- `src/app/` — pages, the enquiry API route, sitemap, robots and social images
- `src/components/` — Header, Hero, HeroSlider, DestinationSearch, FlagMarquee, CountryCard, Process, Faq, Forms, Footer, FloatingContact
- `src/data/countries.json` — the 196 destinations
- `src/lib/site.ts` — business details, contact links and navigation
- `scripts/` — country data build, image fetch and check, favicon generation
- `brand/` — logo files

## Deploy

Deployed on Vercel. Set the environment variables above in the Vercel project, then push to `main`.

<sub>Orvanzia Visa is an independent private consultancy and is not a government body, embassy, consulate or official visa application centre.</sub>
