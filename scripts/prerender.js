// Writes one HTML file per page. Set SITE_URL once you own a domain.
import fs from 'node:fs'
import {render,seo,biz} from '../dist-ssr/entry-server.js'
const site=(process.env.SITE_URL||'').replace(/\/$/,''),tpl=fs.readFileSync('dist/index.html','utf8')
for(const [url,[t,d]] of Object.entries(seo)){
const title=`${t} | ${biz.short}`,ld={'@context':'https://schema.org','@type':'LodgingBusiness',name:biz.name,telephone:'+91'+biz.phone,address:{'@type':'PostalAddress',streetAddress:'Opposite to GIET College, Velugubanda',addressLocality:'Rajamahendravaram',addressRegion:'Andhra Pradesh',postalCode:'533296',addressCountry:'IN'}}
const meta=`<meta name="description" content="${d}"><meta property="og:title" content="${title}"><meta property="og:description" content="${d}"><meta property="og:type" content="website">${site?`<link rel="canonical" href="${site}${url}"><meta property="og:url" content="${site}${url}">`:''}<script type="application/ld+json">${JSON.stringify(ld)}</script>`
const html=tpl.replace('<!--meta-->',meta).replace(/<title>.*<\/title>/,`<title>${title}</title>`).replace('<div id="root"></div>',`<div id="root">${render(url)}</div>`)
fs.mkdirSync('dist'+url,{recursive:true});fs.writeFileSync(`dist${url.replace(/\/$/,'')}/index.html`,html)}
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(site?`Sitemap: ${site}/sitemap.xml\n`:''))
if(site)fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(seo).map(u=>`<url><loc>${site}${u}</loc></url>`).join('')}</urlset>`)
