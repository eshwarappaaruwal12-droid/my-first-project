# ARTH website

Marketing site for ARTH, which offers property documentation services in Bengaluru. Built with Next.js (App Router, TypeScript strict), Tailwind CSS v4 and Motion. The site deploys to Vercel.

## Status

Build steps 1 (setup, tokens, fonts, global styles), 2 (core components), 3 (Home page), 4 (Services overview), 5 (the five service pages) and 6 (Who We Serve, About, FAQs, Contact with the enquiry form) are done.

> **Design tokens are placeholders.** Doc `02` (brand tokens) has not been supplied yet. Every colour, radius, shadow and type size in `app/globals.css` is marked `placeholder`. When `02` arrives, change the values there (and the motion values in `lib/motion.ts`). The token names stay the same, so no component needs to change.

## Getting started

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Script                            | What it does                                   |
| --------------------------------- | ---------------------------------------------- |
| `npm run dev`                     | Starts the dev server                          |
| `npm run build`                   | Creates a production build                     |
| `npm run lint`                    | Runs ESLint                                    |
| `npm run typecheck`               | Generates route types and runs `tsc`           |
| `npm run format` / `format:check` | Runs Prettier (it also sorts Tailwind classes) |

Copy `.env.example` to `.env.local` before working on the enquiry form.

### Enquiry form email (Resend)

The Contact form sends each enquiry by email through [Resend](https://resend.com).

- `RESEND_API_KEY`: your Resend key. Keep it in `.env.local` locally and in Vercel's environment variables in production. Never commit it.
- `ENQUIRY_TO`: the inbox that receives enquiries.
- `ENQUIRY_FROM`: the sender. Its domain must be verified in Resend first.

Without a key, the form still works in `npm run dev`: it logs that an enquiry arrived and shows the success message. In a production build without a key it shows an error asking the visitor to call or email instead, so enquiries are never silently lost. The form also has a hidden spam trap and allows 5 submissions per connection every 10 minutes.

## Where things live

```
app/globals.css   Design tokens (@theme) and base styles
app/layout.tsx    Fonts (Onest, Inter), metadata and the skip link
lib/motion.ts     Motion durations and easings for motion/react
lib/utils.ts      cn() class helper
content/site.ts   Contact details, URLs, the page title pattern and the footer disclaimer
content/navigation.ts  Nav, footer and legal links
content/services.ts    The five services (names, slugs, template)
content/service-pages/ Copy for each service page (long or short template)
content/faqs.ts        All FAQs, grouped by category; service pages show their category
proxy.ts               Returns a real 404 for unknown /services/* slugs
components/layout/  Container, Section, SiteNav, SiteFooter, BackBar, ChatPill
components/ui/      Button, TextLink, ButtonPair, SectionHeading, Logo, FaqAccordion
components/blocks/  Hero, StatRow, ServiceCards, ServiceRow, ProcessSteps, ServicePageLong, ServicePageShort, OtherServices, AudienceList, UspGrid, TestimonialMarquee, BeliefQuote, CtaBand
components/motion/  MascotVisual (CSS-only mascot motion)
lib/brand.ts        Finds mascot files in public/brand at build time
brand/            Source logo and mascot files (see brand/README.md)
public/brand/     Optimised copies that the site serves
```

## Token rules

- Use semantic utilities: `bg-base`, `bg-alt`, `bg-card`, `bg-inverse`, `text-primary`, `text-secondary`, `text-on-inverse`, `bg-brand`, `bg-accent`, `rounded-xl` and so on.
- Tailwind's default colour palette is switched off, so only brand colours exist. Never use arbitrary hex values such as `bg-[#…]`.
- Type: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`, `text-body`, `text-small` and the `eyebrow` utility.
- Layout: `max-w-content`, `max-w-hero`, `max-w-copy`, `max-w-body`, `max-w-article`, `max-w-form`, `px-gutter` and `py-section`.
- Motion: `duration-fast`, `duration-base`, `duration-medium` and the other named durations, plus `ease-out` and `ease-in-out`.

## Placeholders to replace before launch

Search the code for `COPY: draft` and `TODO` to find them all.

- **Mascot:** put `mascot-idle.webp` (and optionally `mascot-wave.webp`) in `public/brand/`. The hero picks it up at build time and shows a dashed outline until then.
- **Stats:** "Clients served" and "Requests completed" show `[XXX]` until the client confirms real numbers (`content/home.ts`).
- **Testimonials:** the quotes in `content/testimonials.ts` are drafts with `[Client name]` placeholders. **Do not launch with them.**
- **FAQ answers, service card summaries and the hero body** are drafted in ARTH's voice and need the final copy from Figma.
- **Who We Serve, About:** body copy, audience cards and values are drafted (`COPY: draft`). Visuals are icon placeholders until mascot poses or photos exist.
- **Address:** the Contact page's "Visit us" card shows only "Bengaluru, Karnataka, India" until the full address (doc 03 §9) is added in `content/site.ts`.
- **Service pages:** everything the spec marks "(Figma)" is drafted: the "What is it" text, document types, requirements, charges wording, step descriptions, short-page help cards and "How ARTH helps" wording. Charges never show fixed prices.
