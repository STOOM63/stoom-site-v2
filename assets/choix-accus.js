// Repère pour box régulée en mode watts. Jamais un feu vert de vente.
// https://fr.vapingpost.com/le-choix-des-batteries-pour-une-box-electronique/
// https://vapinghardware.com/vaping-batteries-calculating-current-drain/
(function () {
  'use strict';
  function limite(accu) {
    if (accu.exclu || !Number.isFinite(accu.continuA) || accu.continuA <= 0) return 0;
    return Math.min(accu.continuA, accu.recommandeA ?? accu.continuA);
  }
  function filtrer(box, accus, watts) {
    if (![1,2].includes(box.nombre) || !Array.isArray(box.formats) ||
        !Number.isFinite(watts) || !Number.isFinite(box.wattsMax) ||
        watts < 1 || watts > box.wattsMax) return null;
    // Hypothèses de simulation, hors mode bypass, préchauffe et mods mécaniques.
    // Arrondi au dixième supérieur. Ni la pointe ni les mAh ne qualifient un accu.
    const courant = Math.max(box.minimumA || 0, Math.ceil(watts * 10 / (3 * .85 * box.nombre)) / 10);
    const choix = Object.keys(accus).filter(id => {
      const accu = accus[id];
      return box.formats.includes(accu.format) && limite(accu) >= courant;
    });
    return {courant, choix};
  }

  if (typeof module !== 'undefined') module.exports = {limite,filtrer};
  if (typeof document === 'undefined') return;

  const helper = document.getElementById('choisir');
  if (helper?.querySelector('.gear-filter')) {
    const {box,accus} = JSON.parse(document.getElementById('specs-accus').textContent);
    const field = helper.querySelector('input');
    const status = helper.querySelector('[role="status"]');
    const filter = helper.querySelector('.gear-filter');
    const reset = helper.querySelector('[data-reset]');
    const initial = status.textContent;
    const cards = [...helper.querySelectorAll('[data-accu]')];
    const presets = [...helper.querySelectorAll('button[data-w]')];
    function update() {
      const watts = field.valueAsNumber;
      const all = !field.value && !field.validity.badInput;
      const result = filtrer(box,accus,watts);
      reset.hidden = all;
      const n = result?.choix.length || 0;
      for (const card of cards) card.hidden = !all && !result?.choix.includes(card.dataset.accu);
      for (const preset of presets) preset.setAttribute('aria-pressed',String(Number(preset.dataset.w) === watts));
      if (all) {
        status.textContent = initial;
        return;
      }
      if (!result) {
        status.textContent = 'Indiquez une puissance entre 1 et ' + box.wattsMax + ' W.';
        return;
      }
      const spec = result.courant.toLocaleString('fr-FR') + ' A par accu';
      const count = n === 1 ? '1 référence à confirmer' : n + ' références à confirmer';
      status.textContent = 'Estimation en mode watts régulé · ' + spec + ' en continu. ' +
        (n ? count + ' en boutique.' : 'Aucune référence vérifiée dans notre sélection pour ce réglage. Demandez conseil en boutique.');
    }
    field.addEventListener('input',update);
    field.addEventListener('change',update);
    presets.forEach(button => button.addEventListener('click',() => {
      field.value = button.dataset.w;
      update();
    }));
    reset.addEventListener('click',()=>{
      field.value = '';
      update();
      field.focus({preventScroll:true});
    });
    window.addEventListener('pageshow',update);
    update();
    filter.hidden = false;
  }
  // Une cartouche à plusieurs valeurs peut recevoir la sélection depuis le pod.
  const variants = document.querySelectorAll('[data-version]');
  if (variants.length) {
    const refresh = () => {
      const selected = new URLSearchParams(location.search).get('version');
      const valid = [...variants].some(b=>b.dataset.version===selected);
      for (const b of variants) b.setAttribute('aria-pressed',String(b.dataset.version===selected));
      for (const item of document.querySelectorAll('[data-accept]')) {
        item.hidden = valid && !item.dataset.accept.split(' ').includes(selected);
      }
    };
    for (const b of variants) b.addEventListener('click',()=>{
      const u = new URL(location.href);
      if (u.searchParams.get('version')===b.dataset.version) u.searchParams.delete('version');
      else u.searchParams.set('version',b.dataset.version);
      history.replaceState(null,'',u);
      refresh();
    });
    refresh();
    window.addEventListener('popstate',refresh);
  }
})();
