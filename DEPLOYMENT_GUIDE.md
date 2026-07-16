# Deployment Guide

## 1. Before you deploy

Work through `CONTENT_CHECKLIST.md` first — at minimum, decide whether you're
launching with placeholder menu/images (clearly marked as samples) or with
final content.

Update `data/business.ts`:

- `seo.siteUrl` — set to your real production domain (e.g.
  `https://www.rumahkitchen.com.au`). This feeds `metadataBase`, canonical
  URLs, Open Graph/Twitter metadata, the sitemap and robots.txt.
- `googleMapsUrl` / `googleMapsEmbedUrl` — replace with the confirmed Google
  Maps place link for Shop 26A, Yeperenye Shopping Centre (search for the
  business on Google Maps, use "Share" → "Embed a map" for the embed URL,
  and the normal share link for `googleMapsUrl`).
- `contactEmailPlaceholder` — replace with a real monitored inbox once one
  is confirmed.

## 2. Connecting the contact and catering forms

Both forms work out of the box using a `mailto:` fallback (no setup
required), but that requires the visitor's own email client. For a proper
inbox-delivered submission, connect [Formspree](https://formspree.io) (or
any provider with a compatible JSON POST endpoint):

1. Create a free Formspree account and a form for each of "Contact" and
   "Catering" (or reuse one form for both).
2. Copy each form's endpoint URL (looks like
   `https://formspree.io/f/xxxxxxx`).
3. Set these environment variables in your hosting provider (and in a local
   `.env.local` for testing):

   ```bash
   NEXT_PUBLIC_FORMSPREE_CONTACT_ENDPOINT=https://formspree.io/f/xxxxxxx
   NEXT_PUBLIC_FORMSPREE_CATERING_ENDPOINT=https://formspree.io/f/yyyyyyy
   ```

   These are `NEXT_PUBLIC_` variables because the form submits directly
   from the browser - Formspree endpoints are meant to be public in this
   way (no secret API key is involved). Do not put a secret key in a
   `NEXT_PUBLIC_` variable.
4. Redeploy. The forms will automatically start posting to Formspree and
   show a success/error state instead of the "not connected" message.

If you'd prefer a different provider or a custom backend, replace the logic
in `lib/forms/submit-form.ts` - the form components (`ContactForm.tsx`,
`CateringForm.tsx`) don't need to change as long as `submitForm()` keeps
its same return shape.

## 3. Building and running

```bash
npm install
npm run build
npm start
```

`npm run build` performs a full TypeScript check and production build; it
must complete with no errors before deploying.

## 4. Hosting

This is a standard Next.js App Router project and can be deployed to any
Next.js-compatible host. The simplest option is
[Vercel](https://vercel.com/new) (from the creators of Next.js):

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Import the repository in Vercel.
3. Add the environment variables from step 2 above (if using Formspree).
4. Deploy.

Other hosts (Netlify, Cloudflare Pages, a self-managed Node server, etc.)
work too - follow their standard Next.js deployment instructions.

## 5. Domain

Once a domain is registered, point it at your hosting provider (Vercel and
similar hosts provide DNS instructions during setup) and update
`data/business.ts` → `seo.siteUrl` to match, then redeploy so metadata,
canonical URLs and the sitemap all reference the live domain.

## 6. Favicon

Replace `app/favicon.ico` with a real Rumah Kitchen icon before launch (see
`IMAGE_REPLACEMENT_GUIDE.md`).
