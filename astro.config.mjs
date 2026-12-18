// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
// Every page is pre-rendered as static HTML. The only server code is the form
// handler at src/pages/api/enquiry.ts, which runs as a Vercel Function and sends
// mail through the bucktents.co.za mail server (SMTP).
export default defineConfig({
  site: 'https://www.bucktents.co.za',
  trailingSlash: 'always',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/prices/') && !page.includes('/thank-you/') })],
  build: { inlineStylesheets: 'auto' },
  env: {
    schema: {
      // Set these in Vercel → Project → Settings → Environment Variables (and in .env for local testing).
      // Outgoing mail server for a mailbox on bucktents.co.za (xneelo). The form only sends once all four are set.
      SMTP_HOST: envField.string({ context: 'server', access: 'secret', optional: true }),
      SMTP_PORT: envField.number({ context: 'server', access: 'secret', default: 465 }),
      SMTP_USER: envField.string({ context: 'server', access: 'secret', optional: true }),
      SMTP_PASS: envField.string({ context: 'server', access: 'secret', optional: true }),
      FORM_TO: envField.string({ context: 'server', access: 'secret', default: 'bucktents@creativeafrica.co.za' }),
      FORM_FROM: envField.string({ context: 'server', access: 'secret', default: 'Buck Tents Website <website@bucktents.co.za>' }),
      // Set to true on the Vercel project while the site is a test copy, so search engines don't index it.
      // REMOVE at launch, or Google will ignore the live site.
      SITE_NOINDEX: envField.boolean({ context: 'server', access: 'public', default: false }),
    },
  },
  // Old WordPress URLs that no longer exist. Tent, about, blinds, FAQ, contact and
  // privacy URLs are unchanged, so they need no redirect.
  redirects: {
    '/home': '/',
    '/home-2': '/',
    '/shop': '/',
    '/cart': '/',
    '/buck-tents': '/',
    '/google': '/',
    '/sample-page-2': '/',
    '/our-tents': '/lodge-tents/',
    '/dt_gallery/gallery-feed': '/gallery/',
    '/eight-compelling-reasons-to-reach-out-to-us-if-you-havent-yet-ventured-into-the-world-of-glamping': '/why-glamping/',
  },
});
