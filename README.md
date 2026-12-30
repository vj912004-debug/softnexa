# SoftNxa Technology website

Marketing website built with Next.js (App Router), React, TypeScript, Tailwind CSS, Motion and three.js.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production build. `npm start` serves it.

## Add the company details

Search the project for `TODO`. Most items are in `src/config/site.ts`: email, phone, WhatsApp, address, social links and budget ranges. An empty value shows as "To be added" on the site.

| To change | Edit |
| --- | --- |
| Company details | `src/config/site.ts` |
| Services | `src/data/services.ts` |
| Projects | `src/data/projects.ts` |
| About, strengths, process, testimonials | `src/data/content.ts` |
| Sample solution screens | `src/components/sections/solutions.tsx` |
| Colours and type | `src/app/globals.css` |
| Privacy and terms (drafts) | `src/app/privacy`, `src/app/terms` |

Remove `sample: true` from a project, or `placeholder: true` from a testimonial, only when the content is real and the client has agreed.

## Environment variables

Copy `.env.example` to `.env.local`. The contact form sends email through [Resend](https://resend.com). Until it is set up, the form says clearly that the message was not sent.

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, used for links, the sitemap and share images |
| `RESEND_API_KEY` | Key from Resend |
| `CONTACT_TO` | Inbox that receives enquiries |
| `CONTACT_FROM` | Sender on a domain verified in Resend |

The form allows five messages every ten minutes from one address. The count is held in memory, so on hosting with several servers each one counts separately.

## Structure

- `src/app`: pages, metadata, contact endpoint
- `src/components/sections`: one file for each home page section
- `src/components/mockups`: product screens drawn in code
- `src/components/animations`: reveal, magnetic, spotlight, smooth scroll
- `src/data`, `src/config`: content
- `src/lib`, `src/hooks`: shared logic

`public/core.webp` is the still image of the hero sculpture. It shows first, and stays for visitors who prefer reduced motion.

## Multi-page website

The new entry points are `/`, `/services`, `/solutions`, `/work`, `/about` and `/contact`. Existing service and project detail slugs remain available, and old homepage hash links are redirected in the client.

The enquiry form continues to use the existing Resend-backed API. Set the private `RESEND_API_KEY`, `CONTACT_FROM` and `CONTACT_TO` values in Vercel. Optional public contact information can be configured with the `NEXT_PUBLIC_CONTACT_*` variables in `.env.example`. Sample portfolios are intentionally labelled; replace them only with approved client work.

## Client discovery features

The project planner at `/plan` generates a brief locally and passes validated catalogue choices into the existing contact form. The interactive demo at `/demo` uses fictional, browser-only sample records and does not send messages or modify a live system. Industry detail pages are illustrative and the FAQ is searchable. No new API keys or paid services are needed for these features. Live enquiry delivery still depends on the existing Resend integration.
