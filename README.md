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
- **Recruiter contact options** (in `connect`, all off until you fill them in):
  - `googleSheetUrl`: every contact form message becomes a row in your Google Sheet, and you get an
    email for each one. Setup steps are below.
  - `web3formsKey`: get a free key at web3forms.com and the contact form delivers messages straight
    to your inbox. Used only when `googleSheetUrl` is empty.
  - With neither set, the form opens the visitor's email app with the message filled in.
  - `whatsapp`: adds a WhatsApp button. This makes your number public.
  - `phone`: adds your number to the "Save contact" card.
  - `bookingUrl`: a Cal.com or Calendly link, adds a "Book a call" button.
- **Screenshots:** swap the `<Placeholder />` boxes in `src/components/Sections.tsx` for `next/image`.
- **Side projects:** the Projects section is hidden for now. Fill in the `projects` array, then set
  `showProjects = true` in `profile.ts` to bring back the section and its header link.
- **World map ("Impact"):** edit `reach` in `profile.ts`. `continents` picks which pins show.
  The spinning globe is drawn on a canvas by hand (`src/components/Globe.tsx`), so the site ships no map
  or 3D library. Its land dots in `src/data/globeDots.ts` are generated once by
  `node scripts/build-globe-dots.mjs`. To pin a country, add it with its `[lon, lat]` to
  `src/data/globePlaces.ts` and list its key in `reach.continents`.

## Contact form → Google Sheet

1. Create a new Google Sheet (sheets.new), for example "Portfolio messages".
2. In the sheet, open **Extensions → Apps Script**. Delete what's in the editor, paste the whole of
   `scripts/google-sheet-form.gs`, and save.
3. Click **Deploy → New deployment**. Pick type **Web app**, set **Execute as: Me** and
   **Who has access: Anyone**, then **Deploy**. Google asks you to authorize the script: it needs
   your sheet (to add rows) and Gmail (to email you about new messages).
4. Copy the **Web app URL** (it ends in `/exec`). Open it in a browser once: it should say the
   endpoint is running.
5. Put that URL in `connect.googleSheetUrl` in `src/data/profile.ts`, rebuild and deploy the site.
6. Send yourself a test message from the live site. A "Messages" tab appears in the sheet with a row.

Good to know:
- "Who has access" must be **Anyone**. With "Anyone with a Google account", visitors' messages fail.
- If you change the script later, use **Deploy → Manage deployments → Edit → New version**,
  so the URL stays the same.
- Set `NOTIFY = false` at the top of the script if you don't want an email per message.
- The script drops bot submissions (a hidden "website" field), caps it at 20 messages a minute,
  limits field lengths, and stops messages from running as spreadsheet formulas.

## Structure

```
src/app/            layout, page, global styles (colours live in globals.css)
src/components/     Top (header, hero), WorldReach + Globe (spinning earth), Sections (System, About, Experience, Projects, Skills, Connect), SystemDiagram, Stickers, ContactForm, SaveContact
src/data/profile.ts all the content
scripts/            build-globe-dots.mjs (globe land dots), google-sheet-form.gs (contact form → Google Sheet)
public/             resume PDF and images
```
