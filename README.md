# Your Lawn Care Co. (Lite): free one-page lawn care website template

A free, fast, mobile-first one-page website for a lawn care or home service business. Plain HTML, CSS and a little
JavaScript. No build step, no accounts, no tracking. MIT licensed.

You get: photo hero with quick-quote box, trust strip, three services, a "why us" section, a call-to-action band,
and pinned Call and Quote buttons on phones.

Placeholder images are included — replace them with your own photos (same file names and sizes) before launch. The live demo uses example photos that are not included in the download.

**Want more?** The $29 full version has Home, Services, Gallery, Contact and Privacy pages, a photo gallery with
lightbox, service area, sample reviews, FAQ, a full quote form and a 404 page. It also includes a no-code setup page
(type in your info, add photos, and download your finished site) and a step-by-step go-live guide:
**https://templates.pewterpixel.com/lawn/**

## Use it
1. Double-click `index.html` to preview it.
2. Open `js/site-config.js` and enter your business name, phone, email, city and form setup. Save and refresh.
3. Open `css/style.css` and change the colors and fonts in the first block (**EDIT COLORS AND FONTS**).
4. Replace the placeholder images in `img/` with your own photos (same file names and sizes). Hero: `hero-wide.webp`
   (1280 × 720) and `hero-portrait-720.webp` (720 × 960). Section photo: `mowing.webp` (1152 × 864). Social preview:
   `og.jpg` (exactly 1200 × 630).
5. In `index.html`, edit the headings and service text. Find and replace `Your Lawn Care Co.`, `Anytown`, `ST`,
   `(555) 123-4567`, `+15551234567`, `hello@example.com` and `https://example.com` in all files so the page title,
   description and social tags are right too. Update the `alt` text on each photo to describe your image.
6. Upload the **contents** of this folder to any static host (Netlify drop, GitHub Pages, or your web host's `public_html`).

## Quote form
Leave `formEndpoint` in `js/site-config.js` alone and the form opens the visitor's email app with the quote filled in.
For a better setup, make a free Formspree form (https://formspree.io) and paste its URL (like
`https://formspree.io/f/abcdwxyz`) into `formEndpoint`. A hidden spam trap is already included.
If you collect personal details from visitors, add a privacy policy page.

## Credits
See `CREDITS.md`. License: MIT, see `LICENSE`.
