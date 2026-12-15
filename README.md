# Priyanshu Pal: portfolio

Built with Next.js (App Router), React.js, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in /out, ready for Vercel, Netlify or GitHub Pages
```

## Edit content

Text lives in `src/data/profile.ts`. The architecture diagram (nodes, arrows, flows) and the layered
skills list live in `src/data/system.ts`. You don't need to touch components to update either.

- **Resume:** replace `public/Priyanshu_Pal_resume.pdf` and keep the same file name.
  Every "Download resume" button downloads this file.
- **Photo:** add a square image at `public/images/priyanshu.jpg`, then set
  `photo: "/images/priyanshu.jpg"` in `profile.ts`.
- **Recruiter contact options** (in `connect`, all off until you fill them in):
  - `web3formsKey`: get a free key at web3forms.com and the contact form delivers messages straight
    to your inbox. Without it, the form opens the visitor's email app with the message filled in.
  - `whatsapp`: adds a WhatsApp button. This makes your number public.
  - `phone`: adds your number to the "Save contact" card.
  - `bookingUrl`: a Cal.com or Calendly link, adds a "Book a call" button.
- **Screenshots:** swap the `<Placeholder />` boxes in `src/components/Sections.tsx` for `next/image`.
- **Side projects:** fill in the `projects` array. Both entries are placeholders for now.
- **World map ("Impact"):** edit `reach` in `profile.ts`. `continents` picks which pins show.
  The spinning globe is drawn on a canvas by hand (`src/components/Globe.tsx`), so the site ships no map
  or 3D library. Its land dots in `src/data/globeDots.ts` are generated once by
  `node scripts/build-globe-dots.mjs`. To pin a country, add it with its `[lon, lat]` to
  `src/data/globePlaces.ts` and list its key in `reach.continents`.

## Structure

```
src/app/            layout, page, global styles (colours live in globals.css)
src/components/     Top (header, hero), WorldReach + Globe (spinning earth), Sections (System, About, Experience, Projects, Skills, Connect), SystemDiagram, Stickers, ContactForm, SaveContact
src/data/profile.ts all the content
scripts/            build-globe-dots.mjs (generates the globe's land dots)
public/             resume PDF and images
```
