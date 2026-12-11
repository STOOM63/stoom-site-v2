(function () {
  "use strict";

  const CONFIG = {
    consentKey: "stoom_cookie_consent_v1",
    consentCookie: "stoom_cookie_consent",
    consentDays: 183,
    gtmId: "GTM-WCXHT7C9"
  };

  const DEFAULTS = { analytics: false, maps: false };

  function safeParse(value) {
    try {
      return value ? JSON.parse(value) : null;
    } catch (error) {
      return null;
    }
  }

  function readStoredConsent() {
    try {
      const local = window.localStorage.getItem(CONFIG.consentKey);
      const parsed = safeParse(local);
      if (parsed) return parsed;
    } catch (error) {}

    const escapedName = CONFIG.consentCookie.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = document.cookie.match(new RegExp("(?:^|; )" + escapedName + "=([^;]*)"));

    return match ? safeParse(decodeURIComponent(match[1])) : null;
  }

  function normaliseConsent(record) {
    const values = record && record.preferences ? record.preferences : {};
    return {
      analytics: values.analytics === true,
      maps: values.maps === true
    };
  }

  function saveConsent(values) {
    const record = {
      version: 1,
      updatedAt: new Date().toISOString(),
      preferences: {
        analytics: values.analytics === true,
        maps: values.maps === true
      }
    };

    const serialized = JSON.stringify(record);

    try {
      window.localStorage.setItem(CONFIG.consentKey, serialized);
    } catch (error) {}

    document.cookie =
      CONFIG.consentCookie +
      "=" +
      encodeURIComponent(serialized) +
      "; path=/; max-age=" +
      (CONFIG.consentDays * 86400) +
      "; SameSite=Lax; Secure";

    return record;
  }

  let preferences = normaliseConsent(readStoredConsent());

  function injectStyles() {
    if (document.getElementById("stoom-site-shell-style")) return;

    const style = document.createElement("style");
    style.id = "stoom-site-shell-style";
    style.textContent = `


      /* Navigation mobile commune, indépendante des styles historiques. */
      .stoom-unified-toggle,.stoom-unified-menu,.stoom-unified-backdrop{display:none!important}
      @media(max-width:980px){
        header.stoom-unified-header{position:sticky!important;top:0!important;z-index:1000!important;overflow:visible!important}
        header.stoom-unified-header .stoom-unified-row{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;flex-wrap:nowrap!important;width:100%!important;box-sizing:border-box!important}
        header.stoom-unified-header .menu,header.stoom-unified-header .legal-nav-links,header.stoom-unified-header .nav-cta,header.stoom-unified-header .menu-toggle,header.stoom-unified-header .mobile-menu{display:none!important}
        .stoom-unified-toggle{display:inline-grid!important;place-content:center!important;gap:5px!important;width:44px!important;height:44px!important;flex:0 0 44px!important;padding:0!important;margin:0!important;border:1px solid #8eeaff5c!important;border-radius:13px!important;background:#8eeaff14!important;color:#8eeaff!important;cursor:pointer!important}
        .stoom-unified-toggle span{display:block;width:20px;height:2px;background:currentColor;border-radius:999px;transition:transform .2s,opacity .2s}
        .stoom-unified-toggle[aria-expanded="true"] span:nth-child(1){transform:translateY(7px) rotate(45deg)}
        .stoom-unified-toggle[aria-expanded="true"] span:nth-child(2){opacity:0}
        .stoom-unified-toggle[aria-expanded="true"] span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
        .stoom-unified-menu:not([hidden]){display:block!important;position:fixed!important;top:var(--stoom-menu-top,100px)!important;left:0!important;right:0!important;width:100%!important;max-height:calc(100vh - var(--stoom-menu-top,100px))!important;max-height:calc(100dvh - var(--stoom-menu-top,100px))!important;overflow-y:auto!important;overscroll-behavior:contain;z-index:1001!important;background:linear-gradient(180deg,#05121b,#081923)!important;border-bottom:1px solid #8eeaff38!important;box-shadow:0 24px 56px #0007!important;padding:16px 18px max(20px,env(safe-area-inset-bottom))!important;box-sizing:border-box!important;font-family:Montserrat,Arial,sans-serif!important}
        .stoom-unified-menu *{box-sizing:border-box}
        .stoom-unified-menu p{margin:0 0 11px!important;color:#8eeaff!important;font-size:10px!important;font-weight:800!important;letter-spacing:.11em!important;text-transform:uppercase!important}
        .stoom-unified-menu ul{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;margin:0!important;padding:0!important;list-style:none!important}
        .stoom-unified-menu li{margin:0!important;padding:0!important;min-width:0!important;list-style:none!important}
        .stoom-unified-menu a{min-height:46px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:9px 14px!important;margin:0!important;text-decoration:none!important;color:#e7f8ff!important;border:1px solid #8eeaff2e!important;border-radius:13px!important;background:#ffffff09!important;font:800 12px/1.35 Montserrat,Arial,sans-serif!important;letter-spacing:.025em!important;text-transform:uppercase!important;white-space:normal!important}
        .stoom-unified-menu a:after{content:"→";color:#8eeaff;font-size:16px}
        .stoom-unified-menu a.active,.stoom-unified-menu a:focus-visible,.stoom-unified-menu a.stoom-unified-route{color:#06131d!important;background:linear-gradient(135deg,#55d4ff,#8eeaff)!important;border-color:transparent!important}
        .stoom-unified-menu a.active:after,.stoom-unified-menu a:focus-visible:after,.stoom-unified-menu a.stoom-unified-route:after{color:#06131d}
        .stoom-unified-menu a.stoom-unified-route{justify-content:center!important;margin-top:8px!important}
        .stoom-unified-menu a.stoom-unified-route:after{content:"↗"}
        .stoom-unified-backdrop:not([hidden]){display:block!important;position:fixed!important;inset:0!important;z-index:999!important;background:#0008!important;border:0!important;margin:0!important;padding:0!important;width:100%!important;height:100%!important}
        body.stoom-unified-open{overflow:hidden!important}
        body.stoom-unified-open .mobile-actions{opacity:0!important;pointer-events:none!important}
      }
      @media(max-width:640px){.stoom-unified-menu ul{grid-template-columns:1fr!important;gap:7px!important}}
      @media(prefers-reduced-motion:reduce){.stoom-unified-toggle span{transition:none!important}}

      /* Une ligne discrète, commune à toutes les pages, pour les horaires du jour. */
      .stoom-store-strip{
        border-top:1px solid rgba(195,216,225,.12);
        background:rgba(195,216,225,.035);
        text-align:center;
      }
      header .stoom-store-status{
        display:flex;
        flex-wrap:wrap;
        align-items:center;
        justify-content:center;
        gap:2px 12px;
        width:fit-content;
        max-width:calc(100% - 24px);
        min-height:40px;
        box-sizing:border-box;
        margin:0 auto;
        padding:7px 0;
        color:#cfdae0;
        font:400 .82rem/1.45 Montserrat,Arial,sans-serif;
        letter-spacing:0;
        text-decoration:none;
        text-transform:none;
      }
      .stoom-store-label{
        display:inline-flex;
        align-items:center;
        gap:8px;
        white-space:nowrap;
      }
      .stoom-store-label strong{
        color:#e4ecf0;
        font:inherit;
        font-weight:650;
      }
      .stoom-store-dot{
        width:7px;
        height:7px;
        flex:0 0 7px;
        border-radius:50%;
        background:#a9bac4;
      }
      .stoom-store-status[data-state="open"] .stoom-store-dot{background:#91dcb0}
      .stoom-store-status[data-state="open"] strong{color:#a7e4c1}
      .stoom-store-status[data-state="closed"] .stoom-store-dot{background:#e2c697}
      .stoom-store-status[data-state="closed"] strong{color:#ecd8b7}
      .stoom-store-detail{white-space:nowrap}
      .stoom-store-detail::before{
        content:"·";
        margin-right:12px;
        color:#81949f;
      }
      header .stoom-store-status:hover{color:#fff}
      header .stoom-store-status:hover .stoom-store-detail{text-decoration:underline;text-underline-offset:3px}
      header .stoom-store-status:focus-visible{outline:2px solid #e2c697;outline-offset:3px;border-radius:3px}
      @media(max-width:480px){
        header .stoom-store-status{gap:1px 9px;font-size:.75rem}
        .stoom-store-detail::before{margin-right:9px}
      }
      @media(max-width:350px){
        header .stoom-store-status{column-gap:7px;font-size:.72rem}
        .stoom-store-detail::before{margin-right:7px}
      }

      /* STOOM : le même logo sur tous les en-têtes et le footer. */
      body a.logo.stoom-new-logo,
      body a.legal-logo.stoom-new-logo,
      body a.stoom-footer-logo.stoom-new-logo{
        display:inline-flex !important;
        align-items:center !important;
        flex-shrink:0;
        gap:0 !important;
        min-width:0 !important;
      }
      body .stoom-new-logo > img.stoom-brand-image{
        display:block !important;
        width:168px !important;
        height:auto !important;
        max-width:100% !important;
        max-height:none !important;
        object-fit:contain !important;
        border:0 !important;
        border-radius:3px !important;
        margin:0 !important;
        padding:0 !important;
        box-shadow:none !important;
      }
      body a.stoom-footer-logo.stoom-new-logo > img.stoom-brand-image{
        width:190px !important;
      }
      body .age-logo.stoom-new-logo{
        width:min(220px,100%) !important;
        height:auto !important;
        margin:0 auto 18px !important;
        background:none !important;
        box-shadow:none !important;
        border-radius:0 !important;
      }
      body .age-logo.stoom-new-logo > img.stoom-brand-image{
        width:100% !important;
      }
      @media(max-width:980px){
        body a.logo.stoom-new-logo > img.stoom-brand-image,
        body a.legal-logo.stoom-new-logo > img.stoom-brand-image{
          width:clamp(128px,36vw,154px) !important;
        }
      }
      .stoom-site-footer{
        position:relative !important;
        margin:0 !important;
        padding:56px 0 0 !important;
        background:#04131c !important;
        border-top:1px solid rgba(142,234,255,.18) !important;
        color:#eaf8ff !important;
        font-family:Montserrat,Arial,sans-serif !important;
      }

      .stoom-site-footer,
      .stoom-site-footer *{
        box-sizing:border-box !important;
      }

      .stoom-site-footer .container{
        width:min(1220px,calc(100% - 28px)) !important;
        margin:0 auto !important;
      }

      .stoom-footer-grid{
        display:grid !important;
        grid-template-columns:1.28fr .9fr 1.1fr .88fr !important;
        align-items:start !important;
        gap:36px !important;
        padding:0 0 42px !important;
      }

      .stoom-footer-grid > *{
        display:block !important;
        align-self:start !important;
        margin:0 !important;
        padding:0 !important;
        min-width:0 !important;
      }

      .stoom-footer-brand{
        max-width:340px !important;
      }

      .stoom-footer-logo{
        display:inline-flex !important;
        align-items:center !important;
        gap:11px !important;
        margin:0 0 17px !important;
        padding:0 !important;
        color:#fff !important;
        text-decoration:none !important;
      }

      .stoom-footer-mark{
        width:42px !important;
        height:42px !important;
        min-width:42px !important;
        min-height:42px !important;
        display:flex !important;
        align-items:center !important;
        justify-content:center !important;
        flex:0 0 42px !important;
        margin:0 !important;
        padding:0 !important;
        overflow:visible !important;
        border-radius:15px !important;
        background:linear-gradient(135deg,#55d4ff,#8eeaff) !important;
        color:#06131d !important;
        font-family:Arial,Helvetica,sans-serif !important;
        font-size:1.12rem !important;
        font-weight:950 !important;
        line-height:1 !important;
        text-indent:0 !important;
        text-align:center !important;
        letter-spacing:0 !important;
        text-transform:none !important;
        box-shadow:0 0 25px rgba(85,212,255,.18) !important;
      }

      .stoom-footer-logo-copy{
        display:block !important;
        margin:0 !important;
        padding:0 !important;
        line-height:1 !important;
      }

      .stoom-footer-logo-copy strong{
        display:block !important;
        margin:0 !important;
        padding:0 !important;
        color:#fff !important;
        font-size:1.5rem !important;
        font-weight:950 !important;
        line-height:.86 !important;
        letter-spacing:2px !important;
      }

      .stoom-footer-logo-copy small{
        display:block !important;
        margin:5px 0 0 !important;
        padding:0 !important;
        color:#8eeaff !important;
        font-size:.57rem !important;
        font-weight:900 !important;
        line-height:1 !important;
        letter-spacing:.15em !important;
        text-transform:uppercase !important;
      }

      .stoom-footer-brand p{
        margin:0 !important;
        color:#b9d0db !important;
        font-size:.82rem !important;
        font-weight:600 !important;
        line-height:1.7 !important;
      }

      .stoom-footer-adult{
        display:inline-flex !important;
        align-items:center !important;
        margin:16px 0 0 !important;
        padding:8px 10px !important;
        border:1px solid rgba(142,234,255,.20) !important;
        border-radius:999px !important;
        color:#d9f5ff !important;
        background:rgba(142,234,255,.06) !important;
        font-size:.57rem !important;
        font-weight:900 !important;
        line-height:1 !important;
        letter-spacing:.055em !important;
        text-transform:uppercase !important;
      }

      .stoom-footer-title{
        display:block !important;
        margin:4px 0 15px !important;
        padding:0 !important;
        color:#8eeaff !important;
        font-size:.59rem !important;
        font-weight:950 !important;
        line-height:1.2 !important;
        letter-spacing:.11em !important;
        text-transform:uppercase !important;
      }

      .stoom-footer-list{
        display:grid !important;
        gap:9px !important;
        margin:0 !important;
        padding:0 !important;
        list-style:none !important;
      }

      .stoom-footer-list li{
        display:block !important;
        margin:0 !important;
        padding:0 !important;
      }

      .stoom-footer-list a,
      .stoom-footer-list button{
        display:inline !important;
        margin:0 !important;
        padding:0 !important;
        border:0 !important;
        background:transparent !important;
        color:#d9edf5 !important;
        font:inherit !important;
        font-size:.78rem !important;
        font-weight:650 !important;
        line-height:1.5 !important;
        text-align:left !important;
        text-decoration:none !important;
        cursor:pointer !important;
      }

      .stoom-footer-list a:hover,
      .stoom-footer-list a:focus-visible,
      .stoom-footer-list button:hover,
      .stoom-footer-list button:focus-visible{
        color:#8eeaff !important;
        outline:none !important;
      }

      .stoom-footer-address{
        display:block !important;
        margin:0 !important;
        padding:0 !important;
        color:#d9edf5 !important;
        font-family:inherit !important;
        font-size:.78rem !important;
        font-style:normal !important;
        font-weight:650 !important;
        line-height:1.65 !important;
      }

      .stoom-footer-contact{
        display:grid !important;
        gap:2px !important;
        margin:12px 0 0 !important;
        padding:0 !important;
      }

      .stoom-footer-contact a{
        display:block !important;
        margin:0 !important;
        padding:0 !important;
        color:#d9edf5 !important;
        font-size:.78rem !important;
        font-weight:700 !important;
        line-height:1.7 !important;
        text-decoration:none !important;
      }

      .stoom-footer-contact a:hover,
      .stoom-footer-contact a:focus-visible{
        color:#8eeaff !important;
        outline:none !important;
      }

      .stoom-site-footer .stoom-footer-signature{
        display:flex !important;
        justify-content:center !important;
        align-items:center !important;
        width:100% !important;
        padding:21px 16px calc(21px + env(safe-area-inset-bottom)) !important;
        margin:0 !important;
        border-top:1px solid rgba(255,255,255,.13) !important;
        background:transparent !important;
      }
      .stoom-site-footer .stoom-footer-signature a{
        display:inline-flex !important;
        align-items:center !important;
        justify-content:center !important;
        gap:13px !important;
        max-width:100% !important;
        color:#dcebf1 !important;
        text-decoration:none !important;
        font-family:inherit !important;
        font-size:clamp(.72rem,1.4vw,.88rem) !important;
        font-weight:550 !important;
        line-height:1.55 !important;
        text-align:center !important;
      }
      .stoom-site-footer .stoom-footer-signature svg{
        display:block !important;
        width:60px !important;
        height:31px !important;
        flex:0 0 60px !important;
        color:#dcebf1 !important;
      }
      .stoom-site-footer .stoom-footer-signature strong{
        color:inherit !important;
        font-weight:800 !important;
        text-decoration:underline !important;
        text-underline-offset:4px !important;
      }
      .stoom-site-footer .stoom-footer-signature a:hover,
      .stoom-site-footer .stoom-footer-signature a:focus-visible{
        color:#8eeaff !important;
      }
      .stoom-site-footer .stoom-footer-signature a:focus-visible{
        outline:2px solid #8eeaff !important;
        outline-offset:5px !important;
      }
      @media(max-width:640px){
        .stoom-site-footer .stoom-footer-signature{padding:18px 12px calc(18px + env(safe-area-inset-bottom)) !important}
        .stoom-site-footer .stoom-footer-signature a{gap:9px !important;font-size:.73rem !important}
        .stoom-site-footer .stoom-footer-signature svg{width:46px !important;height:25px !important;flex-basis:46px !important}
      }

      .stoom-footer-basalt{
        margin:18px 0 0 !important;
        padding:15px 0 0 !important;
        border-top:1px solid rgba(255,255,255,.10) !important;
        color:#9db9c5 !important;
        font-size:.68rem !important;
        font-weight:650 !important;
        line-height:1.55 !important;
      }

      .stoom-footer-basalt b{
        color:#8eeaff !important;
        font-weight:900 !important;
        letter-spacing:.04em !important;
      }

      .stoom-footer-bottom{
        display:flex !important;
        align-items:center !important;
        justify-content:space-between !important;
        gap:16px !important;
        margin:0 !important;
        padding:18px 0 calc(18px + env(safe-area-inset-bottom)) !important;
        border-top:1px solid rgba(255,255,255,.10) !important;
        color:#9db9c5 !important;
        font-size:.66rem !important;
        font-weight:650 !important;
        line-height:1.55 !important;
      }

      .stoom-footer-legal{
        display:flex !important;
        align-items:center !important;
        justify-content:flex-end !important;
        flex-wrap:wrap !important;
        gap:8px 14px !important;
        margin:0 !important;
        padding:0 !important;
      }

      .stoom-footer-legal a,
      .stoom-footer-legal button{
        margin:0 !important;
        padding:0 !important;
        border:0 !important;
        background:transparent !important;
        color:#c9e8f3 !important;
        font:inherit !important;
        font-size:.66rem !important;
        font-weight:750 !important;
        line-height:1.4 !important;
        text-decoration:none !important;
        cursor:pointer !important;
      }

      .stoom-footer-legal a:hover,
      .stoom-footer-legal a:focus-visible,
      .stoom-footer-legal button:hover,
      .stoom-footer-legal button:focus-visible{
        color:#8eeaff !important;
        outline:none !important;
      }

      .stoom-cookie-layer{
        position:fixed !important;
        z-index:99998 !important;
        right:16px !important;
        bottom:16px !important;
        left:16px !important;
        display:flex !important;
        justify-content:center !important;
        pointer-events:none !important;
        font-family:Montserrat,Arial,sans-serif !important;
      }

      .stoom-cookie-layer[hidden]{display:none !important}

      .stoom-cookie-panel{
        width:min(100%,730px) !important;
        margin:0 !important;
        padding:22px !important;
        border:1px solid rgba(142,234,255,.28) !important;
        border-radius:22px !important;
        background:linear-gradient(145deg,rgba(7,29,40,.985),rgba(3,15,23,.985)) !important;
        box-shadow:0 28px 86px rgba(0,0,0,.52) !important;
        color:#edfaff !important;
        pointer-events:auto !important;
      }

      .stoom-cookie-kicker{
        display:block !important;
        margin:0 0 8px !important;
        color:#8eeaff !important;
        font-size:.58rem !important;
        font-weight:950 !important;
        line-height:1.2 !important;
        letter-spacing:.1em !important;
        text-transform:uppercase !important;
      }

      .stoom-cookie-panel h2{
        margin:0 !important;
        color:#fff !important;
        font-family:Georgia,serif !important;
        font-size:clamp(1.55rem,4vw,2.15rem) !important;
        font-weight:400 !important;
        line-height:1 !important;
      }

      .stoom-cookie-panel p{
        max-width:660px !important;
        margin:12px 0 0 !important;
        color:#c7dce5 !important;
        font-size:.80rem !important;
        font-weight:600 !important;
        line-height:1.65 !important;
      }

      .stoom-cookie-panel a{
        color:#8eeaff !important;
        text-decoration:underline !important;
        text-underline-offset:3px !important;
      }

      .stoom-cookie-actions{
        display:flex !important;
        flex-wrap:wrap !important;
        gap:9px !important;
        margin:18px 0 0 !important;
        padding:0 !important;
      }

      .stoom-cookie-btn{
        min-height:44px !important;
        display:inline-flex !important;
        align-items:center !important;
        justify-content:center !important;
        margin:0 !important;
        padding:0 14px !important;
        border:1px solid rgba(255,255,255,.18) !important;
        border-radius:13px !important;
        background:rgba(255,255,255,.06) !important;
        color:#f2fbff !important;
        font:inherit !important;
        font-size:.68rem !important;
        font-weight:900 !important;
        line-height:1 !important;
        letter-spacing:.02em !important;
        text-transform:uppercase !important;
        cursor:pointer !important;
      }

      .stoom-cookie-btn:hover,
      .stoom-cookie-btn:focus-visible{
        border-color:#8eeaff !important;
        background:rgba(142,234,255,.13) !important;
        outline:none !important;
      }

      .stoom-cookie-btn-primary{
        border-color:transparent !important;
        background:linear-gradient(135deg,#55d4ff,#8eeaff) !important;
        color:#06131d !important;
      }

      .stoom-cookie-preferences{
        display:none !important;
        margin:18px 0 0 !important;
        padding:16px 0 0 !important;
        border-top:1px solid rgba(255,255,255,.12) !important;
      }

      .stoom-cookie-layer.is-customising .stoom-cookie-preferences{
        display:block !important;
      }

      .stoom-cookie-layer.is-customising .stoom-cookie-main-actions{
        display:none !important;
      }

      .stoom-cookie-choice{
        display:flex !important;
        align-items:flex-start !important;
        justify-content:space-between !important;
        gap:18px !important;
        margin:0 !important;
        padding:14px 0 !important;
        border-bottom:1px solid rgba(255,255,255,.09) !important;
      }

      .stoom-cookie-choice:first-child{padding-top:0 !important}
      .stoom-cookie-choice:last-child{padding-bottom:0 !important;border-bottom:0 !important}

      .stoom-cookie-choice strong{
        display:block !important;
        margin:0 !important;
        color:#fff !important;
        font-size:.78rem !important;
        font-weight:900 !important;
      }

      .stoom-cookie-choice span{
        display:block !important;
        margin:4px 0 0 !important;
        color:#b9d0db !important;
        font-size:.72rem !important;
        font-weight:600 !important;
        line-height:1.5 !important;
      }

      .stoom-cookie-switch{
        position:relative !important;
        display:inline-flex !important;
        align-items:center !important;
        gap:8px !important;
        flex:0 0 auto !important;
        margin:0 !important;
        color:#d9f5ff !important;
        font-size:.66rem !important;
        font-weight:850 !important;
        cursor:pointer !important;
      }

      .stoom-cookie-switch input{
        position:absolute !important;
        opacity:0 !important;
        pointer-events:none !important;
      }

      .stoom-cookie-switch i{
        position:relative !important;
        display:block !important;
        width:42px !important;
        height:24px !important;
        margin:0 !important;
        border:1px solid rgba(255,255,255,.25) !important;
        border-radius:999px !important;
        background:rgba(255,255,255,.10) !important;
        transition:.2s !important;
      }

      .stoom-cookie-switch i::after{
        content:"" !important;
        position:absolute !important;
        top:3px !important;
        left:3px !important;
        width:16px !important;
        height:16px !important;
        border-radius:50% !important;
        background:#eaf8ff !important;
        transition:.2s !important;
      }

      .stoom-cookie-switch input:checked + i{
        border-color:#8eeaff !important;
        background:#55d4ff !important;
      }

      .stoom-cookie-switch input:checked + i::after{
        transform:translateX(18px) !important;
        background:#06131d !important;
      }

      .stoom-cookie-custom-actions{
        display:flex !important;
        gap:9px !important;
        margin:16px 0 0 !important;
        padding:0 !important;
      }


      /* Confidentialité : même finition verre et champagne que la fenêtre de majorité. */
      .stoom-cookie-panel{position:relative!important;isolation:isolate;box-sizing:border-box!important;border:1px solid rgba(188,218,230,.30)!important;border-radius:22px!important;background:radial-gradient(ellipse at 98% 95%,rgba(42,104,124,.19),transparent 58%),linear-gradient(150deg,#102a37,#071925 48%,#071923 83%,#15313e)!important;box-shadow:0 20px 60px #0009,inset 0 0 24px #8bd1e210!important;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}
      .stoom-cookie-panel .stoom-cookie-main,.stoom-cookie-panel .stoom-cookie-preferences{position:relative;z-index:1}
      .stoom-cookie-panel .stoom-cookie-kicker{color:#e6c797!important;letter-spacing:.13em!important}
      .stoom-cookie-panel h2{color:#f3d9ac!important;font-family:Montserrat,Arial,sans-serif!important;font-weight:750!important;letter-spacing:-.035em!important;line-height:1.13!important}
      .stoom-cookie-panel p{color:#d7e4ea!important;font-weight:500!important}
      .stoom-cookie-panel a{color:#e8c99a!important}
      .stoom-cookie-panel .stoom-cookie-main-actions{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}
      .stoom-cookie-layer.is-customising .stoom-cookie-main-actions{display:none!important}
      .stoom-cookie-panel .stoom-cookie-btn{min-height:48px!important;border-radius:10px!important;letter-spacing:.01em!important;text-transform:none!important;font-size:.82rem!important}
      .stoom-cookie-panel [data-cookie-action="accept"],.stoom-cookie-panel [data-cookie-action="reject"]{border:1px solid #e8c99a!important;background:linear-gradient(115deg,#c5a06d,#f2dcb7 48%,#c9aa7e)!important;color:#091923!important;box-shadow:inset 0 0 9px #fff2cc33!important;font-weight:750!important}
      .stoom-cookie-panel [data-cookie-action="customise"],.stoom-cookie-panel [data-cookie-action="back"]{background:#071722!important;border:1px solid #a9c5d160!important;color:#edf4f7!important;font-weight:650!important}
      .stoom-cookie-panel [data-cookie-action="save"]{border:1px solid #e8c99a!important;background:linear-gradient(115deg,#c5a06d,#f2dcb7 48%,#c9aa7e)!important;color:#091923!important}
      .stoom-cookie-panel .stoom-cookie-btn:hover{filter:brightness(1.05)}
      .stoom-cookie-panel .stoom-cookie-btn:focus-visible,.stoom-cookie-panel a:focus-visible,.stoom-cookie-panel input:focus-visible + i{outline:2px solid #fff3d4!important;outline-offset:3px!important}
      .stoom-cookie-panel .stoom-cookie-switch input:checked + i{background:#e1c396!important;border-color:#e1c396!important}
      .stoom-cookie-panel .stoom-cookie-switch input:checked + i::after{background:#071923!important}
      .stoom-cookie-glass{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:2}
      @media(max-width:640px){.stoom-cookie-panel{border-radius:19px!important;max-height:calc(100dvh - 20px);padding:19px!important}.stoom-cookie-panel .stoom-cookie-main-actions{grid-template-columns:1fr!important}.stoom-cookie-panel .stoom-cookie-btn{min-height:46px!important}}
      @media(max-height:500px){.stoom-cookie-panel{overflow-y:auto!important}.stoom-cookie-glass{display:none!important}}
      @media(prefers-reduced-motion:reduce){.stoom-cookie-glass{display:none!important}}


      /* STOOM : micro-reflets localisés sur les visuels de gamme uniquement. */
      body main .brand-visual.stoom-immersive.stoom-header-glass{
        border:1px solid rgba(187,218,228,.32)!important;
        box-shadow:0 16px 42px rgba(0,0,0,.25)!important;
      }
      body main .brand-visual.stoom-immersive.stoom-header-glass::after{box-shadow:none!important}
      body main .stoom-header-glass{isolation:isolate}
      /* Les reflets restent localisés ; le halo peut dépasser du cadre sans être rogné. */
      body main[data-scene-refined] .brand-visual.stoom-immersive.stoom-header-glass{overflow:visible!important}
      body main[data-scene-refined] .brand-visual.stoom-immersive.stoom-header-glass > img{border-radius:inherit}
      body main .stoom-header-glass .stoom-brand-reflection g{mix-blend-mode:normal}

      body main .stoom-header-glass > .stoom-brand-reflection{
        display:block!important;position:absolute!important;inset:0!important;
        width:100%!important;height:100%!important;max-width:none!important;
        overflow:visible;pointer-events:none!important;z-index:5!important;
      }
      @media(prefers-reduced-motion:reduce){body main .stoom-brand-reflection{display:none!important}}

      .stoom-map-consent{
        min-height:inherit !important;
        height:100% !important;
        display:flex !important;
        align-items:center !important;
        justify-content:center !important;
        margin:0 !important;
        padding:28px !important;
        border:1px solid rgba(142,234,255,.22) !important;
        border-radius:inherit !important;
        background:radial-gradient(circle at 50% 0%,rgba(85,212,255,.14),transparent 55%),#071720 !important;
        color:#eaf8ff !important;
        text-align:center !important;
        font-family:Montserrat,Arial,sans-serif !important;
      }

      .stoom-map-consent-inner{max-width:350px !important}

      .stoom-map-consent small{
        display:block !important;
        margin:0 0 8px !important;
        color:#8eeaff !important;
        font-size:.60rem !important;
        font-weight:950 !important;
        letter-spacing:.1em !important;
        text-transform:uppercase !important;
      }

      .stoom-map-consent strong{
        display:block !important;
        margin:0 !important;
        color:#fff !important;
        font-family:Georgia,serif !important;
        font-size:1.65rem !important;
        font-weight:400 !important;
        line-height:1 !important;
      }

      .stoom-map-consent p{
        margin:10px 0 16px !important;
        color:#bfd4de !important;
        font-size:.77rem !important;
        font-weight:600 !important;
        line-height:1.6 !important;
      }

      .stoom-map-consent button{
        min-height:42px !important;
        margin:0 !important;
        padding:0 14px !important;
        border:0 !important;
        border-radius:12px !important;
        background:linear-gradient(135deg,#55d4ff,#8eeaff) !important;
        color:#06131d !important;
        font:inherit !important;
        font-size:.66rem !important;
        font-weight:900 !important;
        letter-spacing:.02em !important;
        text-transform:uppercase !important;
        cursor:pointer !important;
      }

      @media(max-width:980px){
        .stoom-footer-grid{
          grid-template-columns:repeat(2,minmax(0,1fr)) !important;
          gap:31px !important;
        }

        .stoom-footer-bottom{
          align-items:flex-start !important;
          flex-direction:column !important;
        }

        .stoom-footer-legal{
          justify-content:flex-start !important;
        }
      }

      @media(max-width:640px){
        .stoom-site-footer{
          padding-top:42px !important;
          padding-bottom:78px !important;
        }

        .stoom-footer-grid{
          grid-template-columns:1fr !important;
          gap:27px !important;
          padding-bottom:31px !important;
        }

        .stoom-footer-bottom{font-size:.62rem !important}

        .stoom-footer-legal{gap:7px 12px !important}

        .stoom-cookie-layer{
          right:10px !important;
          bottom:10px !important;
          left:10px !important;
        }

        .stoom-cookie-panel{
          padding:18px !important;
          border-radius:19px !important;
        }

        .stoom-cookie-actions,
        .stoom-cookie-custom-actions{
          display:grid !important;
          grid-template-columns:1fr !important;
        }

        .stoom-cookie-btn{width:100% !important}

        .stoom-cookie-choice{gap:12px !important}

        .stoom-cookie-choice strong{font-size:.74rem !important}

        .stoom-cookie-choice span{font-size:.68rem !important}
      }

      @media(prefers-reduced-motion:reduce){
        .stoom-cookie-switch i,
        .stoom-cookie-switch i::after{
          transition:none !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function footerMarkup() {
    const year = new Date().getFullYear();

    return `
      <footer class="stoom-site-footer" aria-label="Pied de page">
        <div class="container stoom-footer-grid">

          <div class="stoom-footer-brand">
            <a class="stoom-footer-logo" href="index.html" aria-label="Retour à l'accueil STOOM">
              <div class="stoom-footer-mark" aria-hidden="true">S</div>
              <span class="stoom-footer-logo-copy">
                <strong>STOOM</strong>
                <small>Clermont-Ferrand</small>
              </span>
            </a>

            <p>Boutique spécialisée en cigarette électronique, e-liquides, matériel et conseils personnalisés à Clermont-Ferrand.</p>
            <span class="stoom-footer-adult">Produits de vapotage réservés aux majeurs</span>
          </div>

          <div class="stoom-footer-column" aria-label="Explorer">
            <span class="stoom-footer-title">Explorer</span>
            <ul class="stoom-footer-list">
              <li><a href="index.html">Accueil</a></li>
        <li><a href="liquides.html">E-liquides</a></li>
              <li><a href="puffs-rechargeables.html">Puffs rechargeables</a></li>
              <li><a href="materiel.html">Matériel</a></li>
              <li><a href="diy.html">DIY</a></li>
              <li><a href="economies.html">Économies</a></li>
              
              <li><a href="contact.html">Contact &amp; horaires</a></li>
            </ul>
          </div>

          <div class="stoom-footer-column" aria-label="Informations boutique">
            <span class="stoom-footer-title">La boutique</span>
            <address class="stoom-footer-address">
              109 B avenue Édouard Michelin<br>
              63100 Clermont-Ferrand
            </address>

            <div class="stoom-footer-contact">
              <a href="tel:0473273394">04 73 27 33 94</a>
              <a href="mailto:contactstoom63@gmail.com">contactstoom63@gmail.com</a>
              <a href="contact.html#horaires">Lun.–sam. 9 h–19 h sans interruption · Dimanche fermé</a>
            </div>
          </div>

          <div class="stoom-footer-column" aria-label="Réseaux et informations">
            <span class="stoom-footer-title">Suivre STOOM</span>
            <ul class="stoom-footer-list">
              <li><a href="https://www.instagram.com/stoomclermontferrand/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.google.com/search?q=STOOM+Cigarettes+%C3%A9lectronique+Clermont-Ferrand+avis" target="_blank" rel="noopener noreferrer">Avis Google</a></li>
              <li><a href="contact.html#trajet">Bus, tram &amp; itinéraire</a></li>
              <li><a href="contact.html#agglomeration">Accès depuis l’agglomération</a></li>
            </ul>
          </div>

        </div>

        <div class="container stoom-footer-bottom">
          <span>© ${year} STOOM · SAS au capital de 1 500 € · Pas de vente en ligne</span>

          <div class="stoom-footer-legal" aria-label="Informations légales">
            <a href="mentions-legales.html">Mentions légales</a>
            <a href="politique-confidentialite.html">Confidentialité</a>
            <a href="politique-cookies.html">Cookies</a>
            
            <button type="button" data-open-cookie-settings>Gérer mes cookies</button>
          </div>
        </div>
        <div class="stoom-footer-signature">
          <a href="https://www.basalte-web.fr/" target="_blank" rel="noopener noreferrer" aria-label="Fait avec amour en Auvergne par basalte-web — découvrir le site">
            <svg viewBox="0 0 96 48" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <path d="M3 42h90L78 25c-5-6-10-15-17-15-8 0-15 13-22 20l-5 5-9-6c-4-3-7-2-11 2L3 42Z"/>
              <path d="M61 10V2"/>
            </svg>
            <span>Fait avec <span class="stoom-footer-heart">❤️</span> en Auvergne par <strong>basalte-web</strong></span>
          </a>
        </div>
      </footer>
    `;
  }

  function injectFooter() {
    const existing = document.querySelector("footer");

    if (existing) {
      existing.outerHTML = footerMarkup();
    } else {
      document.body.insertAdjacentHTML("beforeend", footerMarkup());
    }
  }

  function repairLegalHeaderLogo() {
    document.querySelectorAll(".legal-mark").forEach(function (mark) {
      mark.style.setProperty("display", "flex", "important");
      mark.style.setProperty("align-items", "center", "important");
      mark.style.setProperty("justify-content", "center", "important");
      mark.style.setProperty("width", "42px", "important");
      mark.style.setProperty("height", "42px", "important");
      mark.style.setProperty("min-width", "42px", "important");
      mark.style.setProperty("min-height", "42px", "important");
      mark.style.setProperty("flex", "0 0 42px", "important");
      mark.style.setProperty("margin", "0", "important");
      mark.style.setProperty("padding", "0", "important");
      mark.style.setProperty("overflow", "visible", "important");
      mark.style.setProperty("line-height", "1", "important");
      mark.style.setProperty("font-size", "1.12rem", "important");
      mark.style.setProperty("letter-spacing", "0", "important");
      mark.style.setProperty("text-indent", "0", "important");
      mark.style.setProperty("text-align", "center", "important");
      mark.style.setProperty("text-transform", "none", "important");
    });
  }

  function applyBrandLogo() {
    // Le logo actuel reste disponible si la nouvelle image ne peut pas être chargée.
    const picture = new Image();
    picture.alt = "STOOM Clermont-Ferrand · Depuis 2013";
    picture.width = 844;
    picture.height = 366;
    picture.className = "stoom-brand-image";
    picture.onload = function () {
      document.querySelectorAll("a.logo, a.legal-logo, a.stoom-footer-logo, .age-logo").forEach(function (element) {
        if (element.classList.contains("stoom-new-logo")) return;
        element.replaceChildren(picture.cloneNode(false));
        element.classList.add("stoom-new-logo");
      });
    };
    picture.src = "/uploads/stoom-logo-anime.svg";
  }

  function loadTagManager() {
    if (!preferences.analytics) return;
    if (document.querySelector('script[data-stoom-gtm="true"]')) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.dataset.stoomGtm = "true";
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(CONFIG.gtmId);

    document.head.appendChild(script);
  }

  function mapPlaceholder(frame) {
    let placeholder = frame.nextElementSibling;

    if (!placeholder || !placeholder.classList.contains("stoom-map-consent")) {
      placeholder = document.createElement("div");
      placeholder.className = "stoom-map-consent";
      placeholder.innerHTML = `
        <div class="stoom-map-consent-inner">
          <small>Contenu externe</small>
          <strong>Google Maps</strong>
          <p>La carte est désactivée jusqu’à votre accord. Aucun contenu Google Maps ne sera chargé sans votre choix.</p>
          <button type="button">Afficher la carte</button>
        </div>
      `;

      frame.insertAdjacentElement("afterend", placeholder);

      placeholder.querySelector("button").addEventListener("click", function () {
        preferences.maps = true;
        saveConsent(preferences);
        applyPreferences();
      });
    }

    return placeholder;
  }

  function manageMaps() {
    document.querySelectorAll("iframe[data-stoom-map]").forEach(function (frame) {
      const source = frame.getAttribute("data-src");
      const placeholder = mapPlaceholder(frame);

      if (preferences.maps && source) {
        if (frame.getAttribute("src") !== source) {
          frame.setAttribute("src", source);
        }

        frame.hidden = false;
        placeholder.hidden = true;
      } else {
        frame.setAttribute("src", "about:blank");
        frame.hidden = true;
        placeholder.hidden = false;
      }
    });
  }

  function applyPreferences() {
    document.documentElement.dataset.stoomAnalytics = preferences.analytics ? "granted" : "denied";
    document.documentElement.dataset.stoomMaps = preferences.maps ? "granted" : "denied";

    manageMaps();
    loadTagManager();
  }


  function stoomCookieGlass(layer) {
    const svg=layer.querySelector(".stoom-cookie-glass");
    const panel=layer.querySelector(".stoom-cookie-panel");
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(!svg||!panel||reduced.matches)return;
    const ns="http://www.w3.org/2000/svg";
    const make=(tag,attrs,parent)=>{const e=document.createElementNS(ns,tag);Object.keys(attrs||{}).forEach(k=>e.setAttribute(k,attrs[k]));parent.appendChild(e);return e;};
    const defs=make("defs",{},svg);
    const gradient=make("radialGradient",{id:"stoom-cookie-halo"},defs);
    [[0,"#fff9e7",.76],[.12,"#ffe3a2",.47],[.35,"#ffc46a",.19],[.68,"#efab52",.045],[1,"#e8a64d",0]].forEach(v=>make("stop",{offset:v[0],"stop-color":v[1],"stop-opacity":v[2]},gradient));
    const guide=make("path",{fill:"none",stroke:"none"},svg);
    const lights=[.13,.63].map((phase,j)=>{
      const group=make("g",{},svg);
      const tail=Array.from({length:12},(_,k)=>{
        const strength=Math.pow((k+1)/12,2.1);
        return make("path",{fill:"none","stroke-linecap":"round",stroke:k>8?"#fff0c9":"#efbd76","stroke-width":(.32+.45*strength).toFixed(2),opacity:(.045+.78*strength).toFixed(3)},group);
      });
      const head=make("g",{},group);
      make("ellipse",{rx:"13",ry:"8",fill:"url(#stoom-cookie-halo)"},head);
      make("ellipse",{rx:"2.3",ry:".65",fill:"#fffef2",opacity:".98"},head);
      return {phase,group,tail,head,scale:j===0?1:.76};
    });
    let w=0,h=0,length=0,raf=0,start=null,last=0;
    function geometry(){
      const W=svg.clientWidth,H=svg.clientHeight;
      if(W<2||H<2)return false;
      if(W===w&&H===h&&length)return true;
      w=W;h=H;svg.setAttribute("viewBox","0 0 "+w+" "+h);
      const x=.35,y=.35,X=w-.35,Y=h-.35,R=Math.min(parseFloat(getComputedStyle(panel).borderTopLeftRadius)||19,(w-1)/2,(h-1)/2);
      guide.setAttribute("d","M"+(x+R)+" "+y+" H"+(X-R)+" A"+R+" "+R+" 0 0 1 "+X+" "+(y+R)+" V"+(Y-R)+" A"+R+" "+R+" 0 0 1 "+(X-R)+" "+Y+" H"+(x+R)+" A"+R+" "+R+" 0 0 1 "+x+" "+(Y-R)+" V"+(y+R)+" A"+R+" "+R+" 0 0 1 "+(x+R)+" "+y+" Z");
      length=guide.getTotalLength();return length>0;
    }
    const point=d=>guide.getPointAtLength(((d%length)+length)%length);
    function frame(now){
      raf=0;if(!layer.isConnected||layer.hidden||reduced.matches||document.hidden){start=null;return;}
      if(start===null)start=now;
      if(now-last>=25&&geometry()){
        last=now;const t=(now-start)/1000;
        lights.forEach(light=>{
          const pos=((t/16.5+light.phase)%1)*length,trail=28*light.scale;
          light.group.setAttribute("opacity",String(light.scale));
          light.tail.forEach((seg,k)=>{const a=pos-trail+trail*k/12,b=a+trail/12;const pts=[point(a),point((a+b)/2),point(b)];seg.setAttribute("d","M"+pts.map(v=>v.x.toFixed(2)+" "+v.y.toFixed(2)).join(" L"));});
          const p=point(pos),b=point(pos-.65),a=point(pos+.65);
          light.head.setAttribute("transform","translate("+p.x.toFixed(2)+" "+p.y.toFixed(2)+") rotate("+Math.atan2(a.y-b.y,a.x-b.x)*180/Math.PI+") scale("+light.scale+")");
        });
      }
      raf=requestAnimationFrame(frame);
    }
    function sync(){
      if(layer.hidden||document.hidden||reduced.matches){if(raf)cancelAnimationFrame(raf);raf=0;start=null;return;}
      if(!raf)raf=requestAnimationFrame(frame);
    }
    new MutationObserver(sync).observe(layer,{attributes:true,attributeFilter:["hidden"]});
    document.addEventListener("visibilitychange",sync);
    if(reduced.addEventListener)reduced.addEventListener("change",sync);
    sync();
  }

  function buildCookieLayer() {
    const previous = document.getElementById("stoomCookieLayer");
    if (previous) return previous;

    const layer = document.createElement("div");
    layer.className = "stoom-cookie-layer";
    layer.id = "stoomCookieLayer";
    layer.hidden = true;

    layer.innerHTML = `
      <div class="stoom-cookie-panel" role="dialog" aria-modal="true" aria-labelledby="stoomCookieTitle">
        <svg class="stoom-cookie-glass" aria-hidden="true" focusable="false"></svg>
        <div class="stoom-cookie-main">
          <span class="stoom-cookie-kicker">Votre confidentialité</span>
          <h2 id="stoomCookieTitle">Vos choix, simplement.</h2>
          <p>
            STOOM utilise des cookies nécessaires au fonctionnement du site.
            Les statistiques et Google Maps ne sont activés qu’avec votre accord.
            Consultez notre <a href="politique-cookies.html">politique cookies</a>.
          </p>

          <div class="stoom-cookie-actions stoom-cookie-main-actions">
            <button class="stoom-cookie-btn stoom-cookie-btn-primary" type="button" data-cookie-action="accept">Tout accepter</button>
            <button class="stoom-cookie-btn" type="button" data-cookie-action="reject">Tout refuser</button>
            <button class="stoom-cookie-btn" type="button" data-cookie-action="customise">Personnaliser</button>
          </div>
        </div>

        <div class="stoom-cookie-preferences">
          <span class="stoom-cookie-kicker">Personnaliser</span>

          <div class="stoom-cookie-choice">
            <div>
              <strong>Fonctionnement essentiel</strong>
              <span>Mémorise votre majorité et vos choix de confidentialité. Toujours actif.</span>
            </div>
            <span class="stoom-cookie-switch" aria-label="Toujours actif"><i></i>Actif</span>
          </div>

          <div class="stoom-cookie-choice">
            <div>
              <strong>Mesure d’audience</strong>
              <span>Autorise Google Tag Manager afin de mesurer l’utilisation du site.</span>
            </div>
            <label class="stoom-cookie-switch">
              <input type="checkbox" data-cookie-preference="analytics">
              <i></i><span>Autoriser</span>
            </label>
          </div>

          <div class="stoom-cookie-choice">
            <div>
              <strong>Contenu externe : Google Maps</strong>
              <span>Autorise l’affichage de la carte interactive sur les pages qui en proposent une.</span>
            </div>
            <label class="stoom-cookie-switch">
              <input type="checkbox" data-cookie-preference="maps">
              <i></i><span>Autoriser</span>
            </label>
          </div>

          <div class="stoom-cookie-custom-actions">
            <button class="stoom-cookie-btn stoom-cookie-btn-primary" type="button" data-cookie-action="save">Enregistrer mes choix</button>
            <button class="stoom-cookie-btn" type="button" data-cookie-action="back">Retour</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(layer);
    stoomCookieGlass(layer);

    layer.querySelector('[data-cookie-action="accept"]').addEventListener("click", function () {
      preferences = { analytics: true, maps: true };
      saveConsent(preferences);
      applyPreferences();
      closeCookieLayer();
    });

    layer.querySelector('[data-cookie-action="reject"]').addEventListener("click", function () {
      preferences = { analytics: false, maps: false };
      saveConsent(preferences);
      applyPreferences();
      closeCookieLayer();
    });

    layer.querySelector('[data-cookie-action="customise"]').addEventListener("click", function () {
      layer.classList.add("is-customising");
      syncCookieForm();
    });

    layer.querySelector('[data-cookie-action="back"]').addEventListener("click", function () {
      layer.classList.remove("is-customising");
    });

    layer.querySelector('[data-cookie-action="save"]').addEventListener("click", function () {
      preferences = {
        analytics: layer.querySelector('[data-cookie-preference="analytics"]').checked,
        maps: layer.querySelector('[data-cookie-preference="maps"]').checked
      };

      saveConsent(preferences);
      applyPreferences();
      closeCookieLayer();
    });

    return layer;
  }

  function syncCookieForm() {
    const layer = buildCookieLayer();

    layer.querySelector('[data-cookie-preference="analytics"]').checked = preferences.analytics;
    layer.querySelector('[data-cookie-preference="maps"]').checked = preferences.maps;
  }

  function openCookieLayer(customise) {
    const layer = buildCookieLayer();

    syncCookieForm();
    layer.hidden = false;
    layer.classList.toggle("is-customising", customise === true);

    const target = customise
      ? layer.querySelector('[data-cookie-preference="analytics"]')
      : layer.querySelector('[data-cookie-action="accept"]');

    if (target) {
      window.setTimeout(function () {
        target.focus();
      }, 0);
    }
  }

  function closeCookieLayer() {
    const layer = document.getElementById("stoomCookieLayer");
    if (layer) layer.hidden = true;
  }

  function bindCookieButtons() {
    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-open-cookie-settings]");

      if (!trigger) return;

      event.preventDefault();
      openCookieLayer(true);
    });
  }


  function initBrandReflections() {
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(reduced.matches)return;
    const palette={
      origins:["#dba35d","#fff1d2"],flavourpower:["#79d7a2","#e9fff0"],
      maitrevapotier:["#d9b677","#fff2da"],jnr:["#47c8ff","#e8faff"],
      tornadoliq:["#b5ff18","#f2ffd0"],catvengers:["#ffc35e","#fff1c8"],
      alkimiya:["#b18aff","#fff0d9"],biggybear:["#f881bf","#fff0f8"],
      vapecity:["#ff51c5","#ffe5b6"],leperfectmatch:["#83b7ff","#ffe4f9"],
      petitnuage:["#8dddf4","#f1fbff"],powerjuice:["#b8ff47","#efffd2"],
      sixvape:["#65e7db","#e9fffb"],fighterfuel:["#ff9b46","#fff2cb"],
      peps:["#eb6d57","#ffe5cf"],vapeoflegend:["#b49aff","#fff1c9"],
      prestige:["#70d6b1","#e5fff2"],liquideo:["#ac8bf7","#f5eaff"],
      mexicancartel:["#f6a64e","#fff1cf"],shojo:["#ff78d0","#fff0fa"],
      cebueno:["#e5af6d","#fff1d6"],fruityfuel:["#ff9c6a","#fff0d4"],
      lafabriquefrancaise:["#d7a06e","#fff1de"],kungfruits:["#ff4f9f","#fff0f8"],neonlabs:["#ef55b7","#fff0fa"],
      "fp-addict":["#e96dff","#f9eaff"],"fp-fruites":["#ff8b67","#fff0cf"],
      "fp-frais":["#56dcce","#e6fffa"],"fp-classiques":["#cda56c","#fff1d6"],
      "fp-energy":["#b4ef3f","#efffcf"],"fp-gourmands":["#e9b579","#fff1d8"],
      "fp-ivresse":["#c888f4","#f9ebff"]
    };
    const targets=[];
    document.querySelectorAll("main[data-universe] .brand-hero .brand-visual.stoom-immersive").forEach(el=>{
      const key=el.closest("main[data-universe]").dataset.universe;
      if(palette[key])targets.push({el,key});
    });
    Object.keys(palette).filter(k=>k.startsWith("fp-")).forEach(key=>{
      document.querySelectorAll("main ."+key+"-hero").forEach(el=>targets.push({el,key,full:true}));
    });
    if(!targets.length)return;
    const ns="http://www.w3.org/2000/svg";
    function make(tag,attrs,parent){const n=document.createElementNS(ns,tag);Object.entries(attrs||{}).forEach(([k,v])=>n.setAttribute(k,String(v)));if(parent)parent.appendChild(n);return n;}
    const scenes=targets.filter(t=>!t.el.querySelector(".stoom-brand-reflection")).map((t,index)=>{
      if(getComputedStyle(t.el).position==="static")t.el.style.position="relative";
      t.el.classList.add("stoom-header-glass");
      const svg=make("svg",{class:"stoom-brand-reflection","aria-hidden":"true",focusable:"false"},t.el);
      const defs=make("defs",{},svg);
      const guide=make("path",{fill:"none",stroke:"none"},svg);
      const isNeon=t.key==="neonlabs";
      const neonColors=[["#ff008e","#ffd6f1"],["#efff00","#fbffb0"],["#ffffff","#ffffff"]];
      const lights=[.12,.48,.81].map((phase,j)=>{
        const [color,core]=isNeon?neonColors[j]:palette[t.key];
        const id="stoom-brand-halo-"+index+"-"+j;
        const grad=make("radialGradient",{id},defs);
        [[0,core,1],[.13,color,.9],[.32,color,.53],[.58,color,.19],[.82,color,.045],[1,color,0]].forEach(([offset,c,o])=>make("stop",{offset,"stop-color":c,"stop-opacity":o},grad));
        const inner=make("radialGradient",{id:id+"-inner"},defs);
        [[0,"#fffef7",1],[.25,core,1],[.58,color,.65],[1,color,0]].forEach(([offset,c,o])=>make("stop",{offset,"stop-color":c,"stop-opacity":o},inner));
        const group=make("g",{},svg);
        // Rémanence : la trace s'éteint progressivement après le passage du reflet.
        const wake=make("g",{style:"color:"+color+";filter:drop-shadow(0 0 "+(isNeon?3.5:2)+"px currentColor)"},group);
        const tail=Array.from({length:36},(_,k)=>{
          const strength=(k+1)/36;
          return make("path",{fill:"none",stroke:k>32?core:color,"stroke-width":(.30+(isNeon?1.35:.92)*Math.pow(strength,.8)).toFixed(2),"stroke-linecap":"round","stroke-linejoin":"round",opacity:0},wake);
        });
        const head=make("g",{},group);
        make("ellipse",{rx:isNeon?30:24,ry:isNeon?17:14,fill:"url(#"+id+")"},head);
        make("ellipse",{rx:12,ry:4.2,fill:"url(#"+id+"-inner)"},head);
        make("ellipse",{rx:4.1,ry:1.05,fill:"#fffef2",opacity:1},head);
        return {phase,group,tail,head,scale:isNeon?1:j===0?1:j===1?.90:.78};
      });
      return {...t,svg,guide,lights,w:0,h:0,length:0,visible:true};
    });
    function geometry(s){
      const w=s.svg.clientWidth,h=s.svg.clientHeight;
      if(w<8||h<8)return false;
      if(w===s.w&&h===s.h&&s.length)return true;
      s.w=w;s.h=h;s.svg.setAttribute("viewBox","0 0 "+w+" "+h);
      const x=3,y=3,X=w-3,Y=h-3;
      const rad=Math.max(.1,Math.min(parseFloat(getComputedStyle(s.el).borderTopLeftRadius)||.1,(w-6)/2,(h-6)/2));
      s.guide.setAttribute("d","M"+(x+rad)+" "+y+" H"+(X-rad)+" A"+rad+" "+rad+" 0 0 1 "+X+" "+(y+rad)+" V"+(Y-rad)+" A"+rad+" "+rad+" 0 0 1 "+(X-rad)+" "+Y+" H"+(x+rad)+" A"+rad+" "+rad+" 0 0 1 "+x+" "+(Y-rad)+" V"+(y+rad)+" A"+rad+" "+rad+" 0 0 1 "+(x+rad)+" "+y+" Z");
      s.length=s.guide.getTotalLength();return s.length>0;
    }
    function draw(s,light,t){
      const len=s.length,speed=72,pos=(t*speed+light.phase*len)%len;
      // Jusqu'à trois secondes de persistance, plafonnée pour éviter un contour entièrement éclairé.
      const duration=Math.min(3.0, len*.24/speed)*light.scale,trail=speed*duration;
      const point=d=>s.guide.getPointAtLength(((d%len)+len)%len);
      light.group.setAttribute("opacity",String(light.scale));
      light.tail.forEach((seg,k)=>{
        const a=pos-trail+trail*k/light.tail.length,b=a+trail/light.tail.length;
        const age=(pos-(a+b)/2)/speed;
        const remaining=Math.max(0,1-age/duration);
        const fade=remaining*remaining*(3-2*remaining);
        seg.setAttribute("opacity",(Math.pow(fade,1.25)*.96).toFixed(3));
        seg.setAttribute("d","M"+[point(a),point((a+b)/2),point(b)].map(v=>v.x.toFixed(2)+" "+v.y.toFixed(2)).join(" L"));
      });
      const p=point(pos),b=point(pos-.7),a=point(pos+.7);
      light.head.setAttribute("transform","translate("+p.x.toFixed(2)+" "+p.y.toFixed(2)+") rotate("+Math.atan2(a.y-b.y,a.x-b.x)*180/Math.PI+") scale("+light.scale+")");
    }
    let raf=0,last=0;
    function frame(now){
      raf=0;
      if(document.hidden||reduced.matches||!scenes.some(s=>s.visible&&s.el.isConnected))return;
      if(now-last>=25){last=now;scenes.forEach(s=>{if(s.visible&&s.el.isConnected&&geometry(s))s.lights.forEach(l=>draw(s,l,now/1000));});}
      raf=requestAnimationFrame(frame);
    }
    function sync(){
      if(document.hidden||reduced.matches||!scenes.some(s=>s.visible&&s.el.isConnected)){if(raf)cancelAnimationFrame(raf);raf=0;return;}
      if(!raf)raf=requestAnimationFrame(frame);
    }
    if("IntersectionObserver" in window){
      const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{const s=scenes.find(v=>v.el===e.target);if(s)s.visible=e.isIntersecting;});sync();},{rootMargin:"30px"});
      scenes.forEach(s=>observer.observe(s.el));
    }
    document.addEventListener("visibilitychange",sync);
    if(reduced.addEventListener)reduced.addEventListener("change",sync);
    sync();
  }

  function initStoreHours() {
    const header = document.querySelector("header");
    if (!header || header.querySelector("[data-stoom-store-status]")) return;

    const strip = document.createElement("div");
    strip.className = "stoom-store-strip";
    strip.innerHTML = `
      <a class="stoom-store-status" data-stoom-store-status data-state="unknown" href="contact.html#horaires">
        <span class="stoom-store-label"><span class="stoom-store-dot" aria-hidden="true"></span><strong data-store-status-label>Horaires boutique</strong></span>
        <span class="stoom-store-detail" data-store-status-detail>Lun.–sam. 9 h–19 h</span>
      </a>
    `;
    strip.querySelector("a").addEventListener("click", function () {
      const menuToggle = header.querySelector('.menu-toggle[aria-expanded="true"]');
      if (menuToggle) menuToggle.click();
    });
    const mobileMenu = header.querySelector(".mobile-menu");
    if (mobileMenu && mobileMenu.parentNode === header) header.insertBefore(strip, mobileMenu);
    else header.appendChild(strip);

    const script = document.createElement("script");
    script.src = "assets/store-hours.js?v=20261211-hours-v1";
    script.defer = true;
    document.head.appendChild(script);
  }


  function initUnifiedMobileMenu() {
    const header = document.querySelector("header");
    if (!header || header.querySelector(".stoom-unified-toggle")) return;
    const row = header.querySelector(".nav, .legal-nav") || header.firstElementChild;
    if (!row) return;
    header.classList.add("stoom-unified-header");
    row.classList.add("stoom-unified-row");
    const previous = header.querySelector(".mobile-menu a.active, .menu a.active, .menu a[aria-current]");
    const page = location.pathname.split("/").pop() || "index.html";
    const links = [["index.html","Accueil"],["liquides.html","E-liquides"],["puffs-rechargeables.html","Puffs rechargeables"],["materiel.html","Matériel"],["diy.html","DIY"],["economies.html","Économies"],["contact.html","Contact"]];
    const utility = new Set(["debuter.html","mentions-legales.html","confidentialite.html","politique-confidentialite.html","cookies.html"]);
    let active = links.some(x=>x[0]===page) ? page : /^jnr(?:-|\.)/.test(page) ? "puffs-rechargeables.html" : previous && links.some(x=>x[0]===previous.getAttribute("href")) ? previous.getAttribute("href") : utility.has(page) || header.classList.contains("legal-header") ? "" : "liquides.html";
    const button = document.createElement("button");
    button.type="button";button.className="stoom-unified-toggle";button.setAttribute("aria-controls","stoom-unified-menu");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Ouvrir le menu");
    button.innerHTML="<span></span><span></span><span></span>";
    row.appendChild(button);
    const menu=document.createElement("nav");
    menu.id="stoom-unified-menu";menu.className="stoom-unified-menu";menu.hidden=true;menu.setAttribute("aria-label","Navigation mobile");
    const title=document.createElement("p");title.textContent="Navigation STOOM";menu.appendChild(title);
    const list=document.createElement("ul");
    links.forEach(([href,label])=>{const li=document.createElement("li"),a=document.createElement("a");a.href=href;a.textContent=label;if(href===active){a.className="active";a.setAttribute("aria-current",href===page?"page":"true");}li.appendChild(a);list.appendChild(li);});
    menu.appendChild(list);
    const route=document.createElement("a");route.className="stoom-unified-route";route.textContent="Itinéraire";route.href="https://www.google.com/maps/dir/?api=1&destination=STOOM%2C%20109%20B%20avenue%20%C3%89douard%20Michelin%2C%2063100%20Clermont-Ferrand&travelmode=driving&dir_action=navigate";route.setAttribute("aria-label","Itinéraire en voiture vers STOOM");menu.appendChild(route);
    const backdrop=document.createElement("button");backdrop.type="button";backdrop.className="stoom-unified-backdrop";backdrop.hidden=true;backdrop.tabIndex=-1;backdrop.setAttribute("aria-label","Fermer le menu");
    document.body.append(backdrop,menu);
    const media=window.matchMedia("(max-width:980px)");
    const position=()=>{menu.style.setProperty("--stoom-menu-top",Math.max(0,Math.ceil(header.getBoundingClientRect().bottom))+"px");};
    const close=(focus=false)=>{menu.hidden=true;backdrop.hidden=true;button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Ouvrir le menu");document.body.classList.remove("stoom-unified-open");if(focus)button.focus();};
    const open=()=>{if(!media.matches)return;position();menu.hidden=false;backdrop.hidden=false;button.setAttribute("aria-expanded","true");button.setAttribute("aria-label","Fermer le menu");document.body.classList.add("stoom-unified-open");menu.querySelector("a").focus({preventScroll:true});};
    button.addEventListener("click",()=>menu.hidden?open():close(true));
    backdrop.addEventListener("click",()=>close(true));
    menu.addEventListener("click",e=>{if(e.target.closest("a"))close();});
    header.addEventListener("click",e=>{if(e.target.closest("[data-stoom-store-status]"))close();});
    document.addEventListener("keydown",e=>{if(menu.hidden)return;if(e.key==="Escape"){e.preventDefault();close(true);}else if(e.key==="Tab"){const focusables=[button,...menu.querySelectorAll("a")],first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
    window.addEventListener("resize",()=>{if(!media.matches)close();else if(!menu.hidden)position();});
    window.addEventListener("scroll",()=>{if(!menu.hidden)position();},{passive:true});
    if("ResizeObserver" in window)new ResizeObserver(()=>{if(!menu.hidden)position();}).observe(header);
  }

  function boot() {
    injectStyles();
    initStoreHours();
    initUnifiedMobileMenu();
    initBrandReflections();
    injectFooter();
    repairLegalHeaderLogo();
    applyBrandLogo();
    bindCookieButtons();
    buildCookieLayer();
    applyPreferences();

    if (!readStoredConsent()) {
      openCookieLayer(false);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }

  window.STOOMCookieConsent = {
    openPreferences: function () {
      openCookieLayer(true);
    },
    getPreferences: function () {
      return Object.assign({}, preferences);
    }
  };
})();
