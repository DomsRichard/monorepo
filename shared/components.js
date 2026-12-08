/* Composants réutilisables (Web Components natifs, sans dépendance ni build).
 *
 *   <site-header name="toto" icon="rocket" env="qa">
 *   <env-badge env="qa">
 *   <construction-scene label="toto" sign="Bientôt !">
 *   <progress-meter value="68" label="Avancement">
 *   <tip-rotator tips="Astuce 1|Astuce 2" icon="coffee">
 *   <feature-card icon="bolt" heading="Rapide">Texte…</feature-card>
 *   <site-footer version="abc123…" name="toto">
 *
 * Les couleurs viennent des variables CSS de la page (--accent, --accent-soft…).
 */
(function () {
  "use strict";

  /* ---------- Icônes (SVG en ligne, trait 24×24) ---------- */
  const ICONS = {
    rocket:
      '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2"/><path d="M14.5 4.5C17 2 21 2 21 2s0 4-2.5 6.5L12 15l-3-3z"/>' +
      '<path d="M9 12H5l2.5-3.5H11"/><path d="M12 15v4l3.5-2.5V13"/><circle cx="16" cy="8" r="1.3"/>',
    bird:
      '<path d="M16 7h.01"/><path d="M3.5 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.3-2.3L2 20"/>' +
      '<path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.5V21"/><path d="M7 18a6 6 0 0 0 3.8-10.6"/>',
    hammer: '<path d="M11 3l7 7-2.5 2.5-7-7z"/><path d="M15 5.5 17.5 3l3.5 3.5L18.5 9"/><path d="M11 10.5 4 17.5a1.5 1.5 0 0 0 2.1 2.1L13 12.6"/>',
    palette:
      '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-.5-.2-.8-.4-1.1-.3-.4-.4-.7-.4-1.2 0-.9.7-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.5-9-7.5z"/>' +
      '<circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    coffee:
      '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/>' +
      '<path d="M8 3c0 1 1 1 1 2s-1 1-1 2"/><path d="M12 3c0 1 1 1 1 2s-1 1-1 2"/>',
    helmet: '<path d="M3 17h18"/><path d="M5 17a7 7 0 0 1 14 0"/><path d="M10 10V6.5h4V10"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    branch: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7v10"/><path d="M18 9c0 4-6 3.5-11.5 8.5"/>',
    sparkles: '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'
  };

  function icon(name, cls) {
    return (
      '<svg class="' + (cls || "icon") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.sparkles) + "</svg>"
    );
  }

  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Valeur injectée au build (__VERSION__, __ENV__) ou valeur par défaut en local. */
  function injected(value, fallback) {
    return !value || /^__.*__$/.test(value) ? fallback : value;
  }

  const ENV_LABELS = { qa: "QA · test", prd: "Production", local: "Local" };

  /* ---------- <env-badge> ---------- */
  class EnvBadge extends HTMLElement {
    connectedCallback() {
      const env = injected(this.getAttribute("env"), "local");
      this.innerHTML =
        '<span class="env-badge" data-env="' + esc(env) + '" title="Environnement">' +
        esc(ENV_LABELS[env] || env) + "</span>";
    }
  }

  /* ---------- <site-header> ---------- */
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const name = this.getAttribute("name") || "app";
      this.innerHTML =
        '<header class="site-header"><div class="wrap">' +
        '<a class="brand" href="./"><span class="brand-mark">' + icon(this.getAttribute("icon")) + "</span>" +
        esc(name) + "</a>" +
        '<span class="spacer"></span>' +
        '<env-badge env="' + esc(this.getAttribute("env") || "") + '"></env-badge>' +
        "</div></header>";
    }
  }

  /* ---------- <construction-scene> : grue, bloc qui se balance, mascotte ---------- */
  class ConstructionScene extends HTMLElement {
    connectedCallback() {
      const label = esc(this.getAttribute("label") || "app");
      const sign = esc(this.getAttribute("sign") || "Bientôt !");
      this.innerHTML =
        '<svg class="scene" viewBox="0 0 400 280" role="img" aria-label="Chantier : une grue soulève le bloc ' + label +
        ', une mascotte casquée tient un panneau « ' + sign + ' »">' +
        // ciel
        '<rect width="400" height="280" rx="24" style="fill:var(--accent-soft)"/>' +
        '<circle cx="62" cy="58" r="24" fill="#ffd166"/>' +
        '<g class="cloud" fill="#fff" opacity=".9"><ellipse cx="60" cy="96" rx="26" ry="10"/><ellipse cx="78" cy="90" rx="18" ry="12"/></g>' +
        '<g class="cloud slow" fill="#fff" opacity=".75"><ellipse cx="150" cy="44" rx="22" ry="8"/><ellipse cx="165" cy="39" rx="14" ry="10"/></g>' +
        // sol
        '<rect x="0" y="228" width="400" height="52" rx="0" fill="#e8dcc6"/>' +
        '<path d="M0 228h400" stroke="#cdbb9c" stroke-width="3"/>' +
        '<rect x="0" y="262" width="400" height="18" fill="#e8dcc6"/>' +
        // grue : mât en treillis
        '<g stroke="#4b5563" stroke-width="3" stroke-linecap="round">' +
        '<path d="M336 228V50M356 228V50"/>' +
        '<path d="M336 210l20-20M336 190l20 20M336 170l20-20M336 150l20 20M336 130l20-20M336 110l20 20M336 90l20-20M336 70l20 20"/>' +
        // flèche + contre-flèche
        '<path d="M196 46h200M196 56h140" />' +
        '<path d="M206 46l10 10M226 46l10 10M246 46l10 10M266 46l10 10M286 46l10 10M306 46l10 10"/>' +
        '<path d="M346 50 346 24M346 24 210 46M346 24 392 46"/>' +
        "</g>" +
        '<rect x="366" y="56" width="26" height="18" rx="3" fill="#374151"/>' +
        '<rect x="330" y="58" width="32" height="22" rx="4" style="fill:var(--accent)"/>' +
        '<rect x="336" y="62" width="12" height="9" rx="2" fill="#fff" opacity=".85"/>' +
        // chariot + bloc suspendu qui se balance
        '<rect x="270" y="44" width="20" height="10" rx="2" fill="#374151"/>' +
        '<g class="swing" style="transform-origin:280px 54px">' +
        '<path d="M280 54v62" stroke="#374151" stroke-width="2"/>' +
        '<path d="M274 116h12l-6 8z" fill="#374151"/>' +
        '<path d="M280 124 250 138M280 124 310 138" stroke="#374151" stroke-width="2"/>' +
        '<rect x="240" y="138" width="80" height="46" rx="8" style="fill:var(--accent)"/>' +
        '<rect x="240" y="138" width="80" height="46" rx="8" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="2"/>' +
        '<text x="280" y="167" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="system-ui, sans-serif">' + label + "</text>" +
        "</g>" +
        // plots de chantier
        cone(28) + cone(300) +
        // barrière
        '<g transform="translate(186 196)"><rect width="96" height="16" rx="3" fill="#fff"/>' +
        '<path d="M8 0h12l-8 16H0zM30 0h12l-8 16H22zM54 0h12l-8 16H46zM78 0h12l-8 16H70z" fill="#ef4444"/>' +
        '<rect width="96" height="16" rx="3" fill="none" stroke="#9ca3af" stroke-width="1.5"/>' +
        '<path d="M10 16v16M86 16v16" stroke="#6b7280" stroke-width="4"/></g>' +
        // mascotte casquée
        '<g>' +
        '<rect x="88" y="214" width="14" height="16" rx="5" fill="#374151"/><rect x="118" y="214" width="14" height="16" rx="5" fill="#374151"/>' +
        '<rect x="78" y="158" width="64" height="64" rx="30" style="fill:var(--accent)"/>' +
        '<ellipse cx="110" cy="200" rx="20" ry="14" fill="#fff" opacity=".18"/>' +
        '<circle class="eye" cx="99" cy="184" r="4.5" fill="#1f2937"/><circle class="eye" cx="121" cy="184" r="4.5" fill="#1f2937"/>' +
        '<circle cx="92" cy="196" r="4" fill="#fb7185" opacity=".55"/><circle cx="128" cy="196" r="4" fill="#fb7185" opacity=".55"/>' +
        '<path d="M101 197q9 8 18 0" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M76 168q34-40 68 0z" style="fill:var(--hazard)"/>' +
        '<rect x="70" y="164" width="80" height="9" rx="4.5" fill="#e0a100"/>' +
        '<rect x="106" y="140" width="8" height="12" rx="3" fill="#e0a100"/>' +
        // bras + panneau qui s'agitent
        '<g class="wave" style="transform-origin:140px 196px">' +
        '<path d="M138 198 158 176" stroke-width="9" stroke-linecap="round" style="stroke:var(--accent)"/>' +
        '<path d="M160 178 168 118" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="128" y="92" width="88" height="34" rx="8" fill="#fff" stroke="#1f2937" stroke-width="3"/>' +
        '<text x="172" y="115" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2937" font-family="system-ui, sans-serif">' + sign + "</text>" +
        "</g></g>" +
        "</svg>";

      function cone(x) {
        return (
          '<g transform="translate(' + x + ' 0)">' +
          '<path d="M14 188h16l10 40H4z" fill="#f97316"/>' +
          '<path d="M11 202h22l2.5 9h-27z" fill="#fff"/>' +
          '<rect x="0" y="226" width="44" height="6" rx="3" fill="#c2410c"/></g>'
        );
      }
    }
  }

  /* ---------- <progress-meter> ---------- */
  class ProgressMeter extends HTMLElement {
    connectedCallback() {
      const value = Math.max(0, Math.min(100, Number(this.getAttribute("value")) || 0));
      const label = esc(this.getAttribute("label") || "Avancement");
      this.innerHTML =
        '<div class="progress"><div class="progress-head"><span>' + label + "</span><span>" + value + " %</span></div>" +
        '<div class="progress-track" role="progressbar" aria-label="' + label + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + value + '">' +
        '<div class="progress-fill"></div></div></div>';
      const fill = this.querySelector(".progress-fill");
      requestAnimationFrame(function () { requestAnimationFrame(function () { fill.style.width = value + "%"; }); });
    }
  }

  /* ---------- <tip-rotator> : messages qui défilent ---------- */
  class TipRotator extends HTMLElement {
    connectedCallback() {
      const tips = (this.getAttribute("tips") || "").split("|").map(function (t) { return t.trim(); }).filter(Boolean);
      if (!tips.length) return;
      this.innerHTML = '<p class="tip" aria-live="polite">' + icon(this.getAttribute("icon") || "coffee") +
        '<span class="tip-text">' + esc(tips[0]) + "</span></p>";
      if (tips.length < 2) return;
      const text = this.querySelector(".tip-text");
      let i = 0;
      this._timer = setInterval(function () {
        text.classList.add("is-hidden");
        setTimeout(function () {
          i = (i + 1) % tips.length;
          text.textContent = tips[i];
          text.classList.remove("is-hidden");
        }, 350);
      }, 4500);
    }
    disconnectedCallback() { clearInterval(this._timer); }
  }

  /* ---------- <feature-card> ---------- */
  class FeatureCard extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      const body = this.innerHTML;
      this.innerHTML =
        '<article class="card"><div class="card-icon">' + icon(this.getAttribute("icon")) + "</div>" +
        "<h3>" + esc(this.getAttribute("heading") || "") + "</h3><p>" + body + "</p></article>";
    }
  }

  /* ---------- <site-footer> ---------- */
  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const version = injected(this.getAttribute("version"), "dev");
      const short = version.length > 12 ? version.slice(0, 7) : version;
      const name = esc(this.getAttribute("name") || "");
      this.innerHTML =
        '<footer class="site-footer"><div class="wrap">' +
        "<span>© " + new Date().getFullYear() + " " + name + " · construit avec une grue et beaucoup de café ☕</span>" +
        '<span>Version <code title="' + esc(version) + '">' + esc(short) + "</code></span>" +
        "</div></footer>";
    }
  }

  const defs = {
    "env-badge": EnvBadge,
    "site-header": SiteHeader,
    "construction-scene": ConstructionScene,
    "progress-meter": ProgressMeter,
    "tip-rotator": TipRotator,
    "feature-card": FeatureCard,
    "site-footer": SiteFooter
  };
  Object.keys(defs).forEach(function (tag) {
    if (!customElements.get(tag)) customElements.define(tag, defs[tag]);
  });
})();
