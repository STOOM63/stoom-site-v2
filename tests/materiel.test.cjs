// node --test tests/materiel.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {filtrer,limite} = require('../assets/choix-accus.js');
const catalogue = require('../data/materiel.json');
const {box,accus,integrees,chargeurs,secteur} = require('../scripts/compatibilites-materiel.json');
const simple = box['aegis-solo-3-geekvape'];
const double = box['aegis-legend-3-geekvape'];
const mpv = 'accu-18650-mpv-4000-mah';
const html = id => fs.readFileSync(__dirname+'/../equipements/'+id+'/index.html','utf8');
test('Comparaison au courant continu et exclusion des fiches incomplètes',()=>{
  assert.equal(limite(accus[mpv]),9);
  assert.equal(accus[mpv].pointeA,18);
  assert.equal(limite({pointeA:40}),0);
  assert.equal(limite({continuA:30,exclu:true}),0);
  assert.equal(limite({continuA:20,recommandeA:10}),10);
  assert(filtrer(simple,accus,20).choix.includes(mpv));
  assert(!filtrer(simple,accus,23).choix.includes(mpv));
  assert(filtrer(double,accus,40).choix.includes(mpv));
  assert(!filtrer(double,accus,46).choix.includes(mpv));
  assert.equal(filtrer(box['gen-200-vaporesso'],accus,15).choix.length,0);
  for(const watts of [0,-5,101,NaN,Infinity,'20',null])assert.equal(filtrer(simple,accus,watts),null);
});
test('Formats, nombre de logements, chargeur et secteur sur chaque box',()=>{
  for (const [id,b] of Object.entries(box)) {
    const page=html(id);
    assert(page.includes('/equipements/'+secteur+'/'));
    for (const [key,c] of Object.entries(chargeurs)) {
      assert.equal(page.includes('/equipements/'+key+'/'),c.places===b.nombre && b.formats.every(f=>c.formats.includes(f)));
    }
    const model = JSON.parse(page.match(/id="specs-accus">([^<]+)<\/script>/)[1]);
    for(let w=1;w<=b.wattsMax;w++) {
      const expected=filtrer(b,accus,w);
      const actual=filtrer(model.box,model.accus,w);
      assert.deepEqual(actual.choix.sort(),expected.choix.sort());
      for(const key of actual.choix) {
        const cell = accus[key];
        assert(!cell.exclu && b.formats.includes(cell.format));
        assert(limite(cell) >= actual.courant && actual.courant >= (b.minimumA||0));
        assert(page.includes('data-accu="'+key+'"'));
      }
    }
  }
  for(const id of integrees) {
    const page=html(id);
    assert(!page.includes('specs-accus') && !page.includes('/equipements/chargeur-'));
    assert(page.includes('/equipements/'+secteur+'/'));
  }
});
test('Accus visibles dès l’ouverture avant les chargeurs, puis filtrage facultatif',()=>{
  const vm = require('node:vm');
  const source = fs.readFileSync(__dirname+'/../assets/choix-accus.js','utf8');
  for(const [id,b] of Object.entries(box)) {
    const page=html(id);
    const section=page.match(/<section [^>]*id="choisir"[^>]*>[\s\S]*?<\/section>/)[0];
    assert(page.indexOf(section)<page.indexOf('Chargeur externe à '));
    const firstPart=section.split('<details')[0];
    const links=[...firstPart.matchAll(/<a [^>]*data-accu="([^"]+)"[^>]*>/g)];
    const expected=Object.keys(accus).filter(k=>b.formats.includes(accus[k].format) &&
      limite(accus[k])>0 && limite(accus[k])>=(b.minimumA||0));
    assert.deepEqual(links.map(m=>m[1]).sort(),expected.sort());
    if(!expected.length) assert.match(firstPart,/Aucun accu de notre sélection/);
    for (const [link] of links) assert(!link.includes('hidden'));
    const cards=links.map(m=>({dataset:{accu:m[1]},hidden:false}));
    const visible=()=>cards.filter(c=>!c.hidden).map(c=>c.dataset.accu).sort();
    const on={};
    const bind=(event,fn)=>{on[event]=fn};
    const field={value:'',get valueAsNumber(){return Number(this.value)},validity:{badInput:false},addEventListener:bind,focus(){}};
    const reset={addEventListener:bind};
    const elements={'input':field,'[data-reset]':reset,'.gear-filter':{hidden:true},'[role="status"]':{textContent:'initial'}};
    const wrapper={querySelector:s=>elements[s],querySelectorAll:s=>s==='[data-accu]'?cards:[]};
    const spec={textContent:page.match(/id="specs-accus">([^<]+)<\/script>/)[1]};
    const document={getElementById:name=>name==='choisir'?wrapper:spec,querySelectorAll:()=>[]};
    vm.runInNewContext(source,{document,window:{addEventListener:bind}});
    on.pageshow();
    assert.deepEqual(visible(),expected);
    field.value='60';
    on.input();
    assert.deepEqual(visible(),filtrer(b,accus,60).choix.sort());
    assert(!reset.hidden);
    on.click();
    assert.deepEqual(visible(),expected);
    assert(reset.hidden);
    field.value='999';
    on.input();
    assert.deepEqual(visible(),[]);
    field.value='';
    on.input();
    assert.deepEqual(visible(),expected);
  }
});
test('Accès direct, retours, relations et variantes',()=>{
  const keys=new Set(catalogue.map(x=>x.id));
  const map=fs.readFileSync(__dirname+'/../sitemap.xml','utf8');
  assert.equal(keys.size,catalogue.length);
  for (const id of keys) {
    const page = html(id);
    assert(map.includes('<loc>https://stoom.fr/equipements/'+id+'/</loc>'));
    assert(page.includes('data-return-range href="/materiel.html#'+id+'"'));
    for (const [,other] of page.matchAll(/<a [^>]*href="\/equipements\/([a-z0-9-]+)\//g)) {
      assert(keys.has(other));
      if(other!==id)assert(html(other).includes('href="/equipements/'+id+'/'));
    }
  }
  assert(html('magnum-nano-aspire').includes('cartouches-magnum-aspire/?version=magnum-040'));
  assert(!html('magnum-nano-aspire').includes('?version=magnum-025'));
  assert(html('kit-vast-vaporesso').includes('/equipements/cartouches-vast-vaporesso-x2/'));
});
