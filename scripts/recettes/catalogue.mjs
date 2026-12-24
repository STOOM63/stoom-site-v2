// Depuis la racine du dépôt, exécuter node scripts/build-recettes.mjs après une modification du catalogue.
import { readFileSync as read, existsSync } from 'node:fs';
const json = file => JSON.parse(read(file, 'utf8'));
const slug = name => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const modes = json('scripts/recettes/styles-images.json');
const stories = json('scripts/recettes/ambiances.json');
const groups = {addict:'Addict',classiques:'Classiques',energy:'E-Nergy',frais:'Frais',fruites:'Fruités',gourmands:'Gourmands',ivresse:'Ivresse'};
const recipes = new Map();
export const paths = {};
for (const range of json('data/home/gammes.json')) {
  const key = range.lien.slice(0,-5);
  if (['jnr','diy'].includes(key)) continue;
  const brand = ({tornadoliq:'Tornadoliq',catvengers:'Catvengers',lafabriquefrancaise:'La Fabrique Française',peps:"Pep’s",origins:"Origin’s"})[key] || range.titre;
  const files = key === 'flavourpower' ? Object.keys(groups).map(f=>'flavourpower-'+f) : [key==='leperfectmatch'?'perfectmatch':key];
  for (const file of files) for (const row of json('data/'+file+'.json')) {
    const id = file+'-'+slug(row.nom), family = groups[file.split('-')[1]]||'';
    const ml = parseInt(row.format,10), photo = decodeURIComponent(row.image);
    if (!ml || !photo.startsWith('uploads/') || photo.includes('..') || !existsSync(photo)) throw Error('Vérifier '+id);
    if (!recipes.has(id)) recipes.set(id,{key,id,brand,family,file,name:row.nom,flavors:row.saveurs,story:stories[row.nom]||'',variants:[]});
    const item = recipes.get(id);
    if (item.flavors!==row.saveurs || item.name!==row.nom || item.variants.some(v=>v.ml===ml)) throw Error('Doublon ou variante incohérente '+id);
    let nic = row.nicotine.trim().replace(/\s*mg(\/ml)?$/,' mg$1').replaceAll('/',' / ').replace('mg / ml','mg/ml');
    if (nic.startsWith('Selon')) nic='À préciser en boutique';
    const desc = row.description.trim().replace(/\s*Disponible en .+$/i,'').replace(/Ratio PG\/VG : 50\/50\./,'');
    item.variants.push({
      ml, nic, desc, photo:'/'+photo.split('/').map(encodeURIComponent).join('/'), type:modes[photo]||'white',
      versions:row.versions?.replace(/[🔥❄️]/gu,'').replace(/\s*•\s*/, ' et ').trim()||'',
      ratio:row.ratio||(row.description.includes('Ratio PG/VG : 50/50')?'50/50':''), source:row.image
    });
  }
}
export const items = [...recipes.values()];
for (const it of items) {
  it.variants.sort((a,b)=>a.ml-b.ml);
  for (const v of it.variants) {
    if (Object.hasOwn(paths,v.source)) throw Error('Image partagée entre plusieurs fiches '+v.source);
    paths[v.source]='/recettes/'+it.id+'/'+(it.variants.length>1?'?ml='+v.ml:'');
    delete v.source;
  }
}
