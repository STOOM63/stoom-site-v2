// Une fiche reprend le gabarit et les feuilles de sa page de gamme.
// Les styles intégrés sont extraits une seule fois par gamme lors du build.
import { readFileSync as read, writeFileSync as write, mkdirSync as mkdir } from 'node:fs';
import { paths } from './catalogue.mjs';
const cache = new Map();
const clean = str => str.trim().replace(/[ \t]+$/gm,'').replace(/\n{3,}/g,'\n\n');
const utf8 = file => read(file,'utf8');
const out = 'assets/recettes';
mkdir(out,{recursive:true});

export function universeFor(it) {
  const name = it.family ? it.file : it.key;
  if (cache.has(name)) return cache.get(name);
  const html = utf8(name+'.html');
  function extract(pattern) {
    const matched = html.match(pattern);
    if (!matched) throw Error('Gabarit incomplet dans '+name+'.html : '+pattern);
    return clean(matched[0]);
  }
  let n=0;
  const styles=[];
  for(const [tag] of html.split('</head>')[0].matchAll(/<style\b[^>]*>[^]*?<\/style>|<link\b[^>]*>|<script\b[^>]*src="assets\/brand-(?:worlds|mobile)\.js[^"]*"[^>]*><\/script>/gi)) {
    if(tag.startsWith('<style')) {
      const file=out+'/'+name+(n++?'-scene':'')+'.css';
      const css=clean(tag.replace(/^<style[^>]*>|<\/style>$/g,'')).replace(/url\((["']?)uploads\//g,'url($1/uploads/');
      write(file,'/* Généré depuis '+name+'.html par scripts/build-recettes.mjs */\n'+css+'\n');
      styles.push('<link rel="stylesheet" href="/'+file+'?v=20261224-2">');
    } else if(tag.includes('rel="stylesheet"')||tag.startsWith('<script')) styles.push(tag);
  }
  const header=extract(/<div class="top">[^]*?(?=<main\b)/);
  if (!header.includes('class="nav-cta"') || !header.includes('class="mobile-actions"') || !styles.some(s=>s.includes('header-desktop.css'))) throw Error('Navigation absente : '+name);
  const layout={
    header,
    styles:styles.join('\n'),
    main:extract(/<main\b[^>]*>/).replace('<main ','<main id="main" class="recette" '),
    divider:extract(/<div class="(?:scene|fantasia)-divider"[^>]*>[^]*?<\/div>/),
    footer:extract(/<footer\b[^>]*>[^]*?<\/footer>/),
    availability:extract(/<div class="available">[^]*?<\/div>/),
    rows:JSON.parse(utf8('data/'+it.file+'.json'))
  };
  if (layout.rows.some(row=>!paths[row.image])) throw Error('Vignette sans fiche : '+name);
  cache.set(name,layout);
  return layout;
}
