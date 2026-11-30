(function(){
  function loadSiteShell(){
    if(document.querySelector('script[data-stoom-site-shell="true"]')) return;

    const script = document.createElement("script");
    script.src = "assets/site-shell.js?v=logo2";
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
  
    
    /* Reflets optiques localisés : contour fin, lumière exclusivement mobile. */
    .age-box{overflow:visible;border:1px solid rgba(187,218,228,.32);box-shadow:0 20px 60px #0009,inset 0 0 24px #8bd1e210}
    .age-box::before{animation:none;opacity:.5;background:linear-gradient(125deg,#b5e5f31a 0%,transparent 20%,transparent 80%,#e8c7980d)}
    .age-box::after{display:none}
    .age-title-shine{animation:none;filter:none;background:linear-gradient(180deg,#fff1ce,#d9af72);background-clip:text;-webkit-background-clip:text}
    .age-title-electric{z-index:1;filter:none;overflow:visible}
    .age-title-electric .age-comet-track{opacity:.22;stroke-width:.75}
    .age-lens-frame{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:5}
    .age-lens-frame rect{fill:none;rx:27px;ry:27px}
    .age-lens-frame .age-lens-line{animation-duration:12s}
    .age-lens-line{fill:none;stroke-linecap:round;stroke-dasharray:var(--tail) calc(1000px - var(--tail));stroke-dashoffset:calc(var(--tail) - var(--phase,0px));animation:stoomLensTravel 6s linear infinite}
    .age-lens-aura{stroke:#ffb13b;stroke-width:18;filter:blur(9px);opacity:.73}
    .age-lens-soft{stroke:#ffc15c;stroke-width:7;filter:blur(3px);opacity:.86}
    .age-lens-gold{stroke:#ffcb78;stroke-width:2.6;filter:drop-shadow(0 0 4px #ffad37)}
    .age-lens-core{stroke:#fff9e4;stroke-width:1.55;filter:drop-shadow(0 0 2px #fff0b7)}
    .age-title-electric .age-lens-line{animation-name:stoomLensSweep;animation-duration:5.6s}
    .age-warning{border:1px solid #e8c59080;box-shadow:none}
    .age-eighteen{box-shadow:none}
    .age-btn-ok{box-shadow:0 4px 16px #d7ad6a30,inset 0 0 12px #fff2cc55}
    .age-btn-ok::after{display:none}
    .age-btn-ok>.age-button-lens{position:absolute;inset:0;width:100%;height:100%;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:0}
    .age-button-lens .age-lens-line{animation-name:stoomLensSweep;animation-duration:6.8s}
    .age-button-lens .age-lens-aura{stroke:#fff0a6;opacity:.65}
    .age-button-lens .age-lens-core{stroke:#fffdf1}
    @keyframes stoomLensTravel{from{stroke-dashoffset:calc(var(--tail) - var(--phase,0px))}to{stroke-dashoffset:calc(var(--tail) - var(--phase,0px) - 1000px)}}
    @keyframes stoomLensSweep{from{stroke-dashoffset:var(--tail)}to{stroke-dashoffset:-1000px}}
    @media(max-width:480px){.age-lens-frame rect{rx:23px;ry:23px}}
    @media(prefers-reduced-motion:reduce){.age-lens-frame,.age-title-electric .age-lens-line,.age-button-lens{display:none!important}.age-title-shine{animation:none!important}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.className = "age-overlay";
  overlay.innerHTML = `
    <div class="age-box" role="dialog" aria-modal="true" aria-labelledby="ageTitle" aria-describedby="ageDescription">
      <svg class="age-lens-frame" aria-hidden="true" focusable="false"><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-aura" style="--tail:88px;--phase:20px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-soft" style="--tail:67px;--phase:20px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-gold" style="--tail:40px;--phase:20px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-core" style="--tail:19px;--phase:20px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-aura" style="--tail:69px;--phase:520px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-soft" style="--tail:52px;--phase:520px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-gold" style="--tail:31px;--phase:520px"/><rect x="0" y="0" width="100%" height="100%" rx="27" ry="27" pathLength="1000" class="age-lens-line age-lens-core" style="--tail:15px;--phase:520px"/></svg>
      <div class="age-logo stoom-new-logo"><img class="stoom-brand-image" src="/uploads/stoom-logo-header.webp" alt="STOOM Clermont-Ferrand" width="320" height="75"></div>
      <h2 id="ageTitle"><span class="age-title-shine">Bienvenue<br>chez STOOM</span><svg class="age-title-electric" viewBox="0 0 400 72" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="age-comet-track" d="M0 42C75 5 140 5 200 39S329 73 400 26" fill="none" stroke="#e9b875"/><path d="M0 42C75 5 140 5 200 39S329 73 400 26" pathLength="1000" class="age-lens-line age-lens-aura" style="--tail:211px;--phase:0px"/><path d="M0 42C75 5 140 5 200 39S329 73 400 26" pathLength="1000" class="age-lens-line age-lens-soft" style="--tail:161px;--phase:0px"/><path d="M0 42C75 5 140 5 200 39S329 73 400 26" pathLength="1000" class="age-lens-line age-lens-gold" style="--tail:96px;--phase:0px"/><path d="M0 42C75 5 140 5 200 39S329 73 400 26" pathLength="1000" class="age-lens-line age-lens-core" style="--tail:46px;--phase:0px"/></svg></h2>
      <p id="ageDescription">Ce site présente des produits de vapotage réservés aux personnes majeures. Aucun achat en ligne n’est proposé.</p>
      <div class="age-warning"><span class="age-eighteen" aria-hidden="true">18+</span><span>Pour continuer, confirmez que vous avez 18 ans ou plus.</span></div>
      <div class="age-actions">
        <button type="button" class="age-btn age-btn-ok" id="ageOk"><svg class="age-button-lens" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M-12 63 Q130 41 240 25 T412 -5" pathLength="1000" class="age-lens-line age-lens-aura" style="--tail:220px;--phase:0px"/><path d="M-12 63 Q130 41 240 25 T412 -5" pathLength="1000" class="age-lens-line age-lens-soft" style="--tail:168px;--phase:0px"/><path d="M-12 63 Q130 41 240 25 T412 -5" pathLength="1000" class="age-lens-line age-lens-gold" style="--tail:100px;--phase:0px"/><path d="M-12 63 Q130 41 240 25 T412 -5" pathLength="1000" class="age-lens-line age-lens-core" style="--tail:48px;--phase:0px"/></svg><span>J’ai 18 ans ou plus</span></button>
        <button type="button" class="age-btn age-btn-exit" id="ageExit">Quitter</button>
      </div>
      <div class="age-small">Catalogue vitrine · Vente uniquement en boutique</div>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById("ageOk").addEventListener("click", function(){
    try{ localStorage.setItem("stoom-age-ok", "yes"); }catch(error){}
    overlay.remove();
  });

  document.getElementById("ageExit").addEventListener("click", function(){
    window.location.href = "https://www.google.fr";
  });
})();
