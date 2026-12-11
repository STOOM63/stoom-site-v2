(function () {
  "use strict";

  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  let parisClock;

  function unknownStatus() {
    return {
      state: "unknown",
      label: "Horaires boutique",
      detail: "Lun.–sam. 9 h–19 h"
    };
  }

  // Les horaires sont ceux de la boutique, même si le visiteur est à l'étranger.
  function getStoreStatus(date) {
    try {
      if (!(date instanceof Date) || !Number.isFinite(date.getTime())) return unknownStatus();
      if (!parisClock) {
        parisClock = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/Paris",
          weekday: "short",
          hour: "2-digit",
          minute: "2-digit",
          hourCycle: "h23"
        });
      }

      const parts = parisClock.formatToParts(date);
      const part = function (type) {
        const found = parts.find(function (item) { return item.type === type; });
        return found ? found.value : undefined;
      };
      const day = part("weekday");
      const hour = Number(part("hour"));
      const minute = Number(part("minute"));
      if (!weekdays.includes(day) || !Number.isInteger(hour) || hour < 0 || hour > 23 ||
          !Number.isInteger(minute) || minute < 0 || minute > 59) return unknownStatus();

      if (day !== "Sun" && hour >= 9 && hour < 19) {
        return { state: "open", label: "Boutique ouverte", detail: "Jusqu’à 19 h" };
      }

      let detail = "Ouverture à 9 h";
      if (day === "Sun" || (day === "Sat" && hour >= 19)) {
        detail = "Ouverture lundi à 9 h";
      } else if (hour >= 19) {
        detail = "Ouverture demain à 9 h";
      }
      return { state: "closed", label: "Boutique fermée", detail: detail };
    } catch (error) {
      // Ne pas annoncer une ouverture lorsque le fuseau ne peut pas être calculé.
      return unknownStatus();
    }
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { getStoreStatus: getStoreStatus };
    return;
  }
  if (typeof document === "undefined") return;

  let timer;

  function refresh() {
    window.clearTimeout(timer);
    const status = getStoreStatus(new Date());
    document.querySelectorAll("[data-stoom-store-status]").forEach(function (element) {
      const label = element.querySelector("[data-store-status-label]");
      const detail = element.querySelector("[data-store-status-detail]");
      if (label && label.textContent !== status.label) label.textContent = status.label;
      if (detail && detail.textContent !== status.detail) detail.textContent = status.detail;
      if (element.dataset.state !== status.state) element.dataset.state = status.state;
    });

    // Recalculer le délai évite la dérive et prend en compte un changement d'horloge.
    if (!document.hidden) {
      timer = window.setTimeout(refresh, 60000 - (Date.now() % 60000));
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) window.clearTimeout(timer);
    else refresh();
  });
  window.addEventListener("pageshow", refresh);
  window.addEventListener("focus", refresh);
  window.addEventListener("pagehide", function () { window.clearTimeout(timer); });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refresh, { once: true });
  } else {
    refresh();
  }
})();
