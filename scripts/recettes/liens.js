/* Carte vers la fiche et retour au filtre de la gamme ou aux résultats de recherche. */
(() => {
  'use strict';
  const paths = __RECETTES__;
  const key = 'stoom:retour-liquide';
  function url(item) {
    return Object.hasOwn(paths, item.image) ? paths[item.image] : '';
  }
  function attributes(item) {
    const href = url(item);
    if (!href) return '';
    const label = String(item.nom + ' · ' + item.format).replace(/[&"<>]/g, c =>
      ({'&':'&amp;', '"':'&quot;', '<':'&lt;', '>':'&gt;'}[c]));
    return 'href="' + href + '" target="_blank" rel="noopener" aria-label="Voir la fiche ' + label + ' (nouvel onglet)"';
  }
  window.STOOMRecettes = { attributes, url };

  const field = id => document.getElementById(id);
  const fields = ['filterSelect', 'sortSelect', 'liquid-search', 'liquid-sort'];
  // Seule la gamme conserve les références de ses onglets. La fiche reste sans opener.
  const tabs = new Set();
  let channel;
  function watchReturns() {
    if (channel || !tabs.size || !window.BroadcastChannel) return;
    channel = new BroadcastChannel('stoom:gamme:' + location.pathname);
    channel.onmessage = ({ data }) => {
      if (typeof data !== 'string') return;
      for (const tab of tabs) {
        if (tab.closed) tabs.delete(tab);
        else tab.postMessage({ stoomReturn: data }, location.origin);
      }
    };
  }
  window.addEventListener('pagehide', () => {
    channel?.close();
    channel = null;
  });
  window.addEventListener('pageshow', watchReturns);
  function openRecipe(link, event) {
    if (!window.BroadcastChannel || link.origin !== location.origin) return;
    // Laisser le lien natif fonctionner si le navigateur bloque l'ouverture par script.
    const tab = window.open('about:blank', '_blank');
    if (!tab) return;
    try {
      tab.opener = null;
      for (const other of tabs) if (other.closed) tabs.delete(other);
      tabs.add(tab);
      watchReturns();
      tab.location.replace(link.href);
      event.preventDefault();
    } catch {
      tabs.delete(tab);
      tab.close();
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="/recettes/"],a[href^="/equipements/"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank') {
      if (link.matches('#productGrid .product-card, #materialGrid .material-card')) openRecipe(link, event);
      return;
    }
    const values = {};
    for (const id of fields) if (field(id)) values[id] = field(id).value;
    try {
      sessionStorage.setItem(key, JSON.stringify({
        page: location.pathname, target: link.getAttribute('href'), values,
        y: window.scrollY, time: Date.now()
      }));
    } catch {}
  });

  window.addEventListener('pageshow', event => {
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(key)); } catch {}
    if (!saved || saved.page !== location.pathname || Date.now() - saved.time > 3600000) return;
    const back = event.persisted || performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    if (!back && !document.referrer.startsWith(location.origin + '/recettes/')) return;
    try { sessionStorage.removeItem(key); } catch {}
    if (event.persisted) return;
    const grid = field('productGrid') || field('liquid-product-grid');
    if (!grid) return;
    for (const id of fields) {
      const control = field(id), value = saved.values?.[id];
      if (!control || typeof value !== 'string') continue;
      if (control.options && !Array.from(control.options).some(o => o.value === value)) continue;
      control.value = value;
    }
    const observer = new MutationObserver(restore);
    function restore() {
      const link = Array.from(grid.querySelectorAll('a[href]')).find(el => el.getAttribute('href') === saved.target);
      if (!link) return;
      observer.disconnect();
      requestAnimationFrame(() => {
        if (!link.isConnected) return;
        link.focus({preventScroll:true});
        window.scrollTo({top:saved.y,behavior:'instant'});
        const r = link.getBoundingClientRect();
        if (r.bottom < 95 || r.top > innerHeight) link.scrollIntoView({block:'center'});
      });
    }
    observer.observe(grid, {childList:true});
    setTimeout(() => observer.disconnect(), 8000);
    if (field('liquid-search')) field('liquid-search').dispatchEvent(new Event('input'));
    else field('sortSelect')?.dispatchEvent(new Event('change'));
    restore();
  });
})();
