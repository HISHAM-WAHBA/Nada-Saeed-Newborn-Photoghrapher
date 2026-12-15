# Nada Saeed Photography · Kids & Family Photographer in Cairo

A bilingual (Arabic / English) static website for Nada Saeed, a kids & family photographer in Cairo.
Built with plain **HTML / CSS / JS** - no build step, no framework.

## Structure

```
.
├── index.html            Home (hero, marquee, services, gallery preview, steps, reviews, CTA)
├── gallery.html          Portfolio with category filters + lightbox
├── about.html            About Nada + values
├── reviews.html          Client reviews
├── pricing.html          Packages
├── booking.html          Booking form → opens WhatsApp with a ready message
├── faq.html              Frequently asked questions
├── contact.html          Contact channels
├── manifest.webmanifest  PWA manifest
├── sw.js                 Service worker (offline support)
├── robots.txt            SEO
├── sitemap.xml           SEO
└── assets/
    ├── css/style.css     Design system (colors, typography, layout, RTL)
    ├── js/i18n.js        Arabic dictionary (English lives in the HTML)
    ├── js/main.js        Shared header/footer, language switch, lightbox,
    │                     marquee, mobile app nav, booking form, PWA, Lenis
    ├── js/lenis.min.js   Smooth scrolling library (vendored)
    └── img/              Logo, favicon, PWA icons, photos
```

## Run it

Just open `index.html` in a browser - everything works from the file system,
except the service worker (it needs `http://` or `https://`):

```powershell
# optional local server
python -m http.server 8080
# then open http://localhost:8080
```

## Where to put real content

All placeholders to replace:

| What | Where |
|---|---|
| WhatsApp number | `assets/js/main.js` → `SITE.whatsappNumber` (international format, no `+`) |
| Instagram / Facebook / TikTok / email | `assets/js/main.js` → `SITE` |
| Photos | `assets/img/photos/` - replace files keeping the same names, or update the `<img src>` in the pages |
| Prices | `pricing.html` (cards are marked with placeholder comments) |
| Reviews | `reviews.html` and the reviews section in `index.html` |
| Studio address & hours | `contact.html` + footer in `assets/js/main.js` |
| Domain for SEO | `robots.txt`, `sitemap.xml`, Open Graph tags in each page `<head>` |

## How the bilingual system works

- English text lives directly in the HTML (`data-i18n="key"` marks translatable elements).
- Arabic translations live in `assets/js/i18n.js` under `window.I18N.ar`.
- To add a new string: add `data-i18n="my.key"` in HTML, then `'my.key': 'الترجمة'` in `i18n.js`.
- Language is remembered in `localStorage`; `dir` switches automatically between RTL and LTR.

## Design system

Colors are CSS variables in `assets/css/style.css` (`:root`):

- Primary accent: `--peach: #E6BEA5` (+ `--peach-2`, `--peach-deep`)
- Backgrounds: `--cream: #FAF5EC`, `--cream-2`, `--paper`
- Neutrals: `--cashmere`, `--ink`, `--ink-soft`, `--line`
- Cheerful accents: `--mustard`, `--teal`, WhatsApp green `--wa`

## Deploy

Any static host works (GitHub Pages, Netlify, Vercel...). Serve over **HTTPS**
so the PWA / service worker can register. No build command is needed -
publish the repository root.
