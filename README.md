# Fartana website

- `src/index.html` – page skeleton (order of sections)
- `src/sections/*.html` – one file per section
- `public/css/style.css` – custom styles
- `public/js/main.js` – interactions
- `public/images/` – photos and logo

Run `npm install`, then `npm run preview`.
Deploy on Cloudflare Workers: build `npm run build`, deploy `npx wrangler deploy`.
