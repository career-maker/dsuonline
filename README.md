# DSU Online website (Next.js)

Frontend for Dayananda Sagar University Online. Next.js 16 (App Router), TypeScript, SCSS modules.
There is no database: every page is generated from the files in `content/` and `src/data/`, and the
enquiry forms send email through SMTP (`src/app/forms/enquiry/route.ts`, `src/lib/mailer.ts`).

The full deployment guide is `DEPLOYMENT-GUIDE.pdf` in the handover package. Short version:

## Requirements

- Node.js 20.9 or newer (22 or 24 LTS recommended), npm
- About 4 GB of free RAM during `npm run build` (the running site needs much less)
- A reverse proxy (Nginx or Apache) for HTTPS, or a cPanel "Setup Node.js App" (Passenger) host

## Configuration (`.env.production`)

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | Mail account that sends enquiry emails (port 465 = SSL, 587 = STARTTLS) |
| `ENQUIRY_ADMIN_TO` | Inbox that receives new enquiries (comma-separate several addresses) |
| `ENQUIRY_ADMIN_CC` | Optional: addresses copied on each new-enquiry mail (comma-separated) |
| `ENQUIRY_ADMIN_BCC` | Optional: addresses blind-copied on each new-enquiry mail (comma-separated) |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site, used in the sitemap and robots.txt |
| `ALLOW_INDEXING` | `true` on the live site so search engines can index it; leave unset on a staging copy |

`NEXT_PUBLIC_SITE_URL` and `ALLOW_INDEXING` are read at build time: rebuild after changing them.
SMTP values are read when the server starts: restart after changing them.

## Deploy

```bash
npm ci
npm run build                     # next build --webpack
npm install -g pm2                # once
pm2 start ecosystem.config.js     # serves on port 3000
pm2 save && pm2 startup           # restart on reboot
```

Then point the domain at `http://127.0.0.1:3000` through Nginx/Apache and enable HTTPS.
cPanel/Passenger hosts can use `server.js` as the startup file instead of PM2.

## Update

Replace the files, then `npm ci && npm run build && pm2 restart dsuonline`.
