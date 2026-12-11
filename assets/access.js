(function () {
  "use strict";

  // La saisie reste dans le navigateur jusqu'à l'envoi volontaire à Google Maps.
  // Aucun géocodage, suivi, stockage ou appel réseau n'est exécuté ici.
  const form = document.getElementById("stoom-access-form");
  if (!form) return;

  const origin = form.elements.namedItem("origin");
  const mode = form.elements.namedItem("travelmode");
  const destination = form.elements.namedItem("destination");
  const positionLink = document.getElementById("stoom-access-position");
  const modes = ["transit", "driving", "walking"];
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

  function updatePositionLink() {
    if (!positionLink) return;
    const selectedMode = modes.includes(mode.value) ? mode.value : "transit";
    const url = new URL("https://www.google.com/maps/dir/");
    url.searchParams.set("api", "1");
    url.searchParams.set("destination", destination.value);
    url.searchParams.set("travelmode", selectedMode);
    positionLink.href = url.toString();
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
    if (!modes.includes(mode.value)) mode.value = "transit";
    origin.removeAttribute("aria-invalid");
    // Laisser le formulaire HTML envoyer la requête GET dans un nouvel onglet.
  });

  mode.addEventListener("change", updatePositionLink);
  updatePositionLink();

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
        const section = document.getElementById("trajet") || form;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        section.scrollIntoView({ block: "start", behavior: reducedMotion ? "instant" : "smooth" });
      }
      origin.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll("[data-stoom-origin-shortcuts]").forEach(function (group) {
    group.hidden = false;
  });
})();
