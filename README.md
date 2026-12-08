# Oregon Water Services rebuild

A cleaner multi-page Next.js rebuild of the current Oregon Water Services website, with content mirrored from the live site and URLs preserved in a simplified structure.

## Quick start

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Project notes

- Built with Next.js App Router and Tailwind CSS.
- Original content has been reorganized into a more concise, modern layout.
- Main pages included:
  - `/`
  - `/about-us`
  - `/contact`
  - `/testimonials`
  - `/payment-portal`
  - `/employee-resource`
  - `/services/water-filtration-services`
  - `/services/well-water-services`
  - `/services/wastewater-services`
  - `/services/septic-system-repair-services`
  - `/services/public-water-system-services`

## Next steps

1. Replace remote image URLs with local assets in `/public`.
2. Wire the contact form to correct email, confirm it works.
3. Add favicon, Open Graph image, and analytics.
