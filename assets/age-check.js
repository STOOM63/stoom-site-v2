(function(){
  function loadSiteShell(){
    if(document.querySelector('script[data-stoom-site-shell="true"]')) return;

    const script = document.createElement("script");
    script.src = "assets/site-shell.js?v=brandremanence20261201";
    script.defer = true;
    script.dataset.stoomSiteShell = "true";
    document.head.appendChild(script);
  }

  loadSiteShell();
  function loadAssistant(){
  if(document.querySelector('script[data-stoom-assistant="true"]')) return;

  const script = document.createElement("script");
  const currentScript = document.currentScript;
  const assetsFolder = currentScript
    ? new URL(".", currentScript.src)
    : new URL("assets/", window.location.href);

  script.src = new URL("stoom-assistant.js?v=1", assetsFolder).href;
  script.defer = true;
  script.dataset.stoomAssistant = "true";
  document.head.appendChild(script);
}

loadAssistant();

  try{
    if(localStorage.getItem("stoom-age-ok") === "yes") return;
  }catch(error){}

  const style = document.createElement("style");
  style.id = "stoom-age-signature";
  style.textContent = `
    .age-overlay{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;overflow-y:auto;overscroll-behavior:contain;padding:clamp(120px,18svh,200px) 18px clamp(40px,7svh,85px);box-sizing:border-box;background:radial-gradient(ellipse at 50% 20%,#123c4e,#04121e 57%,#020b13);color:#eef6fa;font-family:Montserrat,Arial,sans-serif;isolation:isolate}
    .age-overlay::before{content:"";position:fixed;inset:0;z-index:-3;background:url("/uploads/stoom-age-background.jpg") center center/100% 100% no-repeat;opacity:1;pointer-events:none}
    .age-overlay::after{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 55%,transparent 55%,#01070c40 100%);pointer-events:none}
    .age-overlay *{box-sizing:border-box}
    .age-box{position:relative;isolation:isolate;width:min(100%,520px);max-width:520px;flex-shrink:0;margin:auto;padding:clamp(24px,4.5vw,39px);border:1px solid #e8c590c7;border-radius:28px;overflow:hidden;text-align:center;background:radial-gradient(ellipse at 96% 95%,#2a687c40,transparent 58%),radial-gradient(ellipse at 0% 3%,#4a7c8a38,transparent 44%),linear-gradient(150deg,#102a37f0,#051924f5 45%,#051923ed 80%,#173b49f0);box-shadow:0 20px 60px #000b,0 0 24px #d4ae7625,inset 0 0 35px #8bd1e225;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
    .age-box::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;background:radial-gradient(ellipse 75% 4% at 50% 0%,#ffe4b76a,transparent 90%),radial-gradient(ellipse 70% 5% at 50% 100%,#eac58c70,transparent 100%),linear-gradient(125deg,#b5e5f31a 0%,transparent 20%,transparent 80%,#e8c79818)}
    .age-box::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,transparent 15%,#f1d4a0 33%,#fff5d5 40%,transparent 48%,transparent 66%,#eac58cbb 78%,transparent 86%);background-size:260% 100%;background-position:125% 0;opacity:.95;animation:stoomAgeSweep 6s linear infinite;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;padding:1.6px}
    .age-overlay .age-logo.stoom-new-logo{position:relative;width:min(236px,80%)!important;height:auto!important;display:block!important;background:none!important;box-shadow:none!important;border:0!important;margin:0 auto 22px!important;padding:0!important;border-radius:0!important}
    .age-overlay .age-logo.stoom-new-logo img.stoom-brand-image{display:block;width:100%!important;height:auto!important;max-width:100%;border:0!important;mix-blend-mode:screen;mask-image:radial-gradient(ellipse 80% 130% at center,#000 58%,transparent 100%);-webkit-mask-image:radial-gradient(ellipse 80% 130% at center,#000 58%,transparent 100%);filter:drop-shadow(0 0 10px #50d7ff32)}
    .age-overlay .age-box h2{position:relative;isolation:isolate;margin:0 0 21px;font-size:clamp(2.2rem,6.6vw,3.35rem)!important;font-weight:800!important;line-height:1.04!important;letter-spacing:-.043em!important;text-transform:none!important;color:#f5dcb0;font-family:inherit!important}
    .age-title-shine{display:inline;color:#f3d9a8;background:linear-gradient(105deg,#d9af72 5%,#fce8bc 32%,#fff7e2 43%,#d1a76d 55%,#f6dfb4 80%);background-size:230% 100%;background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:stoomAgeSweep 6s linear infinite;filter:drop-shadow(0 2px 6px #f3c57550)}
    .age-title-electric{position:absolute;inset:auto -3% -10px;width:106%;height:65%;z-index:-1;overflow:visible;pointer-events:none;filter:drop-shadow(0 0 4px #f8c46e)}
    .age-title-electric .age-electric-glint{stroke-dasharray:13 87;animation:stoomAgeTravel 5.5s linear infinite}
    .age-box p{margin:0 auto 23px;max-width:420px;color:#dce7ed;font-size:clamp(.88rem,2.7vw,1.03rem);line-height:1.58;font-weight:500}
    .age-warning{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 0 24px;padding:13px 15px;border:1px solid #e8c590ba;border-radius:13px;background:#02101949;color:#f2d4a0;text-align:left;font-size:.88rem;font-weight:700;line-height:1.45;box-shadow:0 0 12px #f1c57b15,inset 0 0 14px #f1c57b0b}
    .age-eighteen{display:grid;place-items:center;flex:0 0 48px;height:48px;border:2px solid #e4c691;border-radius:50%;font-weight:850;font-size:1.08rem;box-shadow:0 0 13px #dcb57536}
    .age-warning>span:last-child{border-left:1px solid #e8c59045;padding-left:13px}
    .age-actions{display:grid;grid-template-columns:1fr;gap:14px;margin:0}
    .age-btn{position:relative;min-height:54px;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:12px 18px;border:1px solid #c6d9e1a8;border-radius:14px;cursor:pointer;font:750 1rem/1.35 Montserrat,Arial,sans-serif;text-transform:none;transition:background .2s,border-color .2s}
    .age-btn-ok{background:linear-gradient(110deg,#b78c55,#efd0a0 30%,#fff0ce 49%,#dfb781 68%,#ba9463);color:#091923;border-color:#ffe7bd;box-shadow:0 4px 22px #d7ad6a50,inset 0 0 12px #fff2cc75}
    .age-btn-ok::after{content:"";position:absolute;inset:-1px;pointer-events:none;background:linear-gradient(150deg,transparent 36%,#fff4d85c 45%,#fffaf0bb 49%,#fff4d844 54%,transparent 62%);background-size:250% 130%;animation:stoomAgeSweep 5.5s linear infinite}
    .age-btn-ok>span{position:relative;z-index:1}
    .age-btn-exit{background:#07172288;color:#edf4f7}
    .age-btn-exit:hover{background:#172c39;border-color:#f4dfb6}
    .age-btn:focus-visible{outline:2px solid #fff3d4;outline-offset:3px}
    .age-small{display:flex;align-items:center;justify-content:center;gap:9px;margin-top:22px;color:#c5d3d9;font-size:.72rem;line-height:1.5;font-weight:500}
    .age-small::before,.age-small::after{content:"";height:1px;width:20px;flex-shrink:0;background:#d9b77d}
    @keyframes stoomAgeSweep{0%{background-position:140% 0}100%{background-position:-140% 0}}
    @keyframes stoomAgeTravel{0%{stroke-dashoffset:100}100%{stroke-dashoffset:0}}
    @media(min-width:761px){.age-overlay{padding:42px 18px}.age-overlay::before{left:50%;right:auto;width:min(100vw,850px);transform:translateX(-50%);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}.age-box{margin:auto}}
    @media(max-width:480px){.age-overlay{padding:clamp(100px,17svh,155px) 20px clamp(32px,5svh,52px)}.age-box{padding:26px 19px 23px;border-radius:24px}.age-overlay .age-box h2{font-size:clamp(1.95rem,7.8vw,2.65rem)!important}.age-overlay .age-logo.stoom-new-logo{margin-bottom:20px!important}.age-warning{padding:11px;gap:10px;font-size:.82rem}.age-warning>span:last-child{padding-left:10px}.age-eighteen{flex-basis:42px;height:42px}.age-small{font-size:.67rem;gap:5px}.age-small::before,.age-small::after{width:12px}}
    @media(max-height:650px){.age-overlay{padding-top:65px;padding-bottom:24px}.age-box{padding:20px 18px}.age-overlay .age-logo.stoom-new-logo{margin-bottom:12px!important}.age-box p{margin-bottom:14px}.age-warning{margin-bottom:14px}.age-small{margin-top:14px}.age-btn{min-height:48px}}
    @media(prefers-reduced-motion:reduce){.age-box::after,.age-title-shine,.age-btn-ok::after,.age-electric-glint{animation:none!important}}
  
    
    
    /* Reflets de verre : intensité concentrée sur une très petite tête mobile. */
    .age-box{overflow:visible;border:1px solid rgba(188,218,230,.30);box-shadow:0 20px 60px #0009,inset 0 0 24px #8bd1e210}
    .age-box::before{animation:none;opacity:.5;background:linear-gradient(125deg,#b5e5f31a 0%,transparent 20%,transparent 80%,#e8c7980d)}
    .age-box::after{display:none}
    .age-title-shine{animation:none;filter:none;background:linear-gradient(180deg,#fff1ce,#d9af72);background-clip:text;-webkit-background-clip:text}
    .age-title-electric{position:absolute;inset:auto -3% -5px;width:106%;height:65%;z-index:1;filter:none;overflow:visible;pointer-events:none}
    .age-lens-frame{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:5}
    .age-warning{border:1px solid #e8c59080;box-shadow:none}
    .age-eighteen{box-shadow:none}
    .age-btn-ok{box-shadow:0 4px 16px #d7ad6a30,inset 0 0 12px #fff2cc55}
    .age-btn-ok::after{display:none}
    .age-btn-ok>.age-button-lens{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:0}
    .age-btn-ok>span{position:relative;z-index:1}
    .age-glass-motion .age-fine-guide{fill:none;stroke:#e7c68b;stroke-width:.55;opacity:.16}
    .age-glass-motion .age-fine-tail{fill:none;stroke-linecap:round;stroke-linejoin:round}
    @media(prefers-reduced-motion:reduce){.age-glass-motion{display:none!important}.age-title-shine{animation:none!important}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.className = "age-overlay";
  overlay.innerHTML = `
    <div class="age-box" role="dialog" aria-modal="true" aria-labelledby="ageTitle" aria-describedby="ageDescription">
      <svg class="age-lens-frame age-glass-motion" aria-hidden="true" focusable="false"></svg>
      <div class="age-logo stoom-new-logo"><img class="stoom-brand-image" src="/uploads/stoom-logo-header.webp" alt="STOOM Clermont-Ferrand" width="320" height="75"></div>
      <h2 id="ageTitle"><span class="age-title-shine">Bienvenue<br>chez STOOM</span><svg class="age-title-electric age-glass-motion" aria-hidden="true" focusable="false"></svg></h2>
      <p id="ageDescription">Ce site présente des produits de vapotage réservés aux personnes majeures. Aucun achat en ligne n’est proposé.</p>
      <div class="age-warning"><span class="age-eighteen" aria-hidden="true">18+</span><span>Pour continuer, confirmez que vous avez 18 ans ou plus.</span></div>
      <div class="age-actions">
        <button type="button" class="age-btn age-btn-ok" id="ageOk"><svg class="age-button-lens age-glass-motion" aria-hidden="true" focusable="false"></svg><span>J’ai 18 ans ou plus</span></button>
        <button type="button" class="age-btn age-btn-exit" id="ageExit">Quitter</button>
      </div>
      <div class="age-small">Catalogue vitrine · Vente uniquement en boutique</div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Mesures en pixels CSS réels : même finesse sur ordinateur et smartphone.
  // Chaque reflet est un petit point optique, et non une portion de bordure illuminée.
  function stoomFineReflections() {
    const ns = "http://www.w3.org/2000/svg";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const make = (name, attrs, parent) => {
      const node = document.createElementNS(ns, name);
      Object.keys(attrs || {}).forEach(key => node.setAttribute(key, attrs[key]));
      if (parent) parent.appendChild(node);
      return node;
    };
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const scenes = [
      {svg:overlay.querySelector(".age-lens-frame"), kind:"frame", period:16.5, trail:28, phases:[.13,.63]},
      {svg:overlay.querySelector(".age-title-electric"), kind:"title", period:6.4, trail:26, phases:[.35]},
      {svg:overlay.querySelector(".age-button-lens"), kind:"button", period:7.8, trail:30, phases:[.68]}
    ].filter(s => s.svg);
    scenes.forEach((s, si) => {
      const defs = make("defs", {}, s.svg);
      const id = "stoom-fine-halo-" + si;
      const gradient = make("radialGradient",{id},defs);
      [[0,"#fff9e7",.76],[.12,"#ffe3a2",.47],[.35,"#ffc46a",.19],[.68,"#efab52",.045],[1,"#e8a64d",0]].forEach(v=>make("stop",{offset:v[0],"stop-color":v[1],"stop-opacity":v[2]},gradient));
      const innerId = id+"-inner";
      const inner = make("radialGradient",{id:innerId},defs);
      [[0,"#fffefa",1],[.18,"#fff1c8",.86],[.48,"#ffda92",.33],[1,"#ffcd79",0]].forEach(v=>make("stop",{offset:v[0],"stop-color":v[1],"stop-opacity":v[2]},inner));
      s.guide = make("path",{fill:"none",stroke:"none"},s.svg);
      if(s.kind==="title")s.guide.setAttribute("class","age-fine-guide");
      s.lights=s.phases.map((phase,j)=>{
        const group=make("g",{},s.svg);
        const tail=Array.from({length:12},(_,k)=>{
          const strength=Math.pow((k+1)/12,2.1);
          return make("path",{class:"age-fine-tail",stroke:k>8?"#fff0c9":"#efbd76","stroke-width":(.32+.45*strength).toFixed(2),opacity:(.045+.78*strength).toFixed(3)},group);
        });
        const head=make("g",{},group);
        make("ellipse",{rx:"13",ry:"8",fill:"url(#"+id+")"},head);
        make("ellipse",{rx:"6.2",ry:"2.5",fill:"url(#"+innerId+")"},head);
        make("ellipse",{rx:"2.3",ry:".65",fill:"#fffef2",opacity:".98"},head);
        return {phase,group,tail,head,scale:j===0?1:.76};
      });
    });
    function geometry(s) {
      const w=s.svg.clientWidth,h=s.svg.clientHeight;
      if(w<2||h<2)return false;
      if(w===s.w&&h===s.h&&s.length)return true;
      s.w=w;s.h=h;
      s.svg.setAttribute("viewBox","0 0 "+w+" "+h);
      s.svg.setAttribute("preserveAspectRatio","none");
      let d;
      if(s.kind==="frame"){
        const x=.35,y=.35,X=w-.35,Y=h-.35;
        const rad=Math.min(parseFloat(getComputedStyle(overlay.querySelector(".age-box")).borderTopLeftRadius)||24,(w-1)/2,(h-1)/2);
        d="M"+(x+rad)+" "+y+" H"+(X-rad)+" A"+rad+" "+rad+" 0 0 1 "+X+" "+(y+rad)+" V"+(Y-rad)+" A"+rad+" "+rad+" 0 0 1 "+(X-rad)+" "+Y+" H"+(x+rad)+" A"+rad+" "+rad+" 0 0 1 "+x+" "+(Y-rad)+" V"+(y+rad)+" A"+rad+" "+rad+" 0 0 1 "+(x+rad)+" "+y+" Z";
      }else if(s.kind==="title"){
        d="M0 "+(.57*h)+" C"+(.19*w)+" "+(.08*h)+" "+(.35*w)+" "+(.08*h)+" "+(.5*w)+" "+(.54*h)+" S"+(.82*w)+" "+(1.01*h)+" "+w+" "+(.36*h);
      }else{
        d="M-12 "+(h+3)+" Q"+(.33*w)+" "+(.68*h)+" "+(.60*w)+" "+(.42*h)+" T"+(w+12)+" -5";
      }
      s.guide.setAttribute("d",d);
      s.length=s.guide.getTotalLength();
      return s.length>0;
    }
    function point(s,dist){
      const len=s.length;
      const v=s.kind==="frame"?((dist%len)+len)%len:clamp(dist,0,len);
      return s.guide.getPointAtLength(v);
    }
    function draw(s,light,t){
      const phase=(t/s.period+light.phase)%1;
      const len=s.length;
      const pos=phase*len;
      const tailLength=s.trail*light.scale;
      const fade=s.kind==="frame"?1:Math.min(1,phase/.085,(1-phase)/.085);
      light.group.setAttribute("opacity",(fade*light.scale).toFixed(3));
      light.tail.forEach((segment,k)=>{
        const a=pos-tailLength+tailLength*k/12,b=pos-tailLength+tailLength*(k+1)/12;
        if(s.kind!=="frame"&&b<=0){segment.setAttribute("d","");return;}
        const pts=[point(s,a),point(s,(a+b)/2),point(s,b)];
        segment.setAttribute("d","M"+pts.map(v=>v.x.toFixed(2)+" "+v.y.toFixed(2)).join(" L"));
      });
      const p=point(s,pos),before=point(s,pos-.65),after=point(s,pos+.65);
      const angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI;
      light.head.setAttribute("transform","translate("+p.x.toFixed(2)+" "+p.y.toFixed(2)+") rotate("+angle.toFixed(2)+") scale("+light.scale+")");
    }
    let startTime=null, last=0;
    function frame(now){
      if(!overlay.isConnected||reduced.matches)return;
      if(startTime===null)startTime=now;
      if(!document.hidden&&now-last>=25){
        last=now;
        const t=(now-startTime)/1000;
        scenes.forEach(s=>{if(geometry(s))s.lights.forEach(l=>draw(s,l,t));});
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  stoomFineReflections();


  document.getElementById("ageOk").addEventListener("click", function(){
    try{ localStorage.setItem("stoom-age-ok", "yes"); }catch(error){}
    overlay.remove();
  });

  document.getElementById("ageExit").addEventListener("click", function(){
    window.location.href = "https://www.google.fr";
  });
})();
