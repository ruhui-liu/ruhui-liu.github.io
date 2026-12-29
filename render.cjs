
/* Run with Node.js from the repository root to regenerate the English and Chinese pages. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const write = (filename, contents)=>fs.writeFileSync(path.join(__dirname,filename),contents.replace(/\r\n/g,'\n'),'utf8');
const read = filename=>fs.readFileSync(path.join(__dirname,filename));
require('./data.js');
require('./figures.js');
const { pathFor,pathOf,locationFor,pageFor,languageTag,safe,emblem }=require('./app.js');
const stamp=createHash('sha256');
for(const file of ['data.js','figures.js','app.js','styles.css'])stamp.update(read(file));
const rev=stamp.digest('hex').slice(0,10);
const root=locationFor('home',false);
const urls=[];
const lastmod=globalThis.CV_DATA.profile.updated;
const published=globalThis.CV_DATA.publications.filter(p=>p.status==='published');
write('Ruhui_Liu_Publications.bib',published.map(p=>globalThis.EDITION_DATA.bibliography[p.id].bibtex).join('\n\n')+'\n');
write('favicon.svg',emblem().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replaceAll('currentColor','#a33c23').replace('width="37" height="37"','width="44" height="44"').replace('viewBox="0 0 40 40">','viewBox="-3 -3 46 46"><rect x="-3" y="-3" width="46" height="46" rx="4" fill="#faf8f1"/>')+'\n');
for(const route of Object.keys(pathOf)){
 for(const cn of [false,true]){
  const {title,desc,structured,html}=pageFor(route,cn);
  const url=locationFor(route,cn);
  const alternates=['en','zh-CN','x-default'].map(lang=>[lang,locationFor(route,lang==='zh-CN')]);
  const linkTags=alternates.map(([lang,path])=>`<link rel="alternate" hreflang="${lang}" href="${path}">`).join('\n  ');
  const home=route==='home';
  const page=`<!doctype html>
<html lang="${languageTag(cn)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${safe(title)}</title>
  <meta name="description" content="${safe(desc)}">
  <meta name="theme-color" content="#faf8f1">
  <link rel="canonical" href="${url}">
  ${linkTags}
  <meta property="og:title" content="${safe(title)}">
  <meta property="og:description" content="${safe(desc)}">
  <meta property="og:type" content="${route.startsWith('project-')?'article':'website'}">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${cn?'zh_CN':'en_US'}">
  <meta property="og:image" content="${root}assets/ruhui-research.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${cn?'刘汝晖的存储器电路研究与平面芯片示意图':'Ruhui Liu’s research on memory circuits, with an illustration of a planar chip'}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="favicon.svg?v=${rev}" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css?v=${rev}">
  <script type="application/ld+json">${JSON.stringify(structured).replace(/</g,'\\u003c')}</script>
  <script defer src="data.js?v=${rev}"></script>
  <script defer src="app.js?v=${rev}"></script>
  <noscript><style>.rs-bar,.lib-copy,.lib-filters,.lib-kinds,[data-top],#menu-trigger,.rs-enlarge,[data-js-only],.bench-choices{display:none!important}.story .rs-art,.plate-fig figcaption button{cursor:default}.benchmark .bench-results::before{content:"OutlierCIM"}.benchmark .bench-results{flex-wrap:wrap}.plate-fig [data-region]{cursor:default!important}@media(max-width:820px){.b .mast .bar{flex-wrap:wrap;height:auto;padding-top:16px}.b #site-nav{position:static;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;padding:5px 0;width:100%;order:3;border:0;gap:16px;box-shadow:none}.b #site-nav a{border:0;font-size:14px}}</style></noscript>
</head>
<body class="b ${home?'landing':'internal'}" data-page="${route}">
  ${html}
</body>
</html>
`;
  write(pathFor(route,cn),page);
  urls.push(`<url><loc>${url}</loc><lastmod>${lastmod}</lastmod>${alternates.map(([lang,path])=>`<xhtml:link rel="alternate" hreflang="${lang}" href="${path}" />`).join('')}</url>`);
 }
}
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  '+urls.join('\n  ')+'\n</urlset>\n');
console.log(`Rendered ${urls.length} pages. ${published.length} published works. Revision ${rev}.`);
