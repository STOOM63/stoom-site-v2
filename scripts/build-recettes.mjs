// Refaire les fiches statiques, les liens des vignettes et le sitemap depuis la racine du site.
// node scripts/build-recettes.mjs
import {items,paths} from './recettes/catalogue.mjs';
import {readFileSync as read, writeFileSync as write, mkdirSync as mkdir} from 'node:fs';
const esc=s=>String(s??'').replace(/[<>"&]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[k]));
const worlds=JSON.parse(read('scripts/recettes/ambiances-gammes.json'));
const symbols={
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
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
const linkLogo=`<a class="brand logo stoom-new-logo" href="/" aria-label="STOOM · Accueil"><img class="stoom-brand-image" width="112" height="48" src="/uploads/stoom-logo-anime.svg" alt="STOOM Clermont-Ferrand"></a>`;
const nav=`<a href="liquides.html" class="current active">E-liquides</a><a href="/materiel.html">Matériel</a><a href="/puffs-rechargeables.html">Puffs rechargeables</a><a href="/diy.html">DIY</a>`;
const closer=`<button type="button" class="round close" aria-label="Fermer" data-dismiss>${ico('close')}</button>`;
const header=`
<div class="legal">Produits de vapotage réservés aux majeurs <span>·</span> Pas de vente en ligne</div>
<header><div class="wrap top nav">${linkLogo}<nav aria-label="Navigation principale">${nav}</nav>
<div class="quick"><a href="/liquides.html#liquid-search" class="icon" aria-label="Rechercher un e-liquide">${ico('search')}</a>
<button class="store" aria-label="La boutique" data-open="visit">${ico('pin')}<span>La boutique</span></button>
</div></div></header>`;
const footer=`<footer><div class="wrap foot">${linkLogo}<div><b>STOOM Clermont-Ferrand</b><div>109 B avenue Édouard Michelin · 63100 Clermont-Ferrand</div></div>
<div class="links"><a href="/mentions-legales.html">Mentions légales</a><button data-open="visit">Accès et horaires</button></div></div></footer>
<dialog id="visit" class="drawer">${closer}<img src="/uploads/interieur-magasin-index.webp" alt="Intérieur de la boutique STOOM" loading="lazy"><div class="pad">
<div class="kicker">La boutique</div><h2>STOOM<br>Clermont-Ferrand</h2>
<p>109 B avenue Édouard Michelin<br>63100 Clermont-Ferrand</p>
<p>Du lundi au samedi, de 9 h à 19 h sans interruption. Fermé le dimanche.</p>
<p class="notice">Pour vérifier la disponibilité d’une référence ou d’un dosage, contactez la boutique avant votre visite.</p>
<a class="cta" href="tel:+33473273394">${ico('phone')}04 73 27 33 94</a><a class="outline" href="/contact.html">Accès et itinéraire</a></div></dialog>
<dialog id="share" class="drawer">${closer}<div class="pad"><div class="kicker">Fiche e-liquide</div><h2>Partager la fiche</h2><p>Copiez le lien pour retrouver cette recette et le format sélectionné.</p>
<input id="address" aria-label="Lien de la fiche" readonly><button class="cta" id="copy">${ico('copy')}Copier le lien</button><p role="status" id="copied"></p></div></dialog>
<dialog id="zoom">${closer}<img id="large" alt=""></dialog>`;
function render(it, main) {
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
<link rel="stylesheet" href="/assets/recette.css?v=20261224">
<script type="application/ld+json">${JSON.stringify(crumbs).replaceAll('<','\\u003c')}</script>
<script defer src="/assets/recette.js?v=20261224"></script>
</head>
<body data-page="recette">
<a href="${href(it)}#main" class="skip">Accéder au contenu</a>
${header}
${main}
${footer}
<script src="/assets/age-check.js?v=20261211-hours-v2"></script>
</body></html>`;
}

function card(it){
 const v=it.variants[0],sizes=it.variants.map(o=>o.ml);
 return `<a class="card" href="${href(it)}"><div class="thumb ${v.type}"><img width="480" height="480" src="${v.photo}" loading="lazy" decoding="async" alt=""></div><div class="cardinfo"><div class="metaline"><span>${esc(it.brand)}</span><span class="size">${sizes.join(' / ')} ml</span></div><h3>${esc(it.name)}</h3><p>${esc(it.flavors)}</p></div></a>`;
}
const signals={sixvape:'#ffb7ce',flavourpower:'#ddea9b',tornadoliq:'#9de0ff',catvengers:'#ffc4a0',kungfruits:'#ffbcbb',peps:'#f5c2c7',neonlabs:'#a2f6d2',petitnuage:'#c6deff'};
const sum=(title,content,cl='')=>`<div class="stat ${cl}"><dt>${title}</dt><dd>${content}</dd></div>`;
function makePage(it){
 const v=it.variants[0], same=items.filter(a=>a.file===it.file&&a.id!==it.id);
 let n=it.name.trim(), space=n.lastIndexOf(' ');
 let title=space>0&&n.length<=23?esc(n.slice(0,space))+' <em>'+esc(n.slice(space+1))+'</em>':esc(n);
 let format=it.variants.length===1?v.ml+' ml':`<div class="choice" role="group" aria-label="Choisir le format">${it.variants.map((o,j)=>`<button data-ml="${o.ml}" aria-pressed="${j===0}">${o.ml} ml</button>`).join('')}</div>`;
 const notes=it.flavors.trim().split(/,\s*/).map(s=>s.trim()).filter(Boolean).map(s=>s[0].toLocaleUpperCase('fr')+s.slice(1));
 const desc=it.story||worlds[it.key];
 let theme='--back:url(/uploads/'+it.key+'-background.webp);--accent:'+(signals[it.key]||'#f4d8ac');
 const app=`<main id="main" style="${theme}">
 <div class="wrap bread"><nav aria-label="Fil d’Ariane"><a class="return" href="/liquides.html">E-liquides</a><i>/</i><a href="${brandUrl(it)}">${esc(it.brand)}</a>${it.family?`<i class="crumb-family">/</i><a class="crumb-family" href="${rangeUrl(it)}">${esc(it.family)}</a>`:''}<i>/</i><span aria-current="page">${esc(it.name)}</span></nav>
 <button class="share" data-open="share" aria-label="Partager la fiche">${ico('share')}<span>Partager</span></button></div>
 <section class="wrap hero" aria-labelledby="name">
 <div class="photo ${v.type}" id="photo"><img id="bottle" src="${v.photo}" width="800" height="800" alt="${esc(it.name)} · ${v.ml} ml" fetchpriority="high"><button class="round expand" aria-label="Agrandir la photo" data-open="zoom">${ico('enlarge')}</button></div>
 <div class="copy">
 <a href="${brandUrl(it)}" class="kicker">${esc(it.brand)}${it.family?' · '+esc(it.family):''}</a>
 <h1 id="name" class="${n.length>32?'xxl':n.length>19?'xl':n.length>11?'long':''}">${title}</h1>
 <div class="flavours">${notes.map(t=>'<span>'+esc(t)+'</span>').join('')}</div>
 ${desc?`<p class="story">${esc(desc)}</p>`:''}
 <dl>${sum('Format',format)}${sum('Nicotine',`<span id="nic" aria-live="polite">${esc(v.nic)}</span>`)}${v.ratio?sum('PG / VG',esc(v.ratio)):''}${v.versions?sum('Versions',esc(v.versions)):''}</dl>
 <div class="actions"><button class="cta" data-open="visit">${ico('pin')}Infos boutique</button>
 <a class="textlink" href="${rangeUrl(it)}">${ico('grid')}${it.family?'Retour à la famille '+esc(it.family):'Voir la gamme'}</a></div>
 </div>
 </section>
 <div class="wrap more"><div class="sectionline"><h2>${it.family?'Dans la même collection':'Dans la même gamme'}</h2><a href="${rangeUrl(it)}">Tout voir <span>(${same.length+1})</span></a></div>
 <div class="cards">${same.slice(0,5).map(card).join('')}</div></div>
 <div class="wrap info"><div><p class="kicker">${esc(it.brand)}</p><h2>La recette</h2></div>
 <div><p id="description">${esc(v.desc||it.flavors)}</p><p class="muted">Les formats et dosages présentés sont indicatifs. Disponibilité à confirmer en boutique.</p></div></div>
 <script type="application/json" id="variants">${JSON.stringify(it.variants).replaceAll('<','\\u003c')}</script>
 </main>`;
 return render(it,app);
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
