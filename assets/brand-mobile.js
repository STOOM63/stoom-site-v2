/* STOOM - amélioration mobile réversible ; aucun déplacement sur ordinateur. */
(function(){
  "use strict";
  const main=document.querySelector("main[data-universe]");
  if(!main||typeof window.matchMedia!=="function")return;
  const hero=main.querySelector(".brand-hero-grid");
  const copy=hero&&hero.querySelector(".brand-copy");
  const title=copy&&copy.querySelector("h1");
  const visual=hero&&hero.querySelector(".brand-visual.stoom-immersive");
  const catalogue=main.querySelector("#catalogue, #univers");
  if(!hero||!copy||!title||!visual||!catalogue)return;
  const description=copy.querySelector(":scope > p");
  const intro=catalogue.querySelector(".catalog-intro");
  const local=main.querySelector(":scope > .local-strip");
  const mq=window.matchMedia("(max-width:640px)");
  let undo=[],details=null,active=false;
  function move(node,parent,before=null){
    if(!node||!node.parentNode)return;
    const mark=document.createComment("stoom-mobile-position");
    node.before(mark);
    parent.insertBefore(node,before);
    undo.push(()=>{if(mark.parentNode)mark.replaceWith(node)});
  }
  function restore(){
    for(let i=undo.length-1;i>=0;i--)undo[i]();
    undo=[];
    if(details)details.remove();
    details=null;
    main.classList.remove("stoom-mobile-layout");
    document.body.classList.remove("stoom-brand-mobile");
    active=false;
  }
  function compact(){
    if(active)return;
    try{
      move(visual,copy,title.nextSibling);
      if(description||intro){
        details=document.createElement("details");
        details.className="stoom-mobile-story";
        const summary=document.createElement("summary");
        const strong=description&&description.querySelector("strong:first-child");
        const tagline=strong&&strong.textContent.trim();
        summary.textContent=tagline||"Présentation de la gamme";
        if(tagline)details.setAttribute("data-tagline","");
        details.append(summary);
        visual.after(details);
        if(description)move(description,details);
        if(intro)move(intro,details);
      }
      if(local&&catalogue.parentNode===main)move(local,main,catalogue.nextSibling);
      main.classList.add("stoom-mobile-layout");
      document.body.classList.add("stoom-brand-mobile");
      active=true;
    }catch(error){restore();console.warn("STOOM : présentation mobile non appliquée",error)}
  }
  function sync(){if(mq.matches){compact()}else if(active){restore()}}
  if(typeof mq.addEventListener==="function")mq.addEventListener("change",sync);
  else if(typeof mq.addListener==="function")mq.addListener(sync);
  sync();
})();
