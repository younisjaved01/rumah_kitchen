# Content Checklist

This site was built with the confirmed business details supplied for Rumah
Kitchen, plus clearly-marked placeholders everywhere else. Before this site
is presented as commercially live, the business owner should supply the
following:

- [ ] **Official logo** — place at `public/images/branding/rumah-kitchen-logo.png`
      (navigation and footer automatically switch from the text logo to the
      image once this file exists — no code changes needed)
- [ ] **Complete menu** — the real list of dishes, replacing `data/menu.ts`
- [ ] **Menu prices** — items without a confirmed price currently show
      "Ask in store"
- [ ] **Menu descriptions** — final, approved wording for each dish
- [ ] **Dietary information** — confirmed vegetarian/vegan/gluten-free status
      per dish
- [ ] **Spice levels** — confirmed spice rating per dish (0–3)
- [ ] **Real restaurant photos** — hero, menu, gallery and about images are
      all placeholder artwork (see `IMAGE_REPLACEMENT_GUIDE.md`)
- [ ] **Approved reviews** — Google/Facebook reviews the business has
      permission to reproduce (add to `data/reviews.ts`)
- [ ] **Google Maps destination link** — `data/business.ts` currently has a
      generic search-query Maps link and embed; replace both with the exact
      place link once confirmed
- [ ] **Email address** — no public contact email has been confirmed;
      `data/business.ts` (`contactEmailPlaceholder`) currently uses a
      placeholder address for the mailto fallback
- [ ] **Catering confirmation** — `cateringConfirmed` in `data/business.ts`
      is `false`; the Catering page and Services section use enquiry-only
      wording until the business confirms catering as a standing service
- [ ] **Online ordering link** — not currently offered; add if/when one exists
- [ ] **Facebook link** — not currently included; add to `data/business.ts`
      and the relevant components if applicable
- [ ] **Official brand colours** — the current palette (deep chilli red,
      warm cream, charcoal, turmeric gold, leaf green) is an original
      design direction, not confirmed brand colours; update the CSS
      variables in `app/globals.css` if the business has existing brand
      colours
- [ ] **Domain name** — `data/business.ts` (`seo.siteUrl`) uses a placeholder
      domain; update it once a real domain is registered (see
      `DEPLOYMENT_GUIDE.md`)

## Also worth confirming

- [ ] Formspree (or other) form backend connection for the contact and
      catering forms (see `DEPLOYMENT_GUIDE.md`)
- [ ] Favicon — `app/favicon.ico` is the default Next.js placeholder icon
