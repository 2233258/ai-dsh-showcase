(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var sections = links.map(function (link) {
    var id = link.getAttribute("href").replace("#", "");
    return document.getElementById(id);
  }).filter(Boolean);

  if (sections.length) {
    var updateNav = function () {
      var marker = window.scrollY + 220;
      var current = sections[0].id;

      sections.forEach(function (section) {
        var top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      });

      links.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + current;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateNav();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateNav();
  }

  var dialog = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var closeButton = document.getElementById("lightbox-close");
  var shots = Array.prototype.slice.call(document.querySelectorAll(".shot"));

  if (dialog && lightboxImg && closeButton && typeof dialog.showModal === "function") {
    shots.forEach(function (shot) {
      shot.addEventListener("click", function () {
        var img = shot.querySelector("img");
        if (!img) return;
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || "";
        lightboxCaption.textContent = shot.getAttribute("data-caption") || "";
        document.documentElement.classList.add("lightbox-open");
        dialog.showModal();
      });
    });

    closeButton.addEventListener("click", function () {
      dialog.close();
    });

    dialog.addEventListener("click", function (event) {
      var backdrop = event.target === dialog || (event.target && event.target.classList && event.target.classList.contains("lightbox-box"));
      if (backdrop) dialog.close();
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("lightbox-open");
      lightboxImg.removeAttribute("src");
      lightboxCaption.textContent = "";
    });
  }
})();
