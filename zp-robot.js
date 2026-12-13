/* LIFEISGAMETZ — Roboti wa agent (SVG + CSS): macho yanapepesa, mdomo unaongea, masikio yanawaka akisikiliza, antena inang'aa akifikiria.
 * ZPRobot.html(size) → HTML ya roboti | ZPRobot.setAll('idle'|'listening'|'thinking'|'speaking'|'muted'|'happy') → inabadilisha roboti wote ukurasani */
(function () {
  var uid = 0;
  function html(size) {
    var p = 'zr' + (++uid);
    return '<div class="zr" data-s="idle" style="--zs:' + (size || 120) + 'px" aria-hidden="true"><svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<linearGradient id="' + p + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f3ff"/><stop offset=".45" stop-color="#c4b5fd"/><stop offset="1" stop-color="#6d28d9"/></linearGradient>' +
      '<linearGradient id="' + p + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#3b1d9b"/></linearGradient>' +
      '<linearGradient id="' + p + 'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#150d45"/><stop offset="1" stop-color="#05030f"/></linearGradient>' +
      '<radialGradient id="' + p + 'e" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#e0ffff"/><stop offset=".5" stop-color="#22d3ee"/><stop offset="1" stop-color="#0891b2"/></radialGradient>' +
      '</defs>' +
      '<ellipse class="zr-shadow" cx="100" cy="222" rx="54" ry="7" fill="#000" opacity=".4"/>' +
      '<g class="zr-body">' +
        '<g class="zr-antenna"><rect x="97" y="8" width="6" height="26" rx="3" fill="#8b5cf6"/><circle class="zr-bulb" cx="100" cy="9" r="8" fill="#f472b6"/><circle cx="97" cy="6" r="2.5" fill="#fff" opacity=".8"/></g>' +
        '<rect x="50" y="150" width="100" height="62" rx="28" fill="url(#' + p + 'b)" stroke="#c4b5fd" stroke-opacity=".5"/>' +
        '<rect x="30" y="156" width="26" height="46" rx="13" fill="url(#' + p + 'b)"/><rect x="144" y="156" width="26" height="46" rx="13" fill="url(#' + p + 'b)"/>' +
        '<circle class="zr-chest" cx="100" cy="182" r="11" fill="#22d3ee"/><circle cx="100" cy="182" r="5" fill="#fff" opacity=".8"/>' +
        '<rect x="86" y="136" width="28" height="18" rx="6" fill="#4c1d95"/>' +
        '<g class="zr-head">' +
          '<g class="zr-ear l"><rect x="14" y="62" width="24" height="46" rx="12" fill="url(#' + p + 'b)" stroke="#c4b5fd" stroke-opacity=".5"/><rect class="zr-earlight" x="20" y="74" width="8" height="22" rx="4" fill="#22d3ee"/></g>' +
          '<g class="zr-ear r"><rect x="162" y="62" width="24" height="46" rx="12" fill="url(#' + p + 'b)" stroke="#c4b5fd" stroke-opacity=".5"/><rect class="zr-earlight" x="172" y="74" width="8" height="22" rx="4" fill="#22d3ee"/></g>' +
          '<rect x="32" y="30" width="136" height="112" rx="40" fill="url(#' + p + 'h)" stroke="#ede9fe" stroke-opacity=".7" stroke-width="2"/>' +
          '<path d="M52 40c20-8 76-8 96 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/>' +
          '<rect x="46" y="50" width="108" height="78" rx="26" fill="url(#' + p + 'f)" stroke="#22d3ee" stroke-opacity=".6" stroke-width="2"/>' +
          '<g class="zr-eyes"><ellipse class="zr-eye" cx="76" cy="82" rx="12" ry="14" fill="url(#' + p + 'e)"/><ellipse class="zr-eye" cx="124" cy="82" rx="12" ry="14" fill="url(#' + p + 'e)"/>' +
          '<circle cx="72" cy="77" r="3.5" fill="#fff" opacity=".9"/><circle cx="120" cy="77" r="3.5" fill="#fff" opacity=".9"/></g>' +
          '<circle cx="58" cy="104" r="6" fill="#f472b6" opacity=".45"/><circle cx="142" cy="104" r="6" fill="#f472b6" opacity=".45"/>' +
          '<g class="zr-mouth" transform="translate(100 106)"><path class="zr-smile" d="M-16 0 Q0 11 16 0" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linecap="round"/>' +
          '<rect class="zr-bar b1" x="-17" y="-6" width="5" height="12" rx="2.5" fill="#22d3ee"/><rect class="zr-bar b2" x="-9" y="-6" width="5" height="12" rx="2.5" fill="#22d3ee"/><rect class="zr-bar b3" x="-2.5" y="-6" width="5" height="12" rx="2.5" fill="#22d3ee"/><rect class="zr-bar b4" x="4" y="-6" width="5" height="12" rx="2.5" fill="#22d3ee"/><rect class="zr-bar b5" x="12" y="-6" width="5" height="12" rx="2.5" fill="#22d3ee"/></g>' +
        '</g>' +
      '</g></svg></div>';
  }
  function setAll(s) { document.querySelectorAll('.zr').forEach(function (r) { r.setAttribute('data-s', s || 'idle'); }); }
  var css = document.createElement('style');
  css.textContent =
    '.zr{width:var(--zs,120px);height:calc(var(--zs,120px)*1.15);display:inline-block;animation:zrFloat 4.5s ease-in-out infinite;filter:drop-shadow(0 18px 22px rgba(0,0,0,.55)) drop-shadow(0 0 26px rgba(139,92,246,.55))}' +
    '.zr svg{width:100%;height:100%;overflow:visible}' +
    '.zr-head{transform-origin:100px 140px;animation:zrTilt 6s ease-in-out infinite}' +
    '.zr-eye{transform-box:fill-box;transform-origin:center;animation:zrBlink 4.6s infinite}' +
    '.zr-bar{transform-box:fill-box;transform-origin:center;transform:scaleY(.18)}' +
    '.zr-smile{opacity:1}.zr-mouth .zr-bar{opacity:0}' +
    '.zr-bulb{animation:zrBulb 2.4s ease-in-out infinite}.zr-chest{animation:zrBulb 3s ease-in-out infinite}' +
    '.zr-earlight{opacity:.55}' +
    '.zr[data-s="speaking"] .zr-smile{opacity:0}.zr[data-s="speaking"] .zr-mouth .zr-bar{opacity:1;animation:zrTalk .42s ease-in-out infinite}' +
    '.zr[data-s="speaking"] .zr-bar.b2{animation-delay:-.1s}.zr[data-s="speaking"] .zr-bar.b3{animation-delay:-.22s}.zr[data-s="speaking"] .zr-bar.b4{animation-delay:-.05s}.zr[data-s="speaking"] .zr-bar.b5{animation-delay:-.3s}' +
    '.zr[data-s="speaking"] .zr-head{animation:zrNod .7s ease-in-out infinite}' +
    '.zr[data-s="listening"] .zr-earlight{opacity:1;fill:#4ade80;animation:zrEar .9s ease-in-out infinite}.zr[data-s="listening"] .zr-eye{fill:#86efac}' +
    '.zr[data-s="listening"] .zr-ear.l{animation:zrWig 1.2s ease-in-out infinite}.zr[data-s="listening"] .zr-ear.r{animation:zrWig 1.2s ease-in-out -.6s infinite}' +
    '.zr[data-s="thinking"] .zr-bulb{fill:#fbbf24;animation:zrBulb .6s ease-in-out infinite}.zr[data-s="thinking"] .zr-eyes{animation:zrScan 1.4s ease-in-out infinite}.zr[data-s="thinking"] .zr-smile{d:path("M-12 2 L12 2")}' +
    '.zr[data-s="muted"]{filter:grayscale(1) brightness(.7)}.zr[data-s="muted"] .zr-eye{animation:none;transform:scaleY(.15)}' +
    '.zr[data-s="happy"] .zr-eye{animation:none;transform:scaleY(.35) translateY(4px)}.zr[data-s="happy"] .zr-bulb{fill:#34f5a0}' +
    '@keyframes zrFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}' +
    '@keyframes zrTilt{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}@keyframes zrNod{0%,100%{transform:rotate(-1.5deg) translateY(0)}50%{transform:rotate(1.5deg) translateY(2px)}}' +
    '@keyframes zrBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}' +
    '@keyframes zrBulb{0%,100%{opacity:.55}50%{opacity:1}}@keyframes zrEar{0%,100%{opacity:.5}50%{opacity:1}}@keyframes zrWig{0%,100%{transform:translateX(0)}50%{transform:translateX(2px)}}' +
    '@keyframes zrTalk{0%,100%{transform:scaleY(.2)}50%{transform:scaleY(1.5)}}@keyframes zrScan{0%,100%{transform:translateX(-7px)}50%{transform:translateX(7px)}}' +
    '@media(prefers-reduced-motion:reduce){.zr,.zr *{animation:none!important}}';
  document.head.appendChild(css);
  window.ZPRobot = { html: html, setAll: setAll };
})();
