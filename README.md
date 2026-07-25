# Sala Bankietowa Euforia — New Website

Modern, elegant Next.js + Tailwind rebuild of the existing salabankietowaeuforia.pl site.

## What's inside

- **Tech**: Next.js 16.2 (App Router, Turbopack), React 19, Tailwind CSS v4, TypeScript
- **Pages**: Home, Wesela, Przyjęcia, Sala konferencyjna, Galeria, Kontakt
- **Contact form**: Nodemailer SMTP forwarder (logs to console in dev mode)
- **Font**: Playfair Display + DM Sans (Google Fonts)
- **Color scheme**: Cream / charcoal / gold — wedding-elegant

## Run locally

```bash
npm install
npm run dev
# → http://localhost:3000 (or 3001 if 3000 is taken)
```

## Deploy when access is restored

1. Set the build target (Vercel works out of the box, or any Node host).
2. Configure SMTP in the host env:
   ```
   SMTP_HOST=...
   SMTP_PORT=465
   SMTP_USER=...
   SMTP_PASS=...
   CONTACT_TO=biuro@salabankietowaeuforia.pl
   ```
3. Point salabankietowaeuforia.pl DNS to the new host.

## Before launch — needs from the business owner

- [ ] Real photos of the venue (replace placeholder gradient tiles)
- [ ] Real capacity / price numbers for the Wesela page (current values are estimates)
- [ ] Map coordinates — current iframe uses an approximate Ponikiew Duża pin
- [ ] SMTP credentials for the contact form

## File map

```
src/
├── app/
│   ├── layout.tsx             # Root layout + nav + footer
│   ├── page.tsx               # Home (hero, stats, services, gallery teaser, map)
│   ├── wesela/page.tsx        # Weddings detail
│   ├── przyjecia/page.tsx     # Receptions (communion, birthdays, etc.)
│   ├── sala-konferencyjna/page.tsx
│   ├── galeria/page.tsx       # Gallery with lightbox + category filter
│   ├── kontakt/page.tsx       # Contact form + info + map
│   └── api/kontakt/route.ts   # SMTP forwarder
├── components/
│   ├── Nav.tsx                # Sticky nav with mobile menu
│   ├── Footer.tsx
│   ├── PageHero.tsx           # Reusable page header
│   └── ContactForm.tsx        # Form with honeypot anti-spam
```
