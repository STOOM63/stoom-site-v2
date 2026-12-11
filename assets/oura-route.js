(function () {
  "use strict";

  const card = document.getElementById("stoom-oura-card");
  const loadButton = document.getElementById("stoom-oura-load");
  const closeButton = document.getElementById("stoom-oura-close");
  const mount = document.getElementById("stoom-oura-mount");
  const status = document.getElementById("stoom-oura-status");
  const privacy = document.getElementById("stoom-oura-privacy");
  const alternative = document.getElementById("stoom-access-alternative");
  if (!card || !loadButton || !closeButton || !mount || !status || !privacy) return;

  // L'aperçu utilise le vrai domaine du site et reste soumis à la validation Oùra.
  // Aucun appel au fournisseur avant le choix explicite du visiteur.
  const preview = new URLSearchParams(window.location.search).get("oura") === "preview";
  if (card.dataset.ouraEnabled !== "true" && !preview) return;

  card.hidden = false;
  loadButton.hidden = false;
  privacy.hidden = false;
  if (alternative) alternative.open = false;

  let started = false;
  let poll;
  let timeout;

  function stopWaiting() {
    window.clearInterval(poll);
    window.clearTimeout(timeout);
    mount.removeAttribute("aria-busy");
  }

  function showFallback(message) {
    stopWaiting();
    status.textContent = message;
    status.hidden = false;
    if (alternative) alternative.open = true;
  }

  function hasForm(root) {
    if (root.querySelector("form, input:not([type='hidden']), select")) return true;
    return Array.from(root.querySelectorAll("*")).some(function (element) {
      return element.shadowRoot && hasForm(element.shadowRoot);
    });
  }

  loadButton.addEventListener("click", function () {
    if (started) return;
    started = true;
    loadButton.hidden = true;
    closeButton.hidden = false;
    mount.hidden = false;
    mount.setAttribute("aria-busy", "true");
    status.textContent = "Chargement du calculateur Oùra…";
    status.hidden = false;

    // Attributs repris du configurateur officiel, sans origine inventée.
    const widget = document.createElement("div");
    const attributes = {
      "data-is-widget": "",
      "data-domain": "sim.oura.com",
      "data-widget-type": "trip-planner",
      "data-locale": "fr",
      "data-ti": "ADDRESS|45.780196,3.114895",
      "data-tv": "109 Avenue Édouard Michelin, Clermont Ferrand (63100)",
      "data-tlat": "45.780196",
      "data-tlon": "3.114895"
    };
    Object.keys(attributes).forEach(function (name) {
      widget.setAttribute(name, attributes[name]);
    });
    mount.appendChild(widget);

    const installer = document.createElement("script");
    installer.src = "https://sim.oura.com/widget/v1/installer.js";
    installer.async = true;
    installer.addEventListener("error", function () {
      showFallback("Le calculateur n’a pas pu être chargé. Vous pouvez préparer votre trajet avec Google Maps ci-dessous.");
    }, { once: true });

    // Le chargement de l'installateur seul ne prouve pas celui du formulaire.
    poll = window.setInterval(function () {
      if (!hasForm(widget)) return;
      stopWaiting();
      status.textContent = "";
      status.hidden = true;
    }, 500);
    timeout = window.setTimeout(function () {
      showFallback("Si le calculateur ne s’affiche pas, utilisez Google Maps ci-dessous.");
    }, 15000);
    document.head.appendChild(installer);
  });

  // Recharger ferme aussi les scripts du fournisseur ; le choix n'est pas mémorisé.
  closeButton.addEventListener("click", function () {
    stopWaiting();
    window.location.reload();
  });
})();
