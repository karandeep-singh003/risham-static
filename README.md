# Risham.in — website

Static website (HTML + CSS + JS). No build step, no database. Host it free on Netlify, GitHub Pages or any hosting — just upload this whole folder.

## Preview on your Mac
Double-click `preview.command` (opens http://127.0.0.1:8080). Close the Terminal window to stop.

## Before going live — must change
1. **WhatsApp number** — `assets/js/config.js` → `whatsapp: "91XXXXXXXXXX"` (country code, no `+`, no spaces). While it is empty, WhatsApp opens and asks the customer to pick a contact.
2. **Photos** — every photo here is a free stock photo from Unsplash used as a placeholder. Replace them with the shop's own photos.
3. **Suits, names, prices, fabrics** — all demo content in `assets/js/catalog.js`. Replace with the real catalogue.
4. **Claims** — announcements, "stitching on request", size range etc. in `config.js` are assumptions. Confirm each with the client.

## Add or change a suit
1. Put the photo in `assets/images/<category>/` (resize first: about 1000 px wide, under 300 KB).
   On Mac: `sips --resampleWidth 1000 -s formatOptions 75 photo.jpg`
2. In `assets/js/catalog.js`, copy one product block and edit it. `id` must be unique. The first photo in `images` is the main one.
3. **Face rule:** use photos where the model's face is visible. If a card crops the face, add the photo under `focus` at the bottom of `catalog.js`, e.g. `"punjabi/new-1.jpg": "50% 0%"` (0% = show the top of the photo, 100% = the bottom).

## Add a product type
Add a block under `categories` in `catalog.js` (`id`, `name`, `short`, `origin`, `tagline`, `desc`, `cover`, `tile`). `cover` and `tile` must be photos with the face visible — they appear on the home page, menu and collection banner.

## Files
- `index.html` — home · `collection.html` — listing · `product.html` — single suit
- `assets/js/config.js` — shop settings · `assets/js/catalog.js` — categories, suits, photo focus
- `assets/css/style.css` — colours and fonts are at the top in `:root`
