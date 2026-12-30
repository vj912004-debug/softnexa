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
