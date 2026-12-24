// Refaire les fiches statiques, les liens des vignettes et le sitemap depuis la racine du site.
// node scripts/build-recettes.mjs
import { universeFor } from './recettes/univers.mjs';
import {items,paths} from './recettes/catalogue.mjs';
import {readFileSync as read, writeFileSync as write, mkdirSync as mkdir} from 'node:fs';
const esc=s=>String(s??'').replace(/[<>"&]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[k]));
const worlds=JSON.parse(read('scripts/recettes/ambiances-gammes.json'));
const symbols={
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m7.7 10.6 7.6-4.2m-7.6 7 7.6 4.2"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>',
 enlarge:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 phone:'<path d="M6 3H4Q2 3 2 5c1 10 7 16 17 17q2 0 2-2v-3l-5-2-2 2c-4-1-6-4-7-7l2-2-2-5Z"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>'
};
const ico=k=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[k]}</svg>`;
const href=i=>'/recettes/'+i.id+'/';

const brandUrl=i=>'/'+i.key+'.html';
const rangeUrl=i=>i.family?'/'+i.file+'.html':brandUrl(i);
const closer=`<button type="button" class="recipe-round close" aria-label="Fermer" data-dismiss>${ico('close')}</button>`;
const dialogs=`<dialog id="visit" class="drawer">${closer}<img src="/uploads/interieur-magasin-index.webp" alt="Intérieur de la boutique STOOM" loading="lazy"><div class="pad">
<div class="kicker">La boutique</div><h2>STOOM<br>Clermont-Ferrand</h2>
<p>109 B avenue Édouard Michelin<br>63100 Clermont-Ferrand</p>
<p>Du lundi au samedi, de 9 h à 19 h sans interruption. Fermé le dimanche.</p>
<p class="notice">Pour vérifier la disponibilité d’une référence ou d’un dosage, contactez la boutique avant votre visite.</p>
<a class="cta" href="tel:+33473273394">${ico('phone')}04 73 27 33 94</a><a class="outline" href="/contact.html">Accès et itinéraire</a></div></dialog>
<dialog id="share" class="drawer">${closer}<div class="pad"><div class="kicker">Fiche e-liquide</div><h2>Partager la fiche</h2><p>Copiez le lien pour retrouver cette recette et le format sélectionné.</p>
<input id="address" aria-label="Lien de la fiche" readonly><button class="cta" id="copy">${ico('copy')}Copier le lien</button><p role="status" id="copied"></p></div></dialog>
<dialog id="zoom">${closer}<img id="large" alt=""></dialog>`;
function render(it, main, layout) {
 const url='https://stoom.fr'+href(it);
 const normalized = s => s.toLowerCase().replaceAll("’","'");
 const hasBrand = normalized(it.name).includes(normalized(it.brand));
 const title=it.name+(hasBrand?'':' · '+it.brand)+' | STOOM Clermont-Ferrand';
 const desc=it.name+(hasBrand?'':(/^[aeiouyéè]/i.test(it.brand)?' d’':' de ')+it.brand)+' — '+it.flavors+'. '+it.variants.map(o=>o.ml+' ml').join(' / ')+'. Informations et formats chez STOOM Clermont-Ferrand.';
 const path=[['E-liquides','/liquides.html'],[it.brand,brandUrl(it)]];
 if (it.family) path.push([it.family,rangeUrl(it)]);
 path.push([it.name,href(it)]);
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:path.map(([name,link],i)=>({'@type':'ListItem',position:i+1,name,item:'https://stoom.fr'+link}))};
 return `<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><base href="/">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#06131e">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="STOOM Clermont-Ferrand">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://stoom.fr${it.variants[0].photo}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/uploads/favicon.png">
<link rel="preload" href="/assets/fonts/InterDisplay-Bold.woff2" as="font" type="font/woff2" crossorigin>
${layout.styles}
<link rel="stylesheet" href="/assets/recette.css?v=20261224-2">
<script type="application/ld+json">${JSON.stringify(crumbs).replaceAll('<','\\u003c')}</script>
<script defer src="/assets/recette.js?v=20261224-3"></script>
</head>
<body data-page="recette">
<a href="${href(it)}#main" class="skip">Accéder au contenu</a>
${layout.header}
${main}
${layout.footer}
${dialogs}
<script src="/assets/age-check.js?v=20261211-hours-v2"></script>
</body></html>`;
}

// Respecter le balisage, les mentions et les attributs de la vignette du catalogue.
function card(row,layout,it){
 const attrs=[row.format, row.nicotine, it.key==='alkimiya'&&row.ratio?'PG/VG '+row.ratio:'', row.versions];
 const tags=attrs.filter(Boolean).map(tag=>`<span class="tag-mini">${esc(tag)}</span>`).join('');
 return `<a class="product-card" href="${paths[row.image]}" aria-label="Voir la fiche ${esc(row.nom)} · ${esc(row.format)}">
  <div class="product-image-wrap"><img class="product-image" src="${esc(row.image)}" alt="${esc(row.nom)}" loading="lazy" decoding="async"></div>
  <div class="product-content">
   <h2>${esc(row.nom)}</h2>
   <p class="product-flavour"><strong>Saveurs</strong>${it.family?' · ':'<br>'}${esc(row.saveurs)}</p>
   <p class="product-description">${esc(row.description)}</p>
   <div class="product-tags">${tags}</div>
   ${layout.availability}
  </div>
 </a>`;
}
const sum=(title,content)=>`<div><dt>${title}</dt><dd>${content}</dd></div>`;
function makePage(it){
 const v=it.variants[0], layout=universeFor(it);
 const others=layout.rows.filter(row=>row.nom!==it.name).sort((a,b)=>a.nom.localeCompare(b.nom,'fr'));
 // Afficher une seule carte par recette liée. Garder la photo et le lien du format affiché.
 const related=others.filter((row,i)=>i===0||row.nom!==others[i-1].nom).slice(0,5);
 const format=it.variants.length===1?v.ml+' ml':`<div class="choice" role="group" aria-label="Choisir le format">${it.variants.map((o,j)=>`<button type="button" data-ml="${o.ml}" aria-pressed="${j===0}">${o.ml} ml</button>`).join('')}</div>`;
 const notes=it.flavors.trim().split(/,\s*/).filter(Boolean).map(s=>s[0].toLocaleUpperCase('fr')+s.slice(1)).join(' · ');
 const story=it.story||worlds[it.key];
 const label=esc(it.family||it.brand);
 const app=`${layout.main}
 <section class="brand-hero" aria-labelledby="name">
  <div class="container recipe-path">
   <nav aria-label="Fil d’Ariane"><a class="return" href="/liquides.html">E-liquides</a><i>/</i><a href="${brandUrl(it)}">${esc(it.brand)}</a>${it.family?`<i class="crumb-family">/</i><a class="crumb-family" href="${rangeUrl(it)}">${label}</a>`:''}<i>/</i><span aria-current="page">${esc(it.name)}</span></nav>
   <button type="button" class="recipe-share" data-open="share" aria-label="Partager la fiche">${ico('share')}<span>Partager</span></button>
  </div>
  <div class="container brand-hero-grid">
   <div class="brand-copy">
    <a class="eyebrow" href="${rangeUrl(it)}">${esc(it.brand)}${it.family?' · '+label:''}</a>
    <h1 id="name">${esc(it.name.trim())}</h1>
    <div class="recipe-notes">${esc(notes)}</div>
    <div class="recipe-copy"><p>${story?`<strong>${esc(story)}</strong><br>`:''}<span id="description">${esc(v.desc||it.flavors)}</span></p></div>
    <dl class="recipe-specs">${sum('Format',format)}${sum('Nicotine',`<span id="nic" aria-live="polite">${esc(v.nic)}</span>`)}${v.ratio?sum('PG / VG',esc(v.ratio)):''}${v.versions?sum('Versions',esc(v.versions)):''}</dl>
    <div class="brand-actions">
     <button type="button" class="btn btn-primary" data-open="visit">${ico('pin')}Infos boutique</button>
     <a class="btn btn-soft" data-return-range href="${rangeUrl(it)}">${it.family?'Retour à la famille '+label:'Voir la gamme'}</a>
    </div>
   </div>
   <aside class="brand-visual stoom-immersive recipe-visual" aria-label="Photo du produit">
    <div class="photo ${v.type}" id="photo"><img id="bottle" src="${v.photo}" width="800" height="800" alt="${esc(it.name)} · ${v.ml} ml" fetchpriority="high" decoding="async"></div>
    <button class="recipe-round expand" type="button" aria-label="Agrandir la photo" data-open="zoom">${ico('enlarge')}</button>
   </aside>
  </div>
 </section>
 ${layout.divider}
 <section class="section" id="catalogue">
  <div class="container">
   <div class="section-heading">
    <h2>${it.family?'Dans la même <span>famille</span>':'Dans la même <span>gamme</span>'}</h2>
    <p>Formats et dosages indicatifs. Disponibilité à confirmer en boutique.</p>
   </div>
   <div class="product-grid">${related.map(row=>card(row,layout,it)).join('\n')}</div>
   <div class="brand-actions recipe-all"><a class="btn btn-soft" data-return-range href="${rangeUrl(it)}">${it.family?'Toute la famille':'Toute la gamme'} ${label}</a></div>
  </div>
 </section>
 <script type="application/json" id="variants">${JSON.stringify(it.variants).replaceAll('<','\\u003c')}</script>
 </main>`;
 return render(it,app,layout);
}
// Les 241 adresses sont générées avec le même index que celui des vignettes.
for (const it of items) {
  const dir='recettes/'+it.id+'/';
  mkdir(dir,{recursive:true});
  write(dir+'index.html',makePage(it)+'\n');
}
write('assets/recettes-liens.js',read('scripts/recettes/liens.js','utf8').replace('__RECETTES__',JSON.stringify(paths,null,2)));
const sitemap=read('sitemap.xml','utf8').replace(/\s*<!-- Fiches e-liquides -->[\s\S]*?<!-- Fin fiches e-liquides -->/,'');
const urls=items.map(it=>'  <url><loc>https://stoom.fr'+href(it)+'</loc></url>').join('\n');
write('sitemap.xml',sitemap.replace(/\s*<\/urlset>/,'\n  <!-- Fiches e-liquides -->\n'+urls+'\n  <!-- Fin fiches e-liquides -->\n</urlset>'));
console.log(items.length+' fiches et '+Object.keys(paths).length+' formats.');
