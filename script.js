// Yörük Fight Academy - sayfa etkileşimleri (mobil menü, sorular, kayarak gelme)
(function () {
  "use strict";

  // 1) Mobil menü
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.getElementById("mobil-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      toggle.querySelector('[data-menu-icon="open"]').toggleAttribute("hidden", open);
      toggle.querySelector('[data-menu-icon="close"]').toggleAttribute("hidden", !open);
    });
  }

  // 2) Sıkça sorulan sorular (aynı anda tek soru açık kalır)
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-faq-button]"));

  function setState(button, open) {
    var heading = button.parentElement;
    var item = heading.parentElement;
    var panel = item.querySelector("[data-faq-panel]");
    var state = open ? "open" : "closed";
    [item, heading, button, panel].forEach(function (el) {
      el.setAttribute("data-state", state);
    });
    button.setAttribute("aria-expanded", String(open));
    if (open) {
      panel.hidden = false;
      panel.style.setProperty("--radix-accordion-content-height", panel.scrollHeight + "px");
    } else if (!panel.hidden) {
      panel.style.setProperty("--radix-accordion-content-height", panel.scrollHeight + "px");
      setTimeout(function () {
        if (panel.getAttribute("data-state") === "closed") panel.hidden = true;
      }, 190);
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var willOpen = button.getAttribute("data-state") !== "open";
      buttons.forEach(function (other) {
        if (other !== button) setState(other, false);
      });
      setState(button, willOpen);
    });
  });

  // 3) Sayfa kaydırıldıkça bölümlerin hafifçe kayarak gelmesi
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-hidden");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      el.classList.add("reveal-hidden");
      observer.observe(el);
    });
  }
})();
