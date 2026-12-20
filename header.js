"use strict";

// CORTEX — поиск плавно переезжает в шапку. Подключать САМЫМ ПОСЛЕДНИМ.

(() => {
  const topbar = document.querySelector(".topbar");
  const brandIcon = document.querySelector(".brand-icon");
  const brandText = document.querySelector(".brand span:last-child");
  const actions = document.querySelector(".top-actions");
  const spacer = document.createElement("div");
  const narrow = window.matchMedia("(max-width: 480px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let docked = null;

  // Высота поиска всегда одна и та же: 44px
  document.head.insertAdjacentHTML("beforeend", `<style>
    .search-section .search-box, .page-body .find {
      position: relative; z-index: 101;
      height: 44px; min-height: 44px;
      width: var(--search-w); margin-left: auto; margin-right: auto;
    }
    /* Без полос прокрутки и без сдвига вбок */
    html { scrollbar-width: none; }
    ::-webkit-scrollbar { display: none; }
    html, body { overflow-x: clip; }
    .chips { flex-wrap: wrap; overflow: visible; }
    .search-section .search-box input { height: 40px; }
    .brand span:last-child { transition: opacity .25s; }
    @media (max-width: 480px) { .has-search .brand span:last-child { opacity: 0; } }
  </style>`);

  function animate(element, frames) {
    element.getAnimations().forEach(a => a.cancel());
    element.animate(frames, {
      duration: calm.matches ? 0 : 320,
      easing: "cubic-bezier(.25, .8, .25, 1)"
    });
  }

  function headerSpot() {
    const bar = topbar.getBoundingClientRect();
    const logo = narrow.matches ? brandIcon : brandText;
    const left = logo.getBoundingClientRect().right + 10;
    const space = actions.getBoundingClientRect().left - 10 - left;
    const width = Math.min(space, 320);
    // Эта ширина используется и на странице, и в шапке
    document.documentElement.style.setProperty("--search-w", width + "px");
    return { left: left + (space - width) / 2, top: bar.top + 12, width };
  }

  function place() {
    const spot = headerSpot();
    docked.style.cssText = `position:fixed; margin:0; box-shadow:none;
      left:${spot.left}px; top:${spot.top}px; width:${spot.width}px;`;
  }

  const px = r => ({ left: r.left + "px", top: r.top + "px", width: r.width + "px" });

  function dock(search) {
    const from = search.getBoundingClientRect();
    spacer.style.height = search.offsetHeight + "px";
    spacer.style.marginTop = getComputedStyle(search).marginTop;
    search.before(spacer);
    docked = search;
    topbar.classList.add("has-search");
    place();

    const spot = headerSpot();
    animate(docked, [
      px({ left: from.left, top: Math.max(from.top, spot.top), width: from.width }),
      px(spot)
    ]);
  }

  function undock(smooth) {
    const element = docked;
    const from = element.getBoundingClientRect();
    element.getAnimations().forEach(a => a.cancel());
    element.removeAttribute("style");
    spacer.remove();
    topbar.classList.remove("has-search");
    docked = null;
    if (!smooth) return;

    const to = element.getBoundingClientRect();
    animate(element, [
      { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, width: from.width + "px" },
      { transform: "none", width: to.width + "px" }
    ]);
  }

  function update() {
    const search = pageView.hidden
      ? document.querySelector(".search-section .search-box")
      : pageView.querySelector(".find");

    if (docked && docked !== search) undock(false);
    if (!search) return;

    const anchor = docked ? spacer : search;
    const passed = anchor.getBoundingClientRect().top <
      topbar.getBoundingClientRect().bottom;

    if (passed && !docked) dock(search);
    else if (!passed && docked) undock(true);
    else if (docked) place();
  }

  const later = () => requestAnimationFrame(update);

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", () => { headerSpot(); later(); });
  window.addEventListener("hashchange", later);
  languageButton.addEventListener("click", later);
  headerSpot();
  update();
})();
