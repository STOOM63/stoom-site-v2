(function(){
"use strict";
const grid=document.getElementById("liquid-grid"),search=document.getElementById("liquid-search"),sort=document.getElementById("liquid-sort"),reset=document.getElementById("liquid-reset"),count=document.getElementById("liquid-results"),empty=document.getElementById("liquid-empty");
if(!grid||!search||!sort||!reset||!count||!empty)return;
const normalize=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const excluded=new Set(["jnr.html","diy.html","materiel.html","index.html","liquides.html","contact.html","economies.html"]);
let cards=Array.from(grid.querySelectorAll(".liquid-card"));
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function card(item){
 if(!item||typeof item.lien!=="string"||!(/^[a-z0-9-]+\.html$/i.test(item.lien))||excluded.has(item.lien)||typeof item.image!=="string"||!/^uploads\/[\w% .()\/-]+\.(?:webp|png|jpe?g)$/i.test(item.image)||item.image.includes("..")||typeof item.titre!=="string")return null;
 const a=make("a","liquid-card");a.href=item.lien;a.dataset.search=[item.titre,item.categorie,item.description].join(" ");
 const media=make("div","liquid-card-media"),img=make("img");img.src=item.image;img.alt="";img.loading="lazy";img.decoding="async";img.width=800;img.height=450;media.append(img);
 const info=make("div","liquid-card-info");info.append(make("span","",item.categorie||"E-liquides"),make("h3","",item.titre==="La fabrique francaise"?"La Fabrique Française":item.titre));
 const action=make("span","liquid-card-action","Consulter les références ");const arrow=make("span","","→");arrow.setAttribute("aria-hidden","true");action.append(arrow);info.append(action);a.append(media,info);return a;
}
function render(){
 const q=normalize(search.value).split(/\s+/).filter(Boolean);let ordered=cards.slice();
 if(sort.value!=="original")ordered.sort((a,b)=>{const n=a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent,"fr",{sensitivity:"base"});return sort.value==="za"?-n:n});
 let visible=0;ordered.forEach(a=>{a.hidden=!q.every(term=>normalize(a.dataset.search).includes(term));if(!a.hidden)visible++;grid.append(a)});
 count.textContent=visible+" gamme"+(visible===1?"":"s")+" affichée"+(visible===1?"":"s");empty.hidden=visible!==0;
}
search.addEventListener("input",render);sort.addEventListener("change",render);reset.addEventListener("click",()=>{search.value="";sort.value="original";render();search.focus()});
fetch("data/home/gammes.json?v=124").then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{if(!Array.isArray(data))return;const next=data.map(card).filter(Boolean);if(next.length){grid.replaceChildren(...next);cards=next;render()}}).catch(()=>{});
render();
})();
