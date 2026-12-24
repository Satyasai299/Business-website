# Deeksha Sri Premium Women's Hostel website
Needs Node.js 20 or newer.

    npm install
    npm run dev       # open the printed address
    npm run build     # production site in dist/

## Update content
- Photos: copy into src/assets/photos/<category>/. Resize to about 1600px wide first. Files are shown in name order (01.jpg, 02.jpg).
- Prices, phone, address, facilities, FAQs, page descriptions: src/data/business.js. Some text also lives in src/pages/index.jsx.
- Rules, menu, timings: add to src/pages/index.jsx once confirmed.

## Deploy
Netlify or Vercel: import the project, build command `npm run build`, publish folder `dist`.

## Domain
Buy one from any registrar, add it in the host's domain settings and copy the DNS records shown.
Then set the environment variable SITE_URL=https://yourdomain and rebuild (adds canonical links and sitemap).
Finally add the site to Google Search Console and your Google Business Profile.
