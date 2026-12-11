(function () {
  "use strict";

  // La saisie reste dans le navigateur jusqu'à l'envoi volontaire à Google Maps.
  // Aucun géocodage, suivi, stockage ou appel réseau n'est exécuté ici.
  const form = document.getElementById("stoom-access-form");
  if (!form) return;

  const origin = form.elements.namedItem("origin");
  const mode = form.elements.namedItem("travelmode");
  const destination = form.elements.namedItem("destination");
  const modes = ["driving", "transit", "walking"];
  if (!origin || !mode || !destination) return;

  function cleanOrigin(value) {
    return value.trim().replace(/\s+/g, " ");
  }

  function validateOrigin() {
    const value = cleanOrigin(origin.value);
    let message = "";
    if (!value) {
      message = "Indiquez votre adresse, votre commune ou votre arrêt de départ.";
    } else if (value.length < 3) {
      message = "Précisez votre point de départ avec au moins 3 caractères.";
    } else if (value.length > 180) {
      message = "Votre adresse de départ ne doit pas dépasser 180 caractères.";
    }
    origin.setCustomValidity(message);
    return message === "";
  }

  origin.addEventListener("input", function () {
    origin.removeAttribute("aria-invalid");
    validateOrigin();
  });

  origin.addEventListener("invalid", function () {
    validateOrigin();
    origin.setAttribute("aria-invalid", "true");
  });

  form.addEventListener("submit", function (event) {
    origin.value = cleanOrigin(origin.value);
    if (!validateOrigin()) {
      event.preventDefault();
      origin.setAttribute("aria-invalid", "true");
      origin.reportValidity();
      origin.focus();
      return;
    }
    if (!modes.includes(mode.value)) mode.value = "driving";
    origin.removeAttribute("aria-invalid");
    // Laisser le formulaire HTML envoyer la requête GET dans un nouvel onglet.
  });

  document.querySelectorAll("[data-origin-shortcut]").forEach(function (button) {
    button.addEventListener("click", function (event) {
      const value = cleanOrigin(button.dataset.originShortcut || "");
      if (!value || value.length > 180) return;
      event.preventDefault();
      const alternative = document.getElementById("stoom-access-alternative");
      if (alternative) alternative.open = true;
      origin.value = value;
      origin.removeAttribute("aria-invalid");
      validateOrigin();
      const bounds = origin.getBoundingClientRect();
      const visible = bounds.top >= 110 && bounds.bottom <= window.innerHeight - 80;
      if (!visible) {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        origin.scrollIntoView({ block: "center", behavior: reducedMotion ? "instant" : "smooth" });
      }
      origin.focus({ preventScroll: true });
    });
  });

  function openLinkedCommunes() {
    if (window.location.hash !== "#agglomeration") return;
    const communes = document.getElementById("agglomeration");
    if (communes) communes.open = true;
  }
  openLinkedCommunes();
  window.addEventListener("hashchange", openLinkedCommunes);
})();
