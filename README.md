# Oregon Water Services rebuild

A cleaner multi-page Next.js rebuild of the current Oregon Water Services website, with content mirrored from the live site and URLs preserved in a simplified structure.

## Quick start

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Contact form email

The estimate forms on `/` and `/contact` send requests to `email2ows@gmail.com` through `/api/contact`. Replies go to the visitor's email address. The form accepts up to 10 optional files totaling 4 MB.

1. For the default Gmail sender, enable 2-Step Verification on `email2ows@gmail.com` and [create a Google app password](https://support.google.com/accounts/answer/185833?hl=en).
2. Save the app password as `SMTP_PASSWORD` in the hosting provider's server environment. For local testing, set it in the git-ignored `.env.local` file. Keep it private and use the app password without spaces.
3. Restart the local server or redeploy the site. Submit a test request and check the inbox for the details and any attached files.

To send from a different account, set `SMTP_USER` to its email address and use its credentials. The server defaults to `smtp.gmail.com` on port `465`. You can override `SMTP_HOST` and `SMTP_PORT` for another SMTP server that supports implicit TLS. The recipient stays the same.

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
2. Add favicon, Open Graph image, and analytics.
