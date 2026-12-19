(function () {
  "use strict";

  function cardStep(track) {
    var card = track.querySelector(".food-card");
    if (!card) return Math.round(track.clientWidth * 0.82);
    var styles = getComputedStyle(track);
    var gap = parseFloat(styles.columnGap || styles.gap) || 12;
    return card.getBoundingClientRect().width + gap;
  }

  function updateNav(row, track) {
    var prev = row.querySelector('[data-dir="prev"]');
    var next = row.querySelector('[data-dir="next"]');
    var max = Math.max(0, track.scrollWidth - track.clientWidth - 1);
    var left = track.scrollLeft;
    if (prev) prev.disabled = left <= 1;
    if (next) next.disabled = left >= max;
  }

  document.querySelectorAll(".food-row").forEach(function (row) {
    var track = row.querySelector(".food-track");
    if (!track) return;

    row.querySelectorAll("[data-dir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        var dir = btn.getAttribute("data-dir") === "next" ? 1 : -1;
        track.scrollBy({ left: dir * cardStep(track), behavior: "smooth" });
      });
    });

    track.addEventListener("scroll", function () {
      updateNav(row, track);
    }, { passive: true });

    updateNav(row, track);
  });
})();
