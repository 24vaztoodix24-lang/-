(function () {
  function isInPagesDir() {
    return /\/pages\/[^/]*$/i.test(window.location.pathname.replace(/\\/g, "/")) ||
      document.querySelector('script[src*="../scripts/community-cards.js"]') !== null;
  }

  function resolveUrl(href) {
    const clean = String(href || "").trim();
    if (!clean || /^https?:\/\//i.test(clean) || clean.startsWith("#")) return clean;
    const inPages = isInPagesDir();
    if (clean === "index.html") return inPages ? "../index.html" : "index.html";
    if (clean.startsWith("pages/")) return inPages ? clean.slice(6) : clean;
    if (clean.startsWith("../")) return clean;
    return inPages ? clean : `pages/${clean}`;
  }

  const MAIN_LINKS = [
    { icon: "🏠", label: "Accueil", href: "index.html" },
    { icon: "🎮", label: "Communauté (itch.io)", href: "communaute.html" },
    { icon: "🔥", label: "Top & Tendances", href: "communaute.html?sort=popular" }
  ];

  const SECTION_LINKS = [
    { icon: "🟣", label: "Mods & APK", href: "mods.html" },
    { icon: "🔧", label: "Outils RE", href: "outils.html" },
    { icon: "🏴‍☠️", label: "Pirate", href: "switch.html" },
    { icon: "🔴", label: "Lua & Cheats", href: "lua-cheats.html" },
    { icon: "📱", label: "Termux", href: "termux.html" },
    { icon: "🐧", label: "Linux", href: "linux.html" },
    { icon: "🤖", label: "IA & MCP", href: "ia.html" },
    { icon: "💻", label: "IDEs", href: "ides.html" },
    { icon: "👤", label: "Mon Compte", href: "compte.html" }
  ];

  const QUICK_FILTERS = [
    { icon: "🌐", label: "Play in browser", href: "communaute.html#web" },
    { icon: "🪟", label: "Windows", href: "communaute.html#windows" },
    { icon: "🐧", label: "Linux", href: "communaute.html#linux" },
    { icon: "🤖", label: "Android", href: "communaute.html#android" },
    { icon: "★", label: "Gratuits (Free)", href: "communaute.html#free" }
  ];

  function injectStyles() {
    if (document.getElementById("vaz-ankermenu-style")) return;
    const style = document.createElement("style");
    style.id = "vaz-ankermenu-style";
    style.textContent = `
      .vaz-drawer-overlay {
        position: fixed; inset: 0; background: #070914; z-index: 99999;
        display: none; flex-direction: column; padding: 16px 20px 32px;
        overflow-y: auto; color: #f0f2f8;
        font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
      }
      .vaz-drawer-overlay.open { display: flex; }
      .vaz-drawer-top {
        display: flex; align-items: center; justify-content: space-between;
        padding-bottom: 18px; border-bottom: 1px solid rgba(255,255,255,0.08);
        margin-bottom: 14px;
      }
      .vaz-drawer-brand {
        display: flex; align-items: center; gap: 10px;
        font-weight: 900; font-size: 18px; letter-spacing: 0.04em; color: #fff;
      }
      .vaz-drawer-brand span { color: #ffd700; }
      .vaz-drawer-close {
        width: 40px; height: 40px; border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.06);
        color: #fff; font-size: 20px; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
      }
      .vaz-drawer-list { display: flex; flex-direction: column; gap: 6px; }
      .vaz-drawer-link {
        display: flex; align-items: center; gap: 14px; padding: 12px 10px;
        border-radius: 10px; color: #d6daea; text-decoration: none;
        font-size: 16px; font-weight: 600; transition: background 0.15s, color 0.15s;
      }
      .vaz-drawer-link:hover, .vaz-drawer-link:active {
        background: rgba(255,215,0,0.1); color: #ffd700;
      }
      .vaz-drawer-ico { width: 24px; text-align: center; font-size: 17px; }
      .vaz-drawer-section {
        margin-top: 20px; padding-top: 16px;
        border-top: 1px solid rgba(255,255,255,0.08);
      }
      .vaz-drawer-section-title {
        display: flex; align-items: center; gap: 8px;
        font-size: 14px; font-weight: 700; color: #fff;
        margin-bottom: 10px; padding-left: 6px;
      }
      .vaz-dot { width: 8px; height: 8px; border-radius: 50%; background: #3b82f6; display: inline-block; }
      .vaz-dot.gold { background: #ffd700; }
      .vaz-burger-btn {
        width: 32px; height: 32px; min-width: 32px; border-radius: 8px;
        border: 1px solid rgba(255,215,0,0.45); background: rgba(255,215,0,0.12);
        color: #ffd700; font-size: 17px; line-height: 1; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center;
        flex-shrink: 0; z-index: 10007;
      }
    `;
    document.head.appendChild(style);
  }

  function renderLinks(list) {
    return list
      .map(
        (item) =>
          `<a class="vaz-drawer-link" href="${resolveUrl(item.href)}"><span class="vaz-drawer-ico">${item.icon}</span><span>${item.label}</span></a>`
      )
      .join("");
  }

  function ensureDrawer() {
    const existing = document.getElementById("vazDrawerOverlay");
    if (existing) return existing;

    const overlay = document.createElement("div");
    overlay.id = "vazDrawerOverlay";
    overlay.className = "vaz-drawer-overlay";
    overlay.innerHTML = `
      <div class="vaz-drawer-top">
        <button type="button" class="vaz-drawer-close" id="vazDrawerClose" aria-label="Fermer le menu">✕</button>
        <div class="vaz-drawer-brand">VAZTOODIX <span>RE</span></div>
        <div style="width:40px;"></div>
      </div>
      <div class="vaz-drawer-list">${renderLinks(MAIN_LINKS)}</div>
      <div class="vaz-drawer-section">
        <div class="vaz-drawer-section-title"><span class="vaz-dot"></span> Rubriques</div>
        <div class="vaz-drawer-list">${renderLinks(SECTION_LINKS)}</div>
      </div>
      <div class="vaz-drawer-section">
        <div class="vaz-drawer-section-title"><span class="vaz-dot gold"></span> Filtres rapides itch.io</div>
        <div class="vaz-drawer-list">${renderLinks(QUICK_FILTERS)}</div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector("#vazDrawerClose").addEventListener("click", () => {
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    });
    return overlay;
  }

  function openDrawer() {
    const drawer = ensureDrawer();
    drawer.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function ensureBurgerButton() {
    if (document.getElementById("vazMenuBtn")) return;
    const actions = document.querySelector(".header-actions");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "vazMenuBtn";
    btn.className = "vaz-burger-btn";
    btn.title = "Menu";
    btn.setAttribute("aria-label", "Ouvrir le menu");
    btn.textContent = "☰";

    if (actions) {
      actions.prepend(btn);
    } else {
      btn.style.position = "fixed";
      btn.style.top = "10px";
      btn.style.right = "10px";
      btn.style.zIndex = "99998";
      document.body.appendChild(btn);
    }
  }

  function bindMenuTriggers() {
    ensureBurgerButton();
    const selectors = ["#vazMenuBtn", "#btnMenu", ".hamburger", ".menu-btn", "[data-vaz-menu]"];
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.dataset.vazMenuBound) return;
        el.dataset.vazMenuBound = "1";
        el.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          openDrawer();
        });
      });
    });
  }

  function init() {
    injectStyles();
    ensureDrawer();
    bindMenuTriggers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

