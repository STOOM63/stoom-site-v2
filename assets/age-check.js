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
    .age-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;overflow-y:auto;overscroll-behavior:contain;padding:28px 18px;box-sizing:border-box;background:#06131d;color:#eef6fa;font-family:Montserrat,Arial,sans-serif;isolation:isolate}
    .age-overlay::before{content:"";position:fixed;inset:0;z-index:-3;background:linear-gradient(180deg,#06152236 0%,#06131d8a 46%,#030d17e8 100%),url("/uploads/premierepage.webp") center/cover no-repeat;opacity:.8;pointer-events:none}
    .age-overlay::after{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(ellipse at 50% 70%,transparent 20%,#020b1480 85%);pointer-events:none}
    .age-overlay *{box-sizing:border-box}
    .age-landscape{position:fixed;z-index:-2;top:0;left:0;width:100%;height:43%;pointer-events:none;opacity:.95}
    .age-box{position:relative;isolation:isolate;width:min(100%,520px);max-width:520px;flex-shrink:0;margin:auto;padding:clamp(24px,4.5vw,39px);border:1px solid #e0be8199;border-radius:26px;overflow:hidden;text-align:center;background:linear-gradient(145deg,#102b38e8,#071925f5 42%,#071721f5 82%,#18313bdf);box-shadow:0 28px 100px #000b,inset 0 0 28px #92d3eb0b;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
    .age-box::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;background:radial-gradient(ellipse at 5% 0%,#78cfe91d,transparent 45%),radial-gradient(ellipse at 95% 100%,#eac58c17,transparent 50%)}
    .age-box::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(115deg,transparent 25%,#eac58c00 37%,#fff5d54d 49%,#eac58c00 60%,transparent 72%);background-size:260% 100%;background-position:125% 0;opacity:.45;animation:stoomAgeSweep 8s linear infinite;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;padding:1px}
    .age-overlay .age-logo.stoom-new-logo{position:relative;width:min(235px,84%)!important;height:auto!important;display:block!important;background:none!important;box-shadow:none!important;border:0!important;margin:0 auto 24px!important;padding:0!important;border-radius:0!important}
    .age-overlay .age-logo.stoom-new-logo img.stoom-brand-image{display:block;width:100%!important;height:auto!important;max-width:100%;border:0!important;mix-blend-mode:screen;mask-image:radial-gradient(ellipse 75% 100% at center,#000 63%,transparent 100%);-webkit-mask-image:radial-gradient(ellipse 75% 100% at center,#000 63%,transparent 100%);filter:drop-shadow(0 0 10px #50d7ff32)}
    .age-overlay .age-box h2{margin:0 0 18px;font-size:clamp(2rem,6.1vw,3rem)!important;font-weight:800!important;line-height:1.04!important;letter-spacing:-.045em!important;text-transform:none!important;color:#f4dfb6;font-family:inherit!important}
    .age-title-shine{display:inline;color:#f3d9a8;background:linear-gradient(105deg,#d9af72 5%,#fce8bc 32%,#fff7e2 43%,#d1a76d 55%,#f6dfb4 80%);background-size:230% 100%;background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:stoomAgeSweep 7s linear infinite;text-shadow:none}
    .age-box p{margin:0 auto 24px;max-width:420px;color:#dce7ed;font-size:clamp(.86rem,2.6vw,1rem);line-height:1.7;font-weight:500}
    .age-warning{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 0 24px;padding:13px 15px;border:1px solid #e0be8166;border-radius:12px;background:#d9b67f09;color:#f1dfbf;text-align:left;font-size:.88rem;font-weight:650;line-height:1.5}
    .age-eighteen{display:grid;place-items:center;flex:0 0 48px;height:48px;border:1px solid #e4c691;border-radius:50%;font-weight:850;font-size:1.08rem;box-shadow:0 0 13px #dcb57522}
    .age-actions{display:grid;grid-template-columns:1fr;gap:12px;margin:0}
    .age-btn{position:relative;min-height:54px;width:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:12px 18px;border:1px solid #c6d9e166;border-radius:12px;cursor:pointer;font:750 .98rem/1.35 Montserrat,Arial,sans-serif;text-transform:none;transition:background .2s,border-color .2s}
    .age-btn-ok{background:linear-gradient(112deg,#bb925c,#f4dbae 34%,#f9e6c6 52%,#c7a36f 85%);color:#091923;border-color:#f5dcaf;box-shadow:0 5px 22px #d7ad6a30}
    .age-btn-ok::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 30%,#fff8df55 49%,transparent 66%);background-size:240% 100%;animation:stoomAgeSweep 8s linear infinite}
    .age-btn-exit{background:#071722;color:#edf4f7}
    .age-btn-exit:hover{background:#172c39;border-color:#f4dfb6}
    .age-btn:focus-visible{outline:2px solid #fff3d4;outline-offset:3px}
    .age-small{margin-top:22px;color:#b9c9d1;font-size:.72rem;line-height:1.6;font-weight:500}
    @keyframes stoomAgeSweep{0%{background-position:140% 0}100%{background-position:-140% 0}}
    @media(max-width:480px){.age-overlay{padding:18px 16px}.age-box{padding:25px 20px;border-radius:22px}.age-overlay .age-box h2{font-size:clamp(1.95rem,7.5vw,2.65rem)!important}.age-overlay .age-logo.stoom-new-logo{margin-bottom:20px!important}.age-warning{padding:11px;gap:10px;font-size:.81rem}.age-eighteen{flex-basis:42px;height:42px}.age-small{font-size:.68rem}.age-landscape{height:39%}}
    @media(max-height:650px){.age-overlay{align-items:flex-start}.age-box{padding:21px 20px}.age-overlay .age-logo.stoom-new-logo{margin-bottom:14px!important}.age-box p{margin-bottom:15px}.age-warning{margin-bottom:16px}.age-small{margin-top:15px}}
    @media(prefers-reduced-motion:reduce){.age-box::after,.age-title-shine,.age-btn-ok::after{animation:none!important}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("div");
  overlay.className = "age-overlay";
  overlay.innerHTML = `
    <svg class="age-landscape" viewBox="0 0 1440 470" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ageHill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#102b3e"/><stop offset="1" stop-color="#06121c"/></linearGradient>
        <linearGradient id="ageCity" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#122a37"/><stop offset="1" stop-color="#06131d"/></linearGradient>
        <radialGradient id="ageSky"><stop stop-color="#4894ae" stop-opacity=".24"/><stop offset="1" stop-color="#4894ae" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="1060" cy="170" rx="475" ry="230" fill="url(#ageSky)"/>
      <path d="M0 346L115 315 225 333 350 280 465 297 570 239 670 215 765 170Q825 147 867 116Q920 79 969 84Q1035 90 1080 135L1180 205 1285 239 1440 263V470H0Z" fill="url(#ageHill)" stroke="#264959" stroke-width="1"/>
      <path d="M969 84V48M969 55h3" stroke="#68828f" stroke-width="2" fill="none"/>
      <path d="M0 385L70 358 124 369 176 349 230 368 278 346 320 359 380 333 450 350 510 324 573 353 650 337 718 360 784 333 855 356 938 338 1011 362 1100 341 1172 361 1246 342 1335 359 1440 343V470H0Z" fill="#081a27"/>
      <path d="M0 425H73V396H100V383H130V408H158V387H190V407H232V375H261V395H286V365H312V402H350V383H376V411H405V356H428V315L443 293 458 315V356H470V337L490 303 508 337V370H529V402H559V385H586V411H616V377H643V400H675V384H713V420H758V395H797V375H821V404H848V389H878V415H912V381H949V398H977V382H1010V413H1048V391H1080V405H1127V381H1160V411H1191V389H1222V406H1260V383H1291V402H1334V386H1360V419H1440V470H0Z" fill="url(#ageCity)"/>
      <path d="M416 355V270L424 258 424 239 429 247 438 210 446 247 451 239 451 258 459 270V355M473 355V270L481 258 481 239 486 247 495 210 503 247 508 239 508 258 516 270V355" fill="#0b1c28" stroke="#3b4851" stroke-width="1"/>
      <g fill="#e2bb79" opacity=".54"><rect x="436" y="291" width="3" height="13"/><rect x="492" y="291" width="3" height="13"/><rect x="461" y="372" width="7" height="13"/><rect x="114" y="405" width="5" height="5"/><rect x="246" y="399" width="5" height="6"/><rect x="555" y="414" width="5" height="5"/><rect x="693" y="406" width="5" height="6"/><rect x="805" y="398" width="5" height="6"/><rect x="936" y="404" width="5" height="6"/><rect x="1145" y="399" width="5" height="6"/></g>
    </svg>
    <div class="age-box" role="dialog" aria-modal="true" aria-labelledby="ageTitle" aria-describedby="ageDescription">
      <div class="age-logo stoom-new-logo"><img class="stoom-brand-image" src="/uploads/stoom-logo-header.webp" alt="STOOM Clermont-Ferrand" width="320" height="75"></div>
      <h2 id="ageTitle"><span class="age-title-shine">Bienvenue chez STOOM</span></h2>
      <p id="ageDescription">Ce site présente des produits de vapotage réservés aux personnes majeures. Aucun achat en ligne n’est proposé.</p>
      <div class="age-warning"><span class="age-eighteen" aria-hidden="true">18+</span><span>Pour continuer, confirmez que vous avez 18 ans ou plus.</span></div>
      <div class="age-actions">
        <button type="button" class="age-btn age-btn-ok" id="ageOk">J’ai 18 ans ou plus</button>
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
