/* LIFEISGAMETZ — Michoro mipya (SVG) ya muundo wa 3D. Matumizi: ZPArt.svg('controller', 220) → HTML string.
 * Majina: controller, joystick, trophy, headset, rocket, coin, shield, star, cloud, gift, bolt
 */
(function () {
  var uid = 0;
  function g(id, stops, x2, y2) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 === undefined ? 1 : y2) + '">' + stops.map(function (s, i) { return '<stop offset="' + (i / (stops.length - 1)) + '" stop-color="' + s + '"/>'; }).join('') + '</linearGradient>'; }
  var ART = {
    controller: function (p) { return { vb: '0 0 240 160', body:
      '<defs>' + g(p + 'a', ['#a78bfa', '#6d28d9', '#2e1065']) + g(p + 'b', ['#ffffff55', '#ffffff00']) + g(p + 'c', ['#1e1b4b', '#0b0824']) + '</defs>' +
      '<ellipse cx="120" cy="150" rx="86" ry="8" fill="#000" opacity=".35"/>' +
      '<path d="M62 26h116c20 0 32 10 40 34l16 56c5 18-6 32-22 32-12 0-20-6-28-18l-12-18c-4-6-8-8-14-8H82c-6 0-10 2-14 8L56 130c-8 12-16 18-28 18-16 0-27-14-22-32l16-56c8-24 20-34 40-34z" fill="url(#' + p + 'a)" stroke="#c4b5fd" stroke-opacity=".5" stroke-width="1.5"/>' +
      '<path d="M66 32h108c16 0 26 8 33 28l3 10c-30-14-60-18-90-18S63 56 30 70l3-10c7-20 17-28 33-28z" fill="url(#' + p + 'b)"/>' +
      '<rect x="48" y="60" width="44" height="14" rx="5" fill="url(#' + p + 'c)"/><rect x="63" y="45" width="14" height="44" rx="5" fill="url(#' + p + 'c)"/>' +
      '<circle cx="162" cy="52" r="8" fill="#22d3ee"/><circle cx="182" cy="68" r="8" fill="#f472b6"/><circle cx="142" cy="68" r="8" fill="#a3e635"/><circle cx="162" cy="84" r="8" fill="#fbbf24"/>' +
      '<circle cx="162" cy="50" r="3" fill="#fff" opacity=".6"/><circle cx="182" cy="66" r="3" fill="#fff" opacity=".6"/>' +
      '<circle cx="92" cy="104" r="15" fill="url(#' + p + 'c)" stroke="#8b5cf6" stroke-opacity=".6"/><circle cx="92" cy="104" r="8" fill="#312e81"/>' +
      '<circle cx="148" cy="104" r="15" fill="url(#' + p + 'c)" stroke="#8b5cf6" stroke-opacity=".6"/><circle cx="148" cy="104" r="8" fill="#312e81"/>' +
      '<rect x="108" y="58" width="24" height="9" rx="4.5" fill="#0b0824" opacity=".8"/><circle cx="120" cy="86" r="5" fill="#22d3ee"><animate attributeName="opacity" values="1;.35;1" dur="2s" repeatCount="indefinite"/></circle>' }; },
    joystick: function (p) { return { vb: '0 0 160 180', body:
      '<defs>' + g(p + 'a', ['#f87171', '#b91c1c']) + g(p + 'b', ['#4c1d95', '#1e1b4b']) + g(p + 'c', ['#e9d5ff', '#8b5cf6']) + '</defs>' +
      '<ellipse cx="80" cy="168" rx="62" ry="8" fill="#000" opacity=".35"/>' +
      '<path d="M20 150c0-10 6-18 16-20h88c10 2 16 10 16 20v6c0 6-6 10-12 10H32c-6 0-12-4-12-10z" fill="url(#' + p + 'b)" stroke="#8b5cf6" stroke-opacity=".5"/>' +
      '<rect x="72" y="62" width="16" height="72" rx="8" fill="url(#' + p + 'c)"/><circle cx="80" cy="52" r="30" fill="url(#' + p + 'a)"/><ellipse cx="70" cy="40" rx="11" ry="7" fill="#fff" opacity=".35"/>' +
      '<circle cx="40" cy="148" r="6" fill="#22d3ee"/><circle cx="120" cy="148" r="6" fill="#a3e635"/>' }; },
    trophy: function (p) { return { vb: '0 0 160 180', body:
      '<defs>' + g(p + 'a', ['#fde68a', '#f59e0b', '#b45309']) + g(p + 'b', ['#4c1d95', '#1e1b4b']) + '</defs>' +
      '<ellipse cx="80" cy="170" rx="50" ry="7" fill="#000" opacity=".35"/>' +
      '<path d="M44 20h72v40c0 26-16 44-36 44S44 86 44 60z" fill="url(#' + p + 'a)"/><path d="M44 30H22c0 22 8 36 26 40M116 30h22c0 22-8 36-26 40" fill="none" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M54 26h14v52c-10-8-14-22-14-38z" fill="#fff" opacity=".28"/><rect x="72" y="100" width="16" height="26" fill="#d97706"/>' +
      '<rect x="48" y="126" width="64" height="12" rx="4" fill="url(#' + p + 'a)"/><rect x="38" y="138" width="84" height="20" rx="6" fill="url(#' + p + 'b)" stroke="#8b5cf6" stroke-opacity=".5"/>' +
      '<path d="M80 36l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="#fff" opacity=".85"/>' }; },
    headset: function (p) { return { vb: '0 0 180 170', body:
      '<defs>' + g(p + 'a', ['#a78bfa', '#5b21b6']) + g(p + 'b', ['#1e1b4b', '#0b0824']) + '</defs>' +
      '<ellipse cx="90" cy="160" rx="56" ry="7" fill="#000" opacity=".35"/>' +
      '<path d="M34 96V78c0-32 24-56 56-56s56 24 56 56v18" fill="none" stroke="url(#' + p + 'a)" stroke-width="12" stroke-linecap="round"/>' +
      '<rect x="20" y="86" width="34" height="56" rx="14" fill="url(#' + p + 'a)" stroke="#c4b5fd" stroke-opacity=".5"/><rect x="126" y="86" width="34" height="56" rx="14" fill="url(#' + p + 'a)" stroke="#c4b5fd" stroke-opacity=".5"/>' +
      '<rect x="28" y="96" width="14" height="36" rx="7" fill="url(#' + p + 'b)"/><rect x="138" y="96" width="14" height="36" rx="7" fill="url(#' + p + 'b)"/>' +
      '<path d="M44 142c0 14 20 16 36 16" fill="none" stroke="#c4b5fd" stroke-width="5" stroke-linecap="round"/><circle cx="84" cy="158" r="7" fill="#22d3ee"/>' }; },
    rocket: function (p) { return { vb: '0 0 140 180', body:
      '<defs>' + g(p + 'a', ['#f5f3ff', '#c4b5fd']) + g(p + 'b', ['#fb923c', '#dc2626']) + '</defs>' +
      '<path d="M70 18c22 18 32 48 28 84H42c-4-36 6-66 28-84z" fill="url(#' + p + 'a)" stroke="#a78bfa"/><circle cx="70" cy="64" r="13" fill="#22d3ee" stroke="#0e7490" stroke-width="3"/><circle cx="66" cy="60" r="4" fill="#fff" opacity=".7"/>' +
      '<path d="M42 84L22 110l22 4zM98 84l20 26-22 4z" fill="#7c3aff"/><path d="M56 102h28l-6 16H62z" fill="#4c1d95"/>' +
      '<path d="M60 118c0 20 10 40 10 40s10-20 10-40z" fill="url(#' + p + 'b)"><animate attributeName="d" dur=".5s" repeatCount="indefinite" values="M60 118c0 20 10 40 10 40s10-20 10-40z;M60 118c0 14 10 52 10 52s10-38 10-52z;M60 118c0 20 10 40 10 40s10-20 10-40z"/></path>' }; },
    coin: function (p) { return { vb: '0 0 100 100', body:
      '<defs>' + g(p + 'a', ['#fde68a', '#f59e0b', '#b45309']) + '</defs><circle cx="50" cy="50" r="42" fill="url(#' + p + 'a)" stroke="#fbbf24" stroke-width="3"/><circle cx="50" cy="50" r="30" fill="none" stroke="#b45309" stroke-opacity=".6" stroke-width="3"/><path d="M50 30l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#fff" opacity=".9"/><path d="M26 34c8-14 22-20 36-16" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>' }; },
    shield: function (p) { return { vb: '0 0 120 140', body:
      '<defs>' + g(p + 'a', ['#34d399', '#047857']) + '</defs><path d="M60 8l46 16v34c0 36-20 62-46 74C34 120 14 94 14 58V24z" fill="url(#' + p + 'a)" stroke="#6ee7b7" stroke-opacity=".6" stroke-width="2"/><path d="M60 8l46 16v34c0 36-20 62-46 74z" fill="#000" opacity=".15"/><path d="M38 66l16 16 30-34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' }; },
    star: function (p) { return { vb: '0 0 100 100', body:
      '<defs>' + g(p + 'a', ['#fef08a', '#facc15', '#ca8a04']) + '</defs><path d="M50 6l13 28 31 4-23 21 6 31-27-15-27 15 6-31L6 38l31-4z" fill="url(#' + p + 'a)" stroke="#fde047" stroke-linejoin="round" stroke-width="3"/><path d="M50 14l9 20-9 2z" fill="#fff" opacity=".5"/>' }; },
    cloud: function (p) { return { vb: '0 0 160 110', body:
      '<defs>' + g(p + 'a', ['#e0e7ff', '#818cf8']) + '</defs><path d="M40 92c-18 0-30-12-30-26 0-13 10-24 24-26 4-18 20-30 38-30 20 0 36 12 40 30 18 0 32 12 32 26s-12 26-30 26z" fill="url(#' + p + 'a)" stroke="#c7d2fe" stroke-opacity=".6"/><path d="M60 62l14-14 14 14M74 48v34" fill="none" stroke="#4338ca" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' }; },
    gift: function (p) { return { vb: '0 0 120 120', body:
      '<defs>' + g(p + 'a', ['#f472b6', '#be185d']) + g(p + 'b', ['#fde68a', '#f59e0b']) + '</defs><rect x="14" y="48" width="92" height="62" rx="8" fill="url(#' + p + 'a)"/><rect x="8" y="34" width="104" height="22" rx="6" fill="url(#' + p + 'a)" stroke="#fbcfe8" stroke-opacity=".5"/><rect x="52" y="34" width="16" height="76" fill="url(#' + p + 'b)"/><path d="M60 34c-8-24-34-20-28-6 4 10 28 6 28 6zM60 34c8-24 34-20 28-6-4 10-28 6-28 6z" fill="none" stroke="#fbbf24" stroke-width="7" stroke-linejoin="round"/>' }; },
    bolt: function (p) { return { vb: '0 0 100 120', body:
      '<defs>' + g(p + 'a', ['#a5f3fc', '#06b6d4', '#0e7490']) + '</defs><path d="M58 4L14 66h30l-8 50 50-70H52z" fill="url(#' + p + 'a)" stroke="#67e8f9" stroke-linejoin="round" stroke-width="3"/>' }; }
  };
  window.ZPArt = {
    names: Object.keys(ART),
    svg: function (name, size, cls) {
      var f = ART[name] || ART.controller, p = 'za' + (++uid), d = f(p);
      return '<svg class="zp-art-svg ' + (cls || '') + '" viewBox="' + d.vb + '" width="' + (size || 120) + '" role="img" aria-hidden="true" focusable="false">' + d.body + '</svg>';
    }
  };
})();
