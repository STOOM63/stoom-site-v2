const symbols={
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m7.7 10.6 7.6-4.2m-7.6 7 7.6 4.2"/>',
 close:'<path d="m5 5 14 14m0-14L5 19"/>',
 enlarge:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
 phone:'<path d="M6 3H4Q2 3 2 5c1 10 7 16 17 17q2 0 2-2v-3l-5-2-2 2c-4-1-6-4-7-7l2-2-2-5Z"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2"/>'
};
const ico=k=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[k]}</svg>`;
const closer=`<button type="button" class="recipe-round close" aria-label="Fermer" data-dismiss>${ico('close')}</button>`;
const dialogs=`<dialog id="visit" class="drawer">${closer}<img src="/uploads/interieur-magasin-index.webp" alt="Intérieur de la boutique STOOM" loading="lazy"><div class="pad">
<div class="kicker">La boutique</div><h2>STOOM<br>Clermont-Ferrand</h2>
<p>109 B avenue Édouard Michelin<br>63100 Clermont-Ferrand</p>
<p>Du lundi au samedi, de 9 h à 19 h sans interruption. Fermé le dimanche.</p>
<p class="notice">Pour vérifier la disponibilité d’une référence ou d’un dosage, contactez la boutique avant votre visite.</p>
<a class="cta" href="tel:+33473273394">${ico('phone')}04 73 27 33 94</a><a class="outline" href="/contact.html">Accès et itinéraire</a></div></dialog>
<dialog id="share" class="drawer">${closer}<div class="pad"><div class="kicker">Fiche e-liquide</div><h2>Partager la fiche</h2><p>Copiez le lien pour retrouver cette recette et le format sélectionné.</p>
<input id="address" aria-label="Lien de la fiche" readonly><button class="cta" id="copy">${ico('copy')}Copier le lien</button><p role="status" id="copied"></p></div></dialog>
<dialog id="zoom">${closer}<img id="large" alt=""></dialog>`;
export {ico,dialogs};
