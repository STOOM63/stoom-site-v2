(() => {
 'use strict';
 const get=id=>document.getElementById(id);
 // Demander à la gamme d'origine si elle a ouvert cet onglet précis. Une visite
 // directe, une copie de la fiche ou une gamme déjà fermée garde son lien normal.
 let returning=false;
 for(const link of document.querySelectorAll('a[data-return-range]')){
  link.addEventListener('click',event=>{
   if(event.defaultPrevented || event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
   if(window.top!==window || !window.BroadcastChannel || !window.crypto?.randomUUID || link.origin!==location.origin) return;
   if(returning){event.preventDefault();return;}
   const request=crypto.randomUUID();
   const channel=new BroadcastChannel('stoom:gamme:'+link.pathname);
   let timer;
   function cleanup(){
    returning=false;
    clearTimeout(timer);
    channel.close();
    window.removeEventListener('message',onReply);
    window.removeEventListener('pagehide',cleanup);
   }
   function fallback(){
    cleanup();
    location.assign(link.href);
   }
   function onReply(message){
    if(message.origin!==location.origin || message.data?.stoomReturn!==request) return;
    try { if(message.source.location.pathname!==link.pathname) return; } catch { return; }
    cleanup();
    // Certains navigateurs refusent close(). Dans ce cas, ouvrir la gamme ici.
    setTimeout(()=>{if(!window.closed) location.assign(link.href);},200);
    window.close();
   }
   window.addEventListener('message',onReply);
   window.addEventListener('pagehide',cleanup,{once:true});
   timer=setTimeout(fallback,450);
   returning=true;
   event.preventDefault();
   channel.postMessage(request);
  });
 }
 const element=get('variants');
 if(element){
  const variants=JSON.parse(element.textContent);
  const buttons=Array.from(document.querySelectorAll('[data-ml]'));
  function variant(value,update=false){
   const v=variants.find(o=>String(o.ml)===value)||variants[0];
   const image=get('bottle');
   for(const b of buttons)b.setAttribute('aria-pressed',String(Number(b.dataset.ml)===v.ml));
   if(image.getAttribute('src')!==v.photo)image.setAttribute('src',v.photo);
   image.alt=get('name').textContent+' · '+v.ml+' ml';
   get('photo').className='photo '+v.type;
   get('nic').textContent=v.nic;
   get('nic').classList.toggle('long',v.nic.length>15);
   if(v.desc)get('description').textContent=v.desc;
   if(update){
    const url=new URL(location.href);
    url.searchParams.set('ml',v.ml);
    history.replaceState(null,'',url);
   }
  }
  buttons.forEach(b=>b.addEventListener('click',()=>variant(b.dataset.ml,true)));
  const refresh=()=>variant(new URLSearchParams(location.search).get('ml'));
  refresh();
  window.addEventListener('popstate',refresh);
  try {
   const saved=JSON.parse(sessionStorage.getItem('stoom:retour-liquide'));
   if(saved?.page==='/liquides.html' && saved.target.split('?')[0]===location.pathname && Date.now()-saved.time<3600000) {
    document.querySelector('.return').textContent='Mes résultats';
   }
  } catch {}
 }
 // Les URL des fiches se terminent par une barre. Rétablir leur rubrique.
 window.addEventListener('load',()=>{
  const menu=get('stoom-unified-menu');
  if(!menu)return;
  const rubrique=document.body?.dataset?.page==='equipement'?'materiel.html':'liquides.html';
  for(const a of menu.querySelectorAll('li a')){
   const active=a.getAttribute('href')===rubrique;
   a.classList.toggle('active',active);
   if(active)a.setAttribute('aria-current','location');
   else a.removeAttribute('aria-current');
  }
 });
 for(const button of document.querySelectorAll('[data-open]')){
  button.addEventListener('click',()=>{
   const key=button.dataset.open,d=get(key);
   if(!d)return;
   if(key==='zoom'){
    get('large').src=get('bottle').src;
    get('large').alt=get('bottle').alt;
   }
   if(key==='share'){
    const address=new URL(location.pathname,location.origin);
    const selected=document.querySelector('[data-ml][aria-pressed=true]');
    if(selected)address.searchParams.set('ml',selected.dataset.ml);
    const version=document.querySelector('[data-version][aria-pressed=true]');
    if(version)address.searchParams.set('version',version.dataset.version);
    get('address').value=address.href;
    get('copied').textContent='';
   }
   button.closest('dialog')?.close();
   d.showModal();
  });
 }
 for(const d of document.querySelectorAll('dialog')){
  d.querySelector('[data-dismiss]').addEventListener('click',()=>d.close());
  d.addEventListener('click',event=>{
   const r=d.getBoundingClientRect();
   if(event.target===d&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))d.close();
  });
 }
 get('copy').addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(get('address').value);
   get('copied').textContent='Lien copié.';
  }catch{
   get('address').select(); get('copied').textContent='Le lien est sélectionné. Copiez-le depuis le champ.';
  }
 });
})();
