/* Composants réutilisables (Web Components natifs, sans dépendance ni build).
 *
 *   <site-header name="toto" icon="rocket" env="qa">
 *   <env-badge env="qa">
 *   <construction-scene label="toto" sign="Bientôt !">
 *   <salon-scene label="CrazyHair" sign="Bientôt !">
 *   <progress-meter value="68" label="Avancement">
 *   <tip-rotator tips="Astuce 1|Astuce 2" icon="coffee">
 *   <feature-card icon="bolt" heading="Rapide">Texte…</feature-card>
 *   <site-footer version="abc123…" name="toto" tagline="texte libre (optionnel)">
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
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9"/><path d="M14.5 14.5L20 20"/><path d="M8.1 8.1L12 12"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    dryer: '<circle cx="9" cy="9" r="5"/><circle cx="9" cy="9" r="1.5"/><path d="M13.5 7H21v4h-7.5"/><path d="M8 14l-1.5 7h3.5l1-6.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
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
      const rawLabel = this.getAttribute("label") || "app";
      const label = esc(rawLabel);
      // Le bloc fait 80 px de large : on réduit la police pour les noms longs
      const labelSize = Math.min(20, Math.floor(120 / Math.max(rawLabel.length, 1)));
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
        '<text x="280" y="167" text-anchor="middle" font-size="' + labelSize + '" font-weight="800" fill="#fff" font-family="system-ui, sans-serif">' + label + "</text>" +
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

  /* ---------- <salon-scene> : salon de coiffure, mascotte coiffée, ciseaux qui coupent ---------- */
  class SalonScene extends HTMLElement {
    connectedCallback() {
      const rawLabel = this.getAttribute("label") || "Salon";
      const label = esc(rawLabel);
      const labelSize = Math.min(26, Math.floor(230 / Math.max(rawLabel.length, 1)));
      const sign = esc(this.getAttribute("sign") || "Bientôt !");
      let floor = "";
      for (let col = 0; col < 20; col++) {
        for (let row = 0; row < 3; row++) {
          if ((col + row) % 2 === 0) floor += '<rect x="' + col * 20 + '" y="' + (228 + row * 20) + '" width="20" height="20" fill="#000" opacity=".08"/>';
        }
      }
      this.innerHTML =
        '<svg class="scene" viewBox="0 0 400 280" role="img" aria-label="Salon de coiffure ' + label +
        ' : une mascotte aux cheveux fous dans le fauteuil, des ciseaux qui coupent, un panneau « ' + sign + ' »">' +
        '<defs><clipPath id="salon-clip"><rect width="400" height="280" rx="24"/></clipPath></defs>' +
        '<g clip-path="url(#salon-clip)">' +
        // mur + sol en damier
        '<rect width="400" height="280" style="fill:var(--accent-soft)"/>' +
        '<rect y="228" width="400" height="52" fill="#fff"/>' + floor +
        '<path d="M0 228h400" stroke="#000" stroke-opacity=".12" stroke-width="3"/>' +
        // enseigne néon
        '<g class="neon">' +
        '<text x="96" y="58" text-anchor="middle" font-size="' + labelSize + '" font-weight="900" font-family="system-ui, sans-serif" ' +
        'fill="none" stroke-width="7" opacity=".25" style="stroke:var(--accent)">' + label + "</text>" +
        '<text x="96" y="58" text-anchor="middle" font-size="' + labelSize + '" font-weight="900" font-family="system-ui, sans-serif" ' +
        'style="fill:var(--accent)">' + label + "</text></g>" +
        // étagère avec flacons
        '<rect x="24" y="104" width="112" height="6" rx="3" fill="#9a6b4f"/>' +
        '<rect x="34" y="78" width="14" height="26" rx="4" fill="#a855f7"/><rect x="38" y="72" width="6" height="7" rx="2" fill="#374151"/>' +
        '<rect x="56" y="84" width="16" height="20" rx="5" fill="#22c55e"/><rect x="60" y="79" width="8" height="6" rx="2" fill="#374151"/>' +
        '<rect x="80" y="74" width="12" height="30" rx="4" style="fill:var(--hazard)"/><rect x="83" y="68" width="6" height="7" rx="2" fill="#374151"/>' +
        '<rect x="100" y="86" width="26" height="18" rx="6" fill="#fff" stroke="#374151" stroke-width="2"/>' +
        // plante
        '<path d="M48 196c-14-10-18-26-10-34 6 10 12 20 10 34zM56 196c4-18 16-28 26-26-4 12-14 22-26 26zM52 194c-2-20 2-34 8-40 4 12 0 28-8 40z" fill="#16a34a"/>' +
        '<path d="M36 194h36l-5 34H41z" fill="#c2410c"/><rect x="33" y="190" width="42" height="8" rx="3" fill="#9a3412"/>' +
        // miroir
        '<ellipse cx="205" cy="118" rx="54" ry="68" fill="#fff" stroke-width="8" style="stroke:var(--accent)"/>' +
        '<ellipse cx="205" cy="118" rx="46" ry="60" fill="#e0f2fe" opacity=".7"/>' +
        '<path d="M176 86l22-22M180 104l34-34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>' +
        // fauteuil
        '<rect x="172" y="146" width="66" height="60" rx="14" fill="#374151"/>' +
        '<rect x="160" y="198" width="90" height="14" rx="6" fill="#1f2937"/>' +
        '<rect x="200" y="212" width="10" height="14" fill="#6b7280"/>' +
        '<ellipse cx="205" cy="228" rx="32" ry="5" fill="#4b5563"/>' +
        // mascotte : cheveux fous
        '<g class="hair">' +
        '<circle cx="181" cy="148" r="12" fill="#a855f7"/><circle cx="229" cy="148" r="12" fill="#22d3ee"/>' +
        '<circle cx="191" cy="134" r="13" style="fill:var(--hazard)"/><circle cx="219" cy="134" r="13" fill="#22c55e"/>' +
        '<circle cx="205" cy="128" r="14" fill="#f97316"/>' +
        '<path d="M205 116c-4-12 4-18 10-14M188 124c-10-6-10-16-2-18M224 124c10-6 12-16 4-19" fill="none" stroke-width="4" stroke-linecap="round" style="stroke:var(--accent)"/>' +
        "</g>" +
        '<circle cx="205" cy="170" r="30" style="fill:var(--accent)"/>' +
        '<circle class="eye" cx="196" cy="166" r="4.5" fill="#1f2937"/><circle class="eye" cx="214" cy="166" r="4.5" fill="#1f2937"/>' +
        '<circle cx="189" cy="177" r="4" fill="#fb7185" opacity=".6"/><circle cx="221" cy="177" r="4" fill="#fb7185" opacity=".6"/>' +
        '<path d="M198 178q7 7 14 0" fill="none" stroke="#1f2937" stroke-width="3" stroke-linecap="round"/>' +
        // cape de coiffeur
        '<path d="M184 190h42l22 26h-86z" fill="#fff" stroke="#e5e7eb" stroke-width="2"/>' +
        '<path d="M176 206h58" stroke-width="3" stroke-dasharray="6 5" style="stroke:var(--accent)"/>' +
        // mèches qui tombent
        '<g fill="none" stroke-width="3" stroke-linecap="round">' +
        '<path class="fall" d="M246 140q4 4 0 8" stroke="#a855f7"/>' +
        '<path class="fall d2" d="M240 146q4 4 0 8" stroke="#22d3ee"/>' +
        '<path class="fall d3" d="M252 150q4 4 0 8" stroke="#f97316"/></g>' +
        // ciseaux
        '<g stroke="#374151" stroke-width="4" stroke-linecap="round" fill="none">' +
        '<g class="snip-a" style="transform-origin:266px 122px"><circle cx="292" cy="106" r="7"/><path d="M286 110 246 136"/></g>' +
        '<g class="snip-b" style="transform-origin:266px 122px"><circle cx="292" cy="138" r="7"/><path d="M286 134 246 108"/></g>' +
        '<circle cx="266" cy="122" r="2.5" fill="#374151"/></g>' +
        // desserte avec sèche-cheveux
        '<rect x="300" y="178" width="84" height="50" rx="6" fill="#fff" stroke="#d1d5db" stroke-width="2"/>' +
        '<rect x="300" y="178" width="84" height="8" rx="4" style="fill:var(--accent)"/>' +
        '<path d="M312 200h60M312 216h60" stroke="#d1d5db" stroke-width="2"/>' +
        '<circle cx="336" cy="164" r="12" fill="#374151"/><circle cx="336" cy="164" r="4" fill="#9ca3af"/>' +
        '<rect x="346" y="158" width="26" height="12" rx="3" fill="#374151"/>' +
        '<rect x="330" y="172" width="8" height="8" rx="2" fill="#374151"/>' +
        '<path class="air" d="M378 160h12M378 164h16M378 168h12" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 4"/>' +
        // panneau suspendu
        '<circle cx="342" cy="50" r="3" fill="#374151"/>' +
        '<g class="hang" style="transform-origin:342px 50px">' +
        '<path d="M342 50 310 92M342 50 374 92" stroke="#374151" stroke-width="2"/>' +
        '<rect x="296" y="90" width="92" height="34" rx="8" fill="#fff" stroke="#1f2937" stroke-width="3"/>' +
        '<text x="342" y="113" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2937" font-family="system-ui, sans-serif">' + sign + "</text></g>" +
        "</g></svg>";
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
      const tagline = esc(this.getAttribute("tagline") || "construit avec une grue et beaucoup de café ☕");
      this.innerHTML =
        '<footer class="site-footer"><div class="wrap">' +
        "<span>© " + new Date().getFullYear() + " " + name + " · " + tagline + "</span>" +
        '<span>Version <code title="' + esc(version) + '">' + esc(short) + "</code></span>" +
        "</div></footer>";
    }
  }

  const defs = {
    "env-badge": EnvBadge,
    "site-header": SiteHeader,
    "construction-scene": ConstructionScene,
    "salon-scene": SalonScene,
    "progress-meter": ProgressMeter,
    "tip-rotator": TipRotator,
    "feature-card": FeatureCard,
    "site-footer": SiteFooter
  };
  Object.keys(defs).forEach(function (tag) {
    if (!customElements.get(tag)) customElements.define(tag, defs[tag]);
  });
})();
