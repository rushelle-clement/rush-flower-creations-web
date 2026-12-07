# Rush Flower Creations — website

React + Vite + Tailwind CSS v4. Static site, no backend: enquiries open WhatsApp with a pre-filled message.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to edit things

| What | File |
|---|---|
| Phone / WhatsApp / email / Instagram / Facebook / location | `src/config/business.js` |
| Brand colours & fonts | `src/styles/theme.css` |
| Services | `src/data/services.js` |
| Packages (names, inclusions, prices) | `src/data/packages.js` |
| Gallery photos & categories | `src/data/gallery.js` + images in `public/images/gallery/` |
| Logo | `public/images/logo.png` |

Empty values in `business.js` (email, Instagram, Facebook) are hidden automatically — fill them in and they appear.

### Adding a gallery photo
1. Resize to ~1600px on the long side and save as `.webp` or `.jpg` into `public/images/gallery/`.
2. Add a line in `src/data/gallery.js`, e.g.
   `img('wedding-15.webp', 'wedding', 'Short description of the photo'),`
   Add `{ featured: true }` to also show it on the Home page.

## Deploy to Vercel (free)
1. Push this folder to a GitHub repository.
2. On vercel.com → *Add New Project* → import the repo. Framework preset: **Vite**. Click Deploy.
3. You get a free `*.vercel.app` URL. `vercel.json` makes page refreshes on `/gallery` etc. work.

## Before launch — please check
- [ ] WhatsApp number in `business.js` (currently 071 419 6645, from the quotation template)
- [ ] Email, Instagram and Facebook links
- [ ] Package names / inclusions in `packages.js` match what you offer; add prices if you want them shown
- [ ] You're happy to publish every photo in the gallery
