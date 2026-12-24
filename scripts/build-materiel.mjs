// Depuis la racine du site, lancer node scripts/build-materiel.mjs.
// Identifiants techniques stables. Une famille de pièces n'est pas une variante vendable.
import { readFileSync as read, writeFileSync as write, mkdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { ico, dialogs } from './fiche-commune.mjs';
import choix from '../assets/choix-accus.js';

const json = file => JSON.parse(read(file,'utf8'));
const items = json('data/materiel.json');
const config = json('scripts/compatibilites-materiel.json');
const byId = new Map(items.map(item=>[item.id,item]));
const graph = new Map(items.map(item=>[item.id,[]]));
const esc = s => String(s??'').replace(/[<>"&]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[k]));
const safeJson = o => JSON.stringify(o).replaceAll('<','\\u003c');
const path = id => '/equipements/'+id+'/';
const exists = id => assert(byId.has(id),'Identifiant inconnu '+id);
const get = id => byId.get(id);
assert.equal(items.length,byId.size);
for (const item of items) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id),item.id);
  assert(item.nom && existsSync(item.image),item.id);
  if (item.categorie.startsWith('Box ')) assert(config.box[item.id] || config.integrees.includes(item.id),item.id);
  if (item.categorie==='Accus') assert(config.accus[item.id],item.id);
}
[config.secteur,...config.integrees,...config.aVerifier,...Object.keys(config.accus),
 ...Object.keys(config.chargeurs),...Object.keys(config.box)].forEach(exists);
for (const id of config.integrees) assert(!config.box[id]);
function pair(a,b,note,kind,reverse=note,variants) {
  exists(a); exists(b);
  assert(a!==b && !graph.get(a).some(t=>t.id===b),'Conflit '+a+' / '+b);
  if (variants) for (const v of variants) assert(get(b).variantes.some(x=>x.id===v));
  graph.get(a).push({id:b,note,kind,version:variants?.length===1?variants[0]:null});
  graph.get(b).push({id:a,note:reverse,kind:'appareils',accept:variants});
}
for(const {appareil,piece,precision,variantes,source} of config.pieces) {
  assert(source.startsWith('https://'));
  pair(appareil,piece,precision,'pieces',precision,variantes);
}
const power = 'Pour brancher le chargeur sur une prise, si nécessaire. Vérifiez la tension et le câble.';
const format = box => box.nombre===2 ? '2 accus 18650 identiques' : box.formats.length>1 ? '1 accu 21700 ou 1 accu 18650 avec adaptateur' : '1 accu 18650';
const sockets = count => count===1 ? '1 emplacement' : count+' emplacements';
const cellNote = (box,acc) => [
  box.nombre===2?'Prévoir 2 exemplaires identiques':acc.format===18650 && box.formats.length>1?'1 accu avec adaptateur':'1 accu',
  acc.recommandeA?acc.recommandeA+' A recommandés':acc.continuA+' A en continu'
].join(' · ');
for (const [id,box] of Object.entries(config.box)) {
  assert([1,2].includes(box.nombre) && box.formats.length && box.wattsMax>0);
  for (const f of box.formats) {
    for (const [other,cell] of Object.entries(config.accus)) {
      if (f!==cell.format || !choix.limite(cell) || choix.limite(cell)<(box.minimumA||0)) continue;
      pair(id,other,cellNote(box,cell),'accus',format(box)+' · Vérifiez votre puissance sur la fiche.');
    }
  }
  for (const [other,charger] of Object.entries(config.chargeurs)) {
    if (box.nombre!==charger.places || !box.formats.every(f=>charger.formats.includes(f))) continue;
    pair(id,other,sockets(charger.places)+' · '+box.formats.join(' ou '),'chargeurs',format(box));
  }
  assert(graph.get(id).some(e=>e.kind==='chargeurs'),id);
  pair(id,config.secteur,power,'secteur','Pour le chargeur externe de la box. Vérifiez son alimentation.');
}
for (const id of config.integrees) {
  pair(id,config.secteur,'Pour la recharge USB selon la notice de la box. Vérifiez la tension et le câble.','secteur','Batterie intégrée · Recharge par câble USB.');
}

const base = read('materiel.html','utf8');
const trim = s=>s.trim().replace(/[ \t]+$/gm,'');
const [common,art,wide] = [...base.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(m=>trim(m[1]));
assert(common && art && wide);
write('assets/materiel-base.css',common+'\n');
write('assets/materiel-cadre.css',art+'\n'+wide+'\n');
const header = trim(base.slice(base.indexOf('<div class="top">'),base.indexOf('<main class="material-signature"')));
const footer = trim(base.match(/<footer>[\s\S]*?<\/footer>/)[0]);
const modals = dialogs.replace('Fiche e-liquide','Fiche matériel')
  .replace('cette recette et le format sélectionné','ce matériel')
  .replace('la disponibilité d’une référence ou d’un dosage','la disponibilité ou la compatibilité d’une pièce');
const css = id => `<link rel="stylesheet" href="/assets/style.css">
<link rel="stylesheet" href="/assets/materiel-base.css?v=1">
<link rel="stylesheet" href="/assets/materiel-signature.css?v=1">
<link rel="stylesheet" href="/assets/materiel-cadre.css?v=1">
<link rel="stylesheet" href="/assets/background-stable.css?v=1" media="(max-width:980px) and (hover:none) and (pointer:coarse)">
<link rel="stylesheet" href="/assets/header-desktop.css?v=20261211-nav" media="(min-width:981px)">
<link rel="stylesheet" href="/assets/recette.css?v=20261224-2">
<link rel="stylesheet" href="/assets/materiel-fiche.css?v=${config.box[id]?2:1}">`;

function card(e) {
  const x = get(e.id);
  const target = path(x.id)+(e.version?'?version='+encodeURIComponent(e.version):'');
  const attrs = e.kind==='accus'?' data-accu="'+x.id+'"':
    e.accept?' data-accept="'+esc(e.accept.join(' '))+'"':'';
  return `<a class="material-card" href="${target}"${attrs}>
    <div class="material-img"><img src="/${esc(x.image)}" alt="" loading="lazy" decoding="async"></div>
    <div class="material-content"><div class="material-top"><div class="material-brand">${esc(x.marque)}</div></div>
    <h2>${esc(x.nom)}</h2><p>${esc(e.note)}</p><div class="card-cta"><span>Voir la fiche</span></div></div>
  </a>`;
}
const grid = edges => `<div class="gear-grid">${edges.map(card).join('\n')}</div>`;
const section = (title,edges,subtitle='',label='') => !edges.length?'':`<section class="gear-section">
  ${label?'<div class="gear-label">'+esc(label)+'</div>':''}
  <h2 class="gear-title">${esc(title)}</h2>${subtitle?'<p class="gear-intro">'+esc(subtitle)+'</p>':''}
  ${grid(edges)}
</section>`;
const pairText='Utilisez deux accus du même modèle et du même âge, toujours chargés et utilisés ensemble.';
function helper(box,edges) {
  const accus = Object.fromEntries(edges.map(({id})=>{
    const {format,continuA,recommandeA}=config.accus[id];
    return [id,{format,continuA,recommandeA}];
  }));
  const {nombre,formats,wattsMax,minimumA} = box;
  const requirements = minimumA ? ` Le fabricant demande au moins ${minimumA} A par accu.` : '';
  const fallback = edges.length
    ? 'Sélection par format. Vérifiez la puissance avant de choisir votre accu.'
    : 'Aucun accu de notre sélection ne répond aux exigences de cette box. Demandez conseil en boutique.';
  return `<div class="gear-cells">
    ${requirements?'<p class="gear-intro">'+requirements.trim()+'</p>':''}
    <div class="gear-filter" hidden>
      <label for="puissance">Ma puissance maximale <small>Facultatif</small></label>
      <div class="gear-powers">
        <span class="gear-field"><input type="number" id="puissance" min="1" max="${wattsMax}" step="any" inputmode="decimal" placeholder="Watts" aria-describedby="estimate"><strong>W</strong></span>
        ${(nombre===1?[10,20,40,60]:[20,40,60,80]).map(w=>`<button type="button" data-w="${w}" aria-pressed="false">${w} W</button>`).join('')}
        <button type="button" data-reset hidden>Tout afficher</button>
      </div>
    </div>
    <p role="status" id="estimate" aria-live="polite">${fallback}</p>
    ${grid(edges)}
    <details class="gear-method"><summary>Comment vérifier mon choix ?</summary>
      <p>En mode watts régulé, indiquez la puissance la plus élevée que vous utilisez. Respectez aussi la plage inscrite sur la résistance. Si vous augmentez la puissance, vérifiez à nouveau les accus.</p>
      <p>Le calcul divise les watts par le nombre d’accus, puis par 3 V et par 0,85. La tension de coupure et le rendement réels varient selon la box. Le filtre retient le courant continu, ou la limite recommandée si elle est plus basse.${requirements} Ce repère ne s’applique ni au bypass, ni aux modes boost ou préchauffage, ni aux mods mécaniques. Faites confirmer le modèle et la limite de décharge de chaque accu avant utilisation.</p>
    </details>
  </div>
  <script type="application/json" id="specs-accus">${safeJson({box:{nombre,formats,wattsMax,minimumA},accus})}</script>`;
}

function guide(item) {
  const id = item.id, box = config.box[id], edges = graph.get(id);
  const filter = k=>edges.filter(e=>e.kind===k);
  if (box) return `<section class="gear-essential" id="choisir" aria-labelledby="titre-accus">
    <div class="gear-label">Accus à prévoir</div>
    <h2 class="gear-title" id="titre-accus">${format(box)}</h2>
    ${box.nombre===2?'<p class="gear-intro">'+pairText+'</p>':''}
    ${helper(box,filter('accus'))}
  </section>
  ${section('Chargeur externe à '+sockets(box.nombre),filter('chargeurs'),'Un seul de ces modèles suffit si vous souhaitez recharger vos accus hors de la box.','Pour la recharge')}
  ${section('Adaptateur secteur',filter('secteur'),'','Si vous n’en avez pas déjà un')}`;
  if (config.integrees.includes(id)) return section('Recharge par USB',filter('secteur'),'Votre box intègre sa batterie. Aucun accu amovible ni chargeur d’accus à prévoir.','En option');
  if (config.accus[id]) return section('Box acceptant ce format',filter('appareils'),'Le format seul ne garantit pas la compatibilité. Ouvrez la fiche de votre box et indiquez votre puissance pour vérifier le courant nécessaire.');
  if (config.chargeurs[id] || id===config.secteur) {
    const title = id===config.secteur?'Recharge des box':'Box à '+(config.chargeurs[id].places===1?'un accu':'deux accus');
    return section(title,edges,'Vérifiez les indications de la notice du chargeur et son alimentation.');
  }
  const pieces = filter('pieces'), reverse = filter('appareils');
  let title = 'Pièces compatibles';
  if (pieces.every(e=>get(e.id).categorie==='Cartouches')) title='Cartouches compatibles';
  if (pieces.every(e=>get(e.id).categorie==='Résistances')) title='Résistances compatibles';
  const text = ['Résistances','Cartouches'].includes(item.categorie)?'Vérifiez la version exacte avant de choisir votre pièce.':'';
  return section(title,pieces)+section('Matériel compatible',reverse,text);
}
function details(item) {
  const box = config.box[item.id];
  if(box) return `<div class="gear-facts"><span>${format(box)}</span><span>${box.wattsMax} W max.</span></div>
    <p class="gear-note">${box.nombre===2?'Prévoyez une paire dédiée à cette box.':'Prévoyez un accu adapté à votre puissance.'} Pour la recharge externe, un chargeur à ${sockets(box.nombre)} suffit.</p>
    <a class="gear-jump" href="${path(item.id)}#choisir">${graph.get(item.id).some(e=>e.kind==="accus")?"Voir les accus":"Accus nécessaires"} ↓</a>`;
  const facts = item.description.split(/\s*•\s*/);
  let html = facts.length===1 ? `<p class="gear-note">${esc(facts[0])}</p>` :
    `<div class="gear-facts">${facts.map(f=>`<span>${esc(f)}</span>`).join('')}</div>`;
  if (item.variantes) html+=`<div class="gear-options" role="group" aria-label="Filtrer les appareils par version"><span>Voir les appareils pour</span>${item.variantes.map(v=>`<button type="button" data-version="${v.id}" aria-pressed="false">${esc(v.libelle)}</button>`).join('')}</div>`;
  const e=graph.get(item.id).find(e=>e.version);
  if (e) html+=`<p class="gear-note">${esc(e.note)}</p>`;
  if (config.accus[item.id] && !config.accus[item.id].exclu) html+='<p class="gear-note">Vérifiez le courant de décharge continu indiqué sur votre exemplaire. Transportez vos accus dans un étui isolant.</p>';
  if (config.integrees.includes(item.id)) html+='<p class="gear-note">Aucun accu à ajouter. La batterie se recharge par USB.</p>';
  if (item.id===config.secteur) html+='<p class="gear-note">Fiez-vous au marquage du modèle en boutique pour vérifier sa sortie USB et sa compatibilité.</p>';
  return html;
}

function page(item) {
  const id=item.id, url='https://stoom.fr'+path(id), image='https://stoom.fr/'+item.image;
  const name=esc(item.nom), brand=esc(item.marque);
  const title=name+(name.toLowerCase().includes(brand.toLowerCase())?'':' · '+brand)+' | STOOM Clermont-Ferrand';
  const desc=esc(item.nom+' — '+item.description+' · Informations et disponibilité en boutique à Clermont-Ferrand.');
  const back='/materiel.html#'+id;
  const breadcrumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:'Matériel',item:'https://stoom.fr/materiel.html'},
    {'@type':'ListItem',position:2,name:item.nom,item:url}]};
  return `<!doctype html>
<html lang="fr"><head>
<meta charset="utf-8"><base href="/"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="icon" type="image/png" href="/uploads/favicon.png">
<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}"><meta property="og:title" content="${title}">
<meta property="og:image" content="${esc(image)}"><meta property="og:description" content="${desc}">
<script type="application/ld+json">${safeJson(breadcrumb)}</script>
${css(id)}
<script src="/assets/recette.js?v=20261224-m1" defer></script>
${config.box[id] || item.variantes?`<script src="/assets/choix-accus.js?v=${config.box[id]?2:1}" defer></script>`:''}
</head><body data-page="equipement">
<a class="skip" href="${path(id)}#fiche">Aller à la fiche</a>
${header}
<main id="fiche" class="material-signature gear" data-id="${id}">
  <div class="container recipe-path"><nav aria-label="Fil d’Ariane"><a data-return-range href="${back}">Matériel</a><i aria-hidden="true">/</i><span>${name}</span></nav>
    <button class="recipe-share" data-open="share" aria-label="Partager la fiche">${ico('share')}<span>Partager</span></button>
  </div>
  <section class="hero"><div class="container">
    <div class="hero-copy">
      <div class="gear-name"><span class="badge">${brand} · ${esc(item.categorie)}</span><h1>${name}</h1></div>
      <div class="gear-info">
        ${details(item)}
        <div class="hero-actions"><a class="hero-btn primary" data-return-range href="${back}">← Retour au catalogue</a><button type="button" class="hero-btn soft" data-open="visit">Infos boutique</button></div>
        <div class="gear-stock">Disponibilité à confirmer en boutique</div>
      </div>
    </div>
    <button type="button" class="gear-photo" data-open="zoom" aria-label="Agrandir la photo de ${name}"><img id="bottle" src="/${esc(item.image)}" alt="${name} · ${brand}" fetchpriority="high"><span class="recipe-round">${ico('enlarge')}</span></button>
  </div></section>
  <div class="catalog"><div class="container">
    ${guide(item)}
    <div class="gear-end"><a data-return-range href="${back}">← Retour au catalogue</a><a href="tel:+33473273394">Un doute ? 04 73 27 33 94</a></div>
  </div></div>
</main>
${footer}
${modals}
<script src="/assets/age-check.js?v=20261211-hours-v2"></script>
</body></html>
`.replace(/[ \t]+$/gm,'');
}
for (const item of items) {
  const folder='equipements/'+item.id;
  mkdirSync(folder,{recursive:true});
  write(folder+'/index.html',page(item));
}
const sitemap=read('sitemap.xml','utf8').replace(/\s*<!-- Fiches matériel -->[\s\S]*?<!-- Fin fiches matériel -->/,'');
const urls=items.map(x=>'  <url><loc>https://stoom.fr'+path(x.id)+'</loc></url>').join('\n');
assert(sitemap.includes('  <!-- Fiches e-liquides -->'));
write('sitemap.xml',sitemap.replace('  <!-- Fiches e-liquides -->','  <!-- Fiches matériel -->\n'+urls+'\n  <!-- Fin fiches matériel -->\n  <!-- Fiches e-liquides -->'));
console.log(items.length+' fiches matériel, '+config.pieces.length+' associations de pièces, '+Object.keys(config.box).length+' box à accus.');
