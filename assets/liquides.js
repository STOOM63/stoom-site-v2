/* STOOM : recherche locale des références à partir des JSON du catalogue. */
(function(){
"use strict";
const str=v=>Array.isArray(v)?v.map(str).join(" "):String(v??"");
const normalize=v=>str(v).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/(\d)(?=(?:ml|mg)\b)/g,"$1 ").replace(/[^a-z0-9]+/g," ").trim();
const tokens=v=>normalize(v).split(/\s+/).filter(Boolean);
const excluded=new Set(["jnr.html","diy.html","materiel.html","index.html","liquides.html","contact.html","economies.html"]);
const safePage=p=>typeof p==="string"&&/^[a-z0-9-]+\.html$/i.test(p)&&!excluded.has(p);
function sourcesFor(gammes){
 const map=new Map();
 for(const g of gammes){
  if(!safePage(g.lien))continue;
  const slug=g.lien.slice(0,-5),name=str(g.titre)||slug;
  if(slug==="flavourpower"){
   for(const [key,label] of [["addict","Addict"],["classiques","Classiques"],["energy","E-Nergy"],["frais","Frais"],["fruites","Fruités"],["gourmands","Gourmands"],["ivresse","Ivresse"]]){
    const p="flavourpower-"+key;
    map.set("data/"+p+".json",{file:"data/"+p+".json",page:p+".html",gamme:name+" · "+label});
   }
  }else{
   const key=slug==="leperfectmatch"?"perfectmatch":slug,file="data/"+key+".json";
   map.set(file,{file,page:g.lien,gamme:name});
  }
 }
 return [...map.values()];
}
function makeRecord(row,source){
 if(!row||typeof row.nom!=="string"||!row.nom.trim())return null;
 const name=row.nom.trim(),gamme=str(row.gamme||source.gamme),marque=str(row.marque),saveurs=str(row.saveurs),format=str(row.format),nicotine=str(row.nicotine);
 const detail=[name,saveurs,gamme,marque,format,nicotine,str(row.profil),str(row.versions),str(row.description)].join(" ");
 return {name,gamme,marque,saveurs,format,nicotine,image:str(row.image),page:source.page,source:source.file,description:str(row.description),nameKey:normalize(name),nameWords:tokens(name),flavourWords:tokens(saveurs),allWords:tokens(detail)};
}
function distinctMatch(query,words,match){
 if(query.length>words.length)return false;
 const assigned=new Array(words.length).fill(-1);
 function augment(i,seen){
  for(let j=0;j<words.length;j++){
   if(seen[j]||!match(query[i],words[j]))continue;
   seen[j]=true;
   if(assigned[j]===-1||augment(assigned[j],seen)){assigned[j]=i;return true;}
  }
  return false;
 }
 return query.every((_,i)=>augment(i,new Array(words.length).fill(false)));
}
const singular=w=>w.length>=5&&w.endsWith("s")?w.slice(0,-1):w;
const prefix=(q,w)=>q===w||(q.length>=3&&w.startsWith(q))||singular(q)===singular(w);
function distance(a,b){
 let prev=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  const next=[i];
  for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
  prev=next;
 }
 return prev[b.length];
}
function rank(r,q,qs){
 if(r.nameKey===q)return 0;
 if(r.nameKey.startsWith(q+" ")||(q.length>=3&&r.nameKey.startsWith(q)))return 1;
 if(distinctMatch(qs,r.nameWords,prefix))return 2;
 if(distinctMatch(qs,r.flavourWords,prefix))return 3;
 if(distinctMatch(qs,r.allWords,prefix))return 4;
 return -1;
}
function fuzzyName(r,qs){
 if(qs.some(w=>w.length<4)||qs.length>6)return false;
 if(qs.length>1&&!qs.some(q=>r.nameWords.some(w=>prefix(q,w))))return false;
 return distinctMatch(qs,r.nameWords,(q,w)=>prefix(q,w)||(q.length>=5&&w.length>=4&&Math.abs(q.length-w.length)<=(q.length>=6?2:1)&&distance(q,w)<=(q.length>=6?2:1)));
}
function searchRecords(records,value,order="original"){
 const q=normalize(value),qs=tokens(q);
 if(q.length<2||!qs.length||qs.length>12)return {matches:[],fuzzy:false};
 let matches=records.map(record=>({record,rank:rank(record,q,qs)})).filter(x=>x.rank>=0);
 let fuzzy=false;
 if(!matches.length){matches=records.filter(r=>fuzzyName(r,qs)).map(record=>({record,rank:5}));fuzzy=matches.length>0;}
 const compare=(a,b)=>a.record.name.localeCompare(b.record.name,"fr",{sensitivity:"base"});
 matches.sort((a,b)=>order==="az"?compare(a,b)||a.rank-b.rank:order==="za"?-compare(a,b)||a.rank-b.rank:a.rank-b.rank||compare(a,b));
 return {matches,fuzzy};
}
/* DOM */
const grid=document.getElementById("liquid-grid"),search=document.getElementById("liquid-search"),sort=document.getElementById("liquid-sort"),reset=document.getElementById("liquid-reset"),count=document.getElementById("liquid-results"),empty=document.getElementById("liquid-empty"),results=document.getElementById("liquid-product-grid"),rangeHeading=document.getElementById("liquid-range-heading"),productHeading=document.getElementById("liquid-product-heading"),status=document.getElementById("liquid-search-status"),retry=document.getElementById("liquid-search-retry"),title=document.getElementById("liquid-title");
if(!grid||!search||!sort||!reset||!count||!empty||!results||!rangeHeading||!productHeading||!status||!retry||!title)return;
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function safeImage(v){
 if(typeof v!=="string"||!/^\/?uploads\/[^?#]+$/i.test(v)||v.includes("..")||v.includes("\\"))return "";
 try{const u=new URL(v,document.baseURI);return u.origin===location.origin&&u.pathname.startsWith("/uploads/")?u.href:""}catch{return ""}
}
function picture(parent,path,w,h){
 const image=safeImage(path);
 const fallback=()=>{parent.replaceChildren(make("span","liquid-image-missing","Visuel indisponible"))};
 if(!image){fallback();return}
 const img=make("img");img.src=image;img.alt="";img.loading="lazy";img.decoding="async";img.width=w;img.height=h;img.addEventListener("error",fallback,{once:true});parent.append(img);
}
function rangeCard(item){
 if(!item||!safePage(item.lien)||typeof item.titre!=="string")return null;
 const a=make("a","liquid-card");a.href=item.lien;a.dataset.search=[item.titre,item.categorie,item.description].join(" ");
 const media=make("div","liquid-card-media");picture(media,item.image,800,450);
 const info=make("div","liquid-card-info");
 info.append(make("span","",item.categorie||"E-liquides"),make("h3","",item.titre==="La fabrique francaise"?"La Fabrique Française":item.titre));
 const action=make("span","liquid-card-action","Consulter les références ");const arrow=make("span","","→");arrow.setAttribute("aria-hidden","true");action.append(arrow);info.append(action);a.append(media,info);return a;
}
function productCard(r,rank){
 const detail=window.STOOMRecettes?.url(r);
 const a=make(detail?"a":"article","liquid-reference-card");
 if(detail)a.href=detail;
 const media=make("div","liquid-reference-media");picture(media,r.image,400,400);
 const info=make("div","liquid-reference-info");
 info.append(make("p","liquid-reference-range",r.gamme),make("h3","",r.name));
 if(r.saveurs)info.append(make("p","liquid-reference-flavours",r.saveurs));
 if(rank===4&&r.description)info.append(make("p","liquid-reference-format",r.description));
 const meta=[r.format,r.nicotine].filter(Boolean).join(" · ");
 if(meta)info.append(make("p","liquid-reference-format",meta));
 const link=make(detail?"span":"a","liquid-reference-link",detail?"Voir la fiche":"Consulter la gamme →");
 if(!detail){link.href=r.page+"#productGrid";link.setAttribute("aria-label","Consulter la gamme : "+r.gamme);}
 info.append(link);a.append(media,info);return a;
}
let cards=Array.from(grid.querySelectorAll(".liquid-card"));
let gammes=cards.map(a=>({lien:a.getAttribute("href"),titre:a.querySelector("h3")?.textContent||""})).filter(g=>safePage(g.lien));
let records=[],phase="idle",pending=null,failures=0;
function render(){
 const raw=search.value,q=normalize(raw),qs=tokens(q),active=q.length>=2;
 let ordered=cards.slice();
 if(sort.value!=="original")ordered.sort((a,b)=>{const n=a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent,"fr",{sensitivity:"base"});return sort.value==="za"?-n:n});
 let visible=0;ordered.forEach(a=>{a.hidden=active&&!qs.every(term=>tokens(a.dataset.search).some(w=>prefix(term,w)));if(!a.hidden)visible++;grid.append(a)});
 title.textContent=active?"Résultats de recherche":"Toutes les gammes";
 let matches=[],fuzzy=false;
 if(active&&records.length){const found=searchRecords(records,raw,sort.value);matches=found.matches;fuzzy=found.fuzzy}
 results.replaceChildren(...matches.map(x=>productCard(x.record,x.rank)));
 results.hidden=!active||!matches.length;productHeading.hidden=results.hidden;
 productHeading.textContent=fuzzy?"Noms proches de votre recherche":"Références correspondantes";
 grid.hidden=active&&visible===0;rangeHeading.hidden=!active||visible===0;
 if(active){
  count.textContent=matches.length+" référence"+(matches.length===1?"":"s")+" · "+visible+" gamme"+(visible===1?"":"s");
 }else{count.textContent=visible+" gamme"+(visible===1?"":"s")+" affichée"+(visible===1?"":"s")}
 empty.hidden=!active||phase!=="ready"||matches.length!==0||visible!==0;
 status.hidden=true;retry.hidden=true;
 if(q.length===1){status.textContent="Saisissez au moins deux caractères pour rechercher une référence.";status.hidden=false;}
 else if(active&&(phase==="idle"||phase==="loading")){status.textContent="Chargement des références du catalogue…";status.hidden=false;}
 else if(active&&phase==="partial"){status.textContent="Certains fichiers du catalogue n’ont pas pu être chargés. Les résultats peuvent être incomplets.";status.hidden=false;retry.hidden=false;}
 else if(active&&fuzzy){status.textContent="Aucune correspondance exacte : voici les noms les plus proches.";status.hidden=false;}
}
const rangesReady=fetch("data/home/gammes.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{
 if(!Array.isArray(data))return;
 const accepted=data.filter(item=>item&&safePage(item.lien)&&typeof item.titre==="string");
 const next=accepted.map(rangeCard).filter(Boolean);
 if(next.length){grid.replaceChildren(...next);cards=next;gammes=accepted;}
}).catch(()=>{}).finally(render);
function loadProducts(force=false){
 if(pending||(!force&&(phase==="ready"||phase==="partial")))return pending;
 phase="loading";render();
 pending=(async()=>{
  await rangesReady;
  const sources=sourcesFor(gammes),all=new Array(sources.length);
  let index=0,errors=0;
  async function worker(){
   while(index<sources.length){
    const i=index++,s=sources[i];
    try{
     const response=await fetch(s.file,{cache:"no-cache"});
     if(!response.ok)throw Error("HTTP "+response.status);
     const data=await response.json();if(!Array.isArray(data))throw Error("JSON non valide");
     all[i]=data.map(row=>makeRecord(row,s)).filter(Boolean);
    }catch{errors++;}
   }
  }
  await Promise.all(Array.from({length:Math.min(8,sources.length)},()=>worker()));
  const next=all.flat().filter(Boolean);
  if(next.length||!records.length)records=next;
  failures=errors;
  phase=errors||!sources.length?"partial":"ready";
 })().catch(()=>{phase="partial";failures=1;}).finally(()=>{pending=null;render();});
 return pending;
}
search.addEventListener("focus",()=>loadProducts());
search.addEventListener("input",()=>{if(normalize(search.value).length>=2)loadProducts();render()});
sort.addEventListener("change",render);
reset.addEventListener("click",()=>{search.value="";sort.value="original";render();search.focus()});
retry.addEventListener("click",()=>loadProducts(true));
render();
})();
