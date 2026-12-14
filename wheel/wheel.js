/* Hasta wheel loader. Source: lightspeed/hasta-wheel-section.html + wheel.css (tools/build-wheel.py). Injected by the store-wide Custom JavaScript slot. */
(function(){var M="<div id=\"wheel\"><div class=\"hf-left\"><div class=\"hf-frame\"><div class=\"hf-pointer\"></div><svg class=\"hf-wheel\" viewBox=\"0 0 600 600\" aria-label=\"Hasta color selector\"></svg></div><div class=\"hf-howto\" role=\"note\"><p class=\"hf-howto__title\">Wheel Instructions</p><p class=\"hf-howto__text\">Use our patent pending flip flop color selector wheel to discover all 330 color variations. Pictures are of the actual color combinations.</p><p class=\"hf-wheel-hint\">Tap a sole or a strap on the wheel to pick it, or tap <b>HASTA</b> for a random pair.</p></div><div class=\"hf-sliders\"><label class=\"hf-slider\"><span class=\"hf-slider__head\"><b class=\"hf-dot hf-dot--sole\"></b> Sole <em data-role=\"sole-name\"></em></span><span class=\"hf-slider__hint\">Slide to choose your sole color (15 colors).</span><input type=\"range\" min=\"0\" max=\"14\" step=\"1\" value=\"5\" data-slider=\"sole\" aria-label=\"Sole color\"></label><label class=\"hf-slider\"><span class=\"hf-slider__head\"><b class=\"hf-dot hf-dot--strap\"></b> Strap <em data-role=\"strap-name\"></em></span><span class=\"hf-slider__hint\">Slide to choose your strap color (15 solids and 7 jellies).</span><input type=\"range\" min=\"0\" max=\"21\" step=\"1\" value=\"12\" data-slider=\"strap\" aria-label=\"Strap color\"></label></div></div><div class=\"hf-builder\"><h3 class=\"hf-h3\">Make It Yours</h3><p class=\"hf-sub\">Live preview. Use the sliders &mdash; this updates with them.</p><div class=\"hf-preview is-loading\" data-role=\"preview-box\"><img data-role=\"preview-photo\" alt=\"\" class=\"is-wait\"></div><div class=\"hf-group\"><div class=\"hf-label\">Sole color <span data-role=\"sole-detail\"></span></div><div class=\"hf-label\" style=\"margin-top:10px\">Strap color <span data-role=\"strap-detail\"></span></div></div><div class=\"hf-group\"><div class=\"hf-label\">Size</div><p class=\"hf-swatch-label\">Adult <span class=\"hf-swatch-hint\">men's (M) / women's (W)</span></p><div class=\"hf-sizes\" data-role=\"sizes-adult\"></div><p class=\"hf-swatch-label\">Kids</p><div class=\"hf-sizes\" data-role=\"sizes-kids\"></div></div><div class=\"hf-price\" data-role=\"price\"><span class=\"hf-price__now\" data-role=\"price-now\">$40</span></div><p class=\"hf-presale\"><b>Pre-sale</b> Flip flops ship by December 24th.</p><ul class=\"hf-quality\" aria-label=\"Why Hasta\"><li>High quality</li><li>Long lasting: won&rsquo;t curl or stretch</li><li>Superior fit &amp; finish</li></ul><div class=\"hf-actions\"><button type=\"button\" class=\"hf-btn hf-btn--ghost\" data-role=\"add\">Add to Bag</button><button type=\"button\" class=\"hf-btn hf-btn--primary\" data-role=\"buy\">Buy Now</button></div><p class=\"hf-status\" data-role=\"status\" role=\"status\"></p></div></div>",C="#wheel{--hf-pink:#F607B0;--hf-teal:#13C2BB;--hf-ink:#0E0E11;--hf-muted:#6B6875;--hf-line:rgba(17,16,20,.12);display:grid;grid-template-columns:minmax(0,1.4fr) minmax(330px,.9fr);gap:40px;align-items:start;max-width:1180px;margin:0 auto;padding:30px 20px;box-sizing:border-box;color:var(--hf-ink);font-family:inherit;text-align:left}#wheel *,#wheel *::before,#wheel *::after{box-sizing:border-box}#wheel p{margin:0}#wheel .hf-left{display:grid;justify-items:center;width:100%;min-width:0}#wheel .hf-frame{position:relative;width:min(640px,100%);aspect-ratio:1;display:grid;place-items:center}#wheel .hf-pointer{position:absolute;top:-4px;left:50%;transform:translateX(-50%);width:0;height:0;z-index:8;border-left:16px solid transparent;border-right:16px solid transparent;border-top:26px solid var(--hf-pink);filter:drop-shadow(0 3px 4px rgba(0,0,0,.28))}#wheel .hf-wheel{width:100%;height:100%;display:block}#wheel .hf-ring{transition:transform 3.2s cubic-bezier(.17,.67,.16,1);transform-origin:300px 300px}#wheel .hf-ring--quick{transition-duration:.4s}#wheel .hf-ring--instant{transition:none}#wheel .hf-hit{cursor:pointer}#wheel .hf-sliders{width:min(640px,100%);margin-top:18px;display:grid;gap:14px}#wheel .hf-slider{display:block}#wheel .hf-slider__head{display:flex;align-items:center;gap:8px;font-weight:700;font-size:.84rem;text-transform:uppercase;letter-spacing:.08em;margin-bottom:7px}#wheel .hf-slider__head em{font-style:normal;text-transform:none;letter-spacing:0;font-weight:600;color:var(--hf-muted);font-size:.92rem;margin-left:auto}#wheel .hf-dot{width:11px;height:11px;border-radius:50%;display:inline-block}#wheel .hf-dot--sole{background:var(--hf-pink)}#wheel .hf-dot--strap{background:var(--hf-teal)}#wheel input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:999px;background:#E6E6EB;outline:none;margin:0}#wheel input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid var(--hf-pink);cursor:pointer;box-shadow:0 2px 8px rgba(17,16,20,.22)}#wheel input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:3px solid var(--hf-pink);cursor:pointer}#wheel [data-slider=\"strap\"]::-webkit-slider-thumb{border-color:var(--hf-teal)}#wheel [data-slider=\"strap\"]::-moz-range-thumb{border-color:var(--hf-teal)}#wheel .hf-spins{display:none}#wheel .hf-sliders{gap:22px}#wheel .hf-slider__hint{display:block;margin:-2px 0 12px;font-size:.86rem;line-height:1.4;color:var(--hf-muted)}#wheel .hf-slider input[type=range]{height:12px;padding:0}#wheel .hf-slider input[type=range]::-webkit-slider-thumb{width:34px;height:34px;border-width:4px;box-shadow:0 3px 10px rgba(17,16,20,.25)}#wheel .hf-slider input[type=range]::-moz-range-thumb{width:30px;height:30px;border-width:4px}#wheel .hf-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 12px;margin-top:22px}#wheel .hf-price__now{font-size:1.6rem;font-weight:900;color:var(--hf-ink,#0E0E11)}#wheel .hf-price__note{font-size:.88rem;color:var(--hf-muted)}#wheel .hf-hub{cursor:pointer;transition:transform .15s ease;transform-origin:300px 300px}#wheel .hf-hub:hover{transform:scale(1.06)}#wheel .hf-hub:active{transform:scale(.97)}#wheel .hf-builder{background:linear-gradient(var(--hf-pink),var(--hf-pink)) 0 0/100% 5px no-repeat,linear-gradient(var(--hf-teal),var(--hf-teal)) 0 5px/100% 5px no-repeat,#fff;border:1px solid var(--hf-line);border-radius:18px;overflow:hidden;padding:32px 26px 26px;box-shadow:0 12px 30px rgba(14,14,17,.08)}#wheel .hf-h3{margin:0 0 4px;font-size:1.5rem;font-weight:800}#wheel .hf-sub{color:var(--hf-muted);font-size:.9rem;margin-bottom:18px}#wheel .hf-preview{background:linear-gradient(160deg,#fff,#EEF8F7);border-radius:14px;padding:16px;display:grid;place-items:center;margin-bottom:18px}#wheel .hf-preview{min-height:282px}#wheel .hf-preview img{height:250px;width:250px;object-fit:contain;border-radius:12px;transition:opacity .18s ease}#wheel .hf-preview img.is-wait{opacity:0}#wheel .hf-preview.is-loading img{opacity:.55}#wheel .hf-group{margin-bottom:18px}#wheel .hf-label{font-weight:700;font-size:.95rem}#wheel .hf-label span{font-weight:500;color:var(--hf-muted)}#wheel .hf-swatch-label{font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;color:var(--hf-muted);font-weight:700;margin:14px 0 6px}#wheel .hf-sizes{display:flex;flex-wrap:wrap;gap:7px}#wheel .hf-size{min-width:46px;padding:9px 10px;border-radius:9px;cursor:pointer;border:1px solid var(--hf-line);background:#fff;font-weight:600;font-size:.9rem;color:var(--hf-ink);font-family:inherit}#wheel .hf-size.is-on{border-color:var(--hf-ink);background:var(--hf-ink);color:#fff}#wheel .hf-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}#wheel .hf-btn{border-radius:999px;padding:13px 20px;font-weight:700;font-size:.95rem;cursor:pointer;border:2px solid var(--hf-ink);background:#fff;color:var(--hf-ink);font-family:inherit;transition:transform .12s ease,opacity .12s ease}#wheel .hf-btn:hover{transform:translateY(-1px)}#wheel .hf-btn--primary{background:var(--hf-pink);border-color:var(--hf-pink);color:var(--hf-ink)}#wheel .hf-btn--primary:hover{background:var(--hf-ink);border-color:var(--hf-ink);color:var(--hf-pink)}#wheel .hf-btn--ghost:hover{border-color:var(--hf-pink)}#wheel .hf-btn--sm{padding:8px 15px;font-size:.84rem}#wheel .hf-btn:disabled{opacity:.55;cursor:default;transform:none}#wheel .hf-status{margin-top:12px;font-size:.85rem;color:var(--hf-muted);min-height:1.2em}@media (max-width:980px){#wheel{grid-template-columns:1fr;gap:30px}#wheel .hf-actions{grid-template-columns:1fr 1fr}}@media (max-width:560px){#wheel .hf-actions{grid-template-columns:1fr}}@media (prefers-reduced-motion:reduce){#wheel .hf-ring{transition:none}}#wheel .hf-size--mw{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;min-width:48px;height:auto;padding-top:6px;padding-bottom:6px}#wheel .hf-size--mw span,#wheel .hf-size--mw small{font-size:.82rem;font-weight:700;line-height:1.15}#wheel .hf-size--mw small{opacity:.75}#wheel .hf-swatch-hint{text-transform:none;letter-spacing:0;font-weight:600;opacity:.8;margin-left:4px}#wheel .hf-wheel-hint{margin:8px 0 0;text-align:center;font-size:.9rem;line-height:1.45;color:var(--hf-muted)}#wheel .hf-wheel-hint b{color:var(--hf-pink);font-weight:800}#wheel .hf-howto{width:min(640px,100%);margin:16px 0 0;padding:14px 16px;border:2px solid var(--hf-teal,#13C2BB);border-left-width:6px;border-radius:12px;background:#F2FBFA;text-align:left}#wheel .hf-howto__title{margin:0 0 4px;font-size:.78rem;font-weight:900;letter-spacing:.08em;text-transform:uppercase;color:#078A85}#wheel .hf-howto__text{margin:0;font-size:.95rem;line-height:1.45;color:var(--hf-ink,#0E0E11);font-weight:600}#wheel .hf-howto .hf-wheel-hint{text-align:left;font-size:.85rem}#wheel .hf-quality{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 0;padding:0}#wheel .hf-quality li{font-size:.78rem;font-weight:800;padding:5px 10px;border-radius:999px;background:#0E0E11;color:#fff}#wheel .hf-quality li::before{content:\"\\2713 \";color:#13C2BB;white-space:pre}#wheel .hf-presale{margin:14px 0 0;padding:10px 12px;border-radius:10px;background:#FDE7F6;border-left:4px solid var(--hf-pink);font-size:.92rem;line-height:1.4;color:var(--hf-ink)}#wheel .hf-presale b{color:#C4008A;margin-right:6px;text-transform:uppercase;letter-spacing:.04em;font-size:.8rem}";
function run(){
(function () {
  'use strict';

  // ---------------------------------------------------------------
  // CONFIG
  // ---------------------------------------------------------------
  // Lightspeed caps a product at 3 attributes / 200 variant combinations, and
  // 15 soles x 22 straps x 14 sizes = 4,620. So color is NOT a product variant.
  // The color choices ride on the order comments, which is what the client
  // reads when fulfilling.
  var HF = {
    // A pair goes into the bag as TWO lines - a sole and a strap - each from its
    // own inventory bin (Colour x Size variants), so Lightspeed counts every piece.
    // The old one-line "Custom Hasta Flip Flops" flow lives in
    // hasta-wheel-section.combo-mode.min.html if it's ever needed again.
    optionSize: 'Size',
    // Pair prices for display (Zach 2026-11-14). Retail charges: Sole - Adult $40, Sole - Kids $30, straps $0.
    price: { Adult: 40, Kids: 30 },
    // Adult sizes are men's sizes; women's per Zach (2026-11-07: "Mens 10/Womens 9"), applied as W = M - 1.
    // Change the numbers here if the size chart says otherwise.
    womens: { 5: 4, 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 11: 10, 12: 11 },
    optionColour: 'Color',        // Retail variant attribute name (renamed from 'Colour', 2026-11-01)
    optionColourAlt: ['Colour'],  // tried if the first name is rejected (rename still syncing to eCom)
    // eCom product IDs of the four bins. Adult / Kids is picked from the size.
    bins: {
      soleAdult: 867834595, soleKids: 867833894,     // Hasta Sole - Adult / - Kids
      strapAdult: 867833676, strapKids: 867833936    // Hasta Strap - Adult / - Kids
    },
    commentHeading: 'HASTA COLOR SELECTIONS'
  };

  // Pantone references live in ../Hasta-Color-Spec.md - the wheel only needs hex.
  var COLORS = [
    { name: 'Black',           hex: '#1C1C1C' },
    { name: 'Tan',             hex: '#A89A8E', slug: 'grey-tan' },   // Retail renamed 'Grey / Tan' -> 'Tan' (2026-11-01); photo files keep grey-tan
    { name: 'White',           hex: '#FFFFFF' },
    { name: 'Red',             hex: '#E03C31' },
    { name: 'Green',           hex: '#00A651' },
    { name: 'Pink',            hex: '#E6479B' },
    { name: 'Purple',          hex: '#92278F' },
    { name: 'Yellow',          hex: '#FCE300' },
    { name: 'Orange',          hex: '#FF6A13' },
    { name: 'Teal',            hex: '#2DC6B5' },
    { name: 'Coral',           hex: '#FF7058' },
    { name: 'Dark Green',      hex: '#3E4923' },
    { name: 'Blue',            hex: '#009FDA' },
    { name: 'Navy Blue',       hex: '#0A1F44' },
    { name: 'Light Baby Blue', hex: '#6FC0E8' }
  ];

  var JELLIES = [
    // Names exactly as the client lists them. Every jelly name ends in "Jelly",
    // so nothing else needs to append the word.
    { name: 'Smoke Jelly',  hex: '#4A4A4A', jelly: true },
    { name: 'Clear Jelly',  hex: '#DCE9EE', jelly: true },
    { name: 'Pink Jelly',   hex: '#EC1F8D', jelly: true },
    { name: 'Orange Jelly', hex: '#FF7A00', jelly: true },
    { name: 'Yellow Jelly', hex: '#EFE600', jelly: true },
    { name: 'Blue Jelly',   hex: '#12B5E5', jelly: true },
    { name: 'Green Jelly',  hex: '#8BD117', jelly: true }
  ];

  // All 22 strap options: the 15 solids plus the 7 translucent jellies.
  var STRAPS = COLORS.concat(JELLIES);
  // Order round the outer ring: each jelly sits next to its matching solid
  // (Smoke by Black, Clear by White, ...). Display only; STRAPS indexes stay put.
  var RING_ORDER = (function () {
    var next = { 'Black': 'Smoke Jelly', 'White': 'Clear Jelly', 'Pink': 'Pink Jelly', 'Orange': 'Orange Jelly',
                 'Yellow': 'Yellow Jelly', 'Blue': 'Blue Jelly', 'Green': 'Green Jelly' };
    var byName = {}; STRAPS.forEach(function (c, i) { byName[c.name] = i; });
    var out = [];
    COLORS.forEach(function (c, i) { out.push(i); if (next[c.name] != null) out.push(byName[next[c.name]]); });
    STRAPS.forEach(function (c, i) { if (out.indexOf(i) < 0) out.push(i); });
    return out;
  })();
  var RING_POS = []; RING_ORDER.forEach(function (si, pos) { RING_POS[si] = pos; });

  var SIZES_ADULT = ['5','6','7','8','9','10','11','12'];
  var SIZES_KIDS  = ['11','12','13','1','2','3'];

  // Two-ring geometry (viewBox 600). Inner ring: 15 soles at 24 degrees, heel
  // toward the center, toe out (per the patent), each wearing the chosen strap.
  // Outer ring: 22 straps at 16.4 degrees on a pale "clear disc" band.
  var CX = 300, CY = 300;
  var R = 136, S = 0.30;            // inner ring: slot radius, shoe scale (heel r~72, toe r~199)
  var RT = 246, ST = 0.31;          // outer ring: strap centre radius, scale (r~210-282)
  var R_DIV = 205, R_BAND = 287;    // divider between the rings, edge of the strap band
  var STEP = 360 / COLORS.length;   // 24 degrees
  var STEP_T = 360 / STRAPS.length; // ~16.4 degrees
  var mod = function (n, m) { return ((n % m) + m) % m; };
  var SVG_NS = 'http://www.w3.org/2000/svg';

  // Wheel art = real photo layers: 15 soles + 22 straps cut from one master shoe
  // photo and re-toned to each colour (tools/photo-layers.py). Same mold, so any
  // strap registers on any sole. Files: hasta-assets/layers/{sole,strap}-<slug>.webp
  var LAYER = HF.layerBase || 'https://cdn.jsdelivr.net/gh/KrauseysDevelopment/hasta-assets@2e9c1e0ee665689c1ca129c7c7534d20d4b749b9/layers/';
  var layerUrl = function (kind, c) { return LAYER + kind + '-' + slugOf(c) + '.webp'; };
  var SHOE = { x: 21, y: 24, width: 160, height: 422 };   // slot box, toe at the top

  var root = document.getElementById('wheel');
  if (!root) return;

  // Real photos of all 330 combos, hosted in the public hasta-assets repo and
  // served by jsDelivr. The file name is built from the colour names
  // ("Grey / Tan" + "Smoke Jelly" -> grey-tan--smoke-jelly.jpg), so a new colour
  // only needs its photo uploaded under the same slug. If a photo is missing or
  // fails to load, the vector drawing stays up.
  var PHOTO_BASE = 'https://cdn.jsdelivr.net/gh/KrauseysDevelopment/hasta-assets@f1e48a4fd6661d55ea06467f7096fb5511c1f87c/combos/';
  var slug = function (n) { return n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); };
  function slugOf(c) { return c.slug || slug(c.name); }
  function photoFor(sole, strap) { return PHOTO_BASE + slugOf(sole) + '--' + slugOf(strap) + '.jpg'; }

  var state = { sole: 5, strap: 9, size: 'Adult 9' };
  var rings = {};   // { sole: {g, rotation, spinning, pending}, strap: {...} }
  var shoeStraps = [];   // the strap image on each of the 15 soles, recoloured in place

  // Every sole on the inner ring wears the chosen strap. Called from render(), so
  // after a strap spin the soles change once the outer ring has landed.
  function paintStraps() {
    var c = STRAPS[state.strap];
    shoeStraps.forEach(function (im) { if (im.hfColor !== c) { im.hfColor = c; im.hfPaint(c); } });
  }

  // ---------------------------------------------------------------
  // SVG helpers
  // ---------------------------------------------------------------
  function el(name, attrs) {
    var n = document.createElementNS(SVG_NS, name);
    for (var k in attrs) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); }
    return n;
  }

  function layer(kind, c) {
    var im = el('image', { x: SHOE.x, y: SHOE.y, width: SHOE.width, height: SHOE.height, href: layerUrl(kind, c) });
    im.hfPaint = function (c2) { im.setAttribute('href', layerUrl(kind, c2)); };
    return im;
  }

  function polar(r, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  }

  // Wedge of an annulus, used as an invisible click target.
  function wedge(rInner, rOuter, i, st) {
    st = st || STEP;
    var a0 = i * st - st / 2, a1 = i * st + st / 2;
    var o0 = polar(rOuter, a0), o1 = polar(rOuter, a1);
    var i1 = polar(rInner, a1), i0 = polar(rInner, a0);
    return 'M' + o0[0].toFixed(2) + ',' + o0[1].toFixed(2) +
           ' A' + rOuter + ',' + rOuter + ' 0 0 1 ' + o1[0].toFixed(2) + ',' + o1[1].toFixed(2) +
           ' L' + i1[0].toFixed(2) + ',' + i1[1].toFixed(2) +
           ' A' + rInner + ',' + rInner + ' 0 0 0 ' + i0[0].toFixed(2) + ',' + i0[1].toFixed(2) + ' Z';
  }

  // ---------------------------------------------------------------
  // Build the concentric stage
  // ---------------------------------------------------------------
  // Spin both rings at once. Used by the Spin Both button and by clicking the
  // HASTA hub in the middle of the wheel.
  function spinBoth() {
    rotate('sole', Math.floor(Math.random() * COLORS.length), 'spin');
    rotate('strap', Math.floor(Math.random() * STRAPS.length), 'spin');
  }

  function buildStage() {
    var svg = root.querySelector('.hf-wheel');
    svg.style.opacity = 0; svg.style.transition = 'opacity .35s ease';
    (function () {
      var all = COLORS.map(function (c) { return layerUrl('sole', c); })
        .concat(STRAPS.map(function (c) { return layerUrl('strap', c); }));
      var left = all.length, show = function () { svg.style.opacity = 1; };
      all.forEach(function (u) { var i = new Image(); i.onload = i.onerror = function () { if (--left === 0) show(); }; i.src = u; });
      setTimeout(show, 2500);
    })();

    var defs = el('defs', {});
    var f = el('filter', { id: 'hf-sh', x: '-40%', y: '-40%', width: '180%', height: '180%' });
    f.appendChild(el('feDropShadow', { dx: 0, dy: 3, stdDeviation: 3.2, 'flood-color': '#0E0E11', 'flood-opacity': 0.26 }));
    defs.appendChild(f);
    var grad = el('radialGradient', { id: 'hf-disc', cx: '50%', cy: '42%', r: '62%' });
    grad.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffffff' }));
    grad.appendChild(el('stop', { offset: '100%', 'stop-color': '#EEF0F2' }));
    defs.appendChild(grad);
    svg.appendChild(defs);

    // Outer disc + rims
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 297, fill: 'url(#hf-disc)' }));
    // Rim like the logo: a black frame with a hot pink line inside it.
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 295, fill: 'none', stroke: '#0E0E11', 'stroke-width': 7 }));
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 289.5, fill: 'none', stroke: '#F607B0', 'stroke-width': 3.5 }));
    // Strap band: a pale tint, like the real clear disc, so the clear and smoke jellies read.
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: R_BAND, fill: '#E4ECF2' }));
    // Inner face holding the soles, and the divider between the two rings.
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: R_DIV, fill: '#ffffff', stroke: 'rgba(17,16,20,.08)', 'stroke-width': 1 }));
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: R_DIV - 3, fill: 'none', stroke: '#13C2BB', 'stroke-width': 4, opacity: .85 }));

    // Centre face, drawn UNDER the discs so it can never clip a heel.
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 66, fill: '#ffffff', stroke: 'rgba(17,16,20,.08)', 'stroke-width': 1 }));
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 63, fill: 'none', stroke: '#13C2BB', 'stroke-width': 4, opacity: .85 }));

    // --- the two rings ---
    // Inner: 15 soles, each with a strap layer on top (all the chosen strap).
    var soleRing = el('g', { class: 'hf-ring', filter: 'url(#hf-sh)' });
    COLORS.forEach(function (c, i) {
      var g = el('g', { transform: 'translate(' + CX + ' ' + CY + ') rotate(' + (i * STEP) + ') translate(0 ' + (-R) +
              ') scale(' + S + ') translate(-100 -235)' });
      g.appendChild(layer('sole', c));
      var st = layer('strap', STRAPS[state.strap]);
      g.appendChild(st); shoeStraps.push(st);
      soleRing.appendChild(g);
    });
    // Outer: all 22 straps on their own, in RING_ORDER. Strap art is centred on
    // the strap itself (image y ~183), not the whole shoe.
    var strapLayer = el('g', { class: 'hf-ring', filter: 'url(#hf-sh)' });
    RING_ORDER.forEach(function (si, pos) {
      var g = el('g', { transform: 'translate(' + CX + ' ' + CY + ') rotate(' + (pos * STEP_T) + ') translate(0 ' + (-RT) +
              ') scale(' + ST + ') translate(-100 -183)' });
      g.appendChild(layer('strap', STRAPS[si]));
      strapLayer.appendChild(g);
    });
    svg.appendChild(soleRing); svg.appendChild(strapLayer);
    paintStraps();

    // Fixed frame under the pointer, round the sole + strap you're getting.
    svg.appendChild(el('rect', { x: CX - 33, y: CY - R_BAND + 2, width: 66, height: R_BAND - 70, rx: 30,
      fill: 'none', stroke: '#F607B0', 'stroke-width': 3.5, 'pointer-events': 'none', opacity: .9 }));

    // The hub sits on top of everything and is a button - it spins both discs.
    var hub = el('g', { class: 'hf-hub', role: 'button', tabindex: '0' });
    var hubTitle = el('title', {});
    hubTitle.textContent = 'Spin both wheels';
    hub.appendChild(hubTitle);
    hub.appendChild(el('circle', { cx: CX, cy: CY, r: 56, fill: '#0E0E11', stroke: '#fff', 'stroke-width': 5 }));
    var mark = el('text', {
      x: CX, y: CY + 8, 'text-anchor': 'middle', fill: '#F607B0',
      'font-size': 24, 'font-weight': 800, 'font-family': 'inherit', 'letter-spacing': 1.5
    });
    mark.textContent = 'HASTA';
    hub.appendChild(mark);
    hub.addEventListener('click', spinBoth);
    hub.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spinBoth(); }
    });
    svg.appendChild(hub);

    // Click targets: the inner ring picks a sole, the outer ring picks a strap.
    // Position 0 is the pointer, so clicking a slot m places round brings that
    // colour to the pointer.
    var hits = el('g', {});
    COLORS.forEach(function (c, m) {
      var o = el('path', { d: wedge(66, R_DIV, m), fill: 'rgba(0,0,0,0)', class: 'hf-hit' });
      var ot = el('title', {}); ot.textContent = 'Choose this sole'; o.appendChild(ot);
      o.addEventListener('click', function () { pick('sole', mod(state.sole + m, COLORS.length)); });
      hits.appendChild(o);
    });
    STRAPS.forEach(function (c, m) {
      var n = el('path', { d: wedge(R_DIV, R_BAND + 4, m, STEP_T), fill: 'rgba(0,0,0,0)', class: 'hf-hit' });
      var nt = el('title', {}); nt.textContent = 'Choose this strap'; n.appendChild(nt);
      n.addEventListener('click', function () { pick('strap', RING_ORDER[mod(RING_POS[state.strap] + m, STRAPS.length)]); });
      hits.appendChild(n);
    });
    svg.appendChild(hits);

    rings.sole  = { g: soleRing,  rotation: 0, spinning: false, pending: state.sole };
    rings.strap = { g: strapLayer, rotation: 0, spinning: false, pending: state.strap };

    [soleRing, strapLayer].forEach(function (g) {
      g.addEventListener('transitionend', function (e) {
        if (e.target !== g) return;   // nested disc, ignore the child's event
        settle(g === soleRing ? 'sole' : 'strap');
      });
    });

    // Place both rings at their starting angle with no animation. Animating here
    // would fire on the same frame the rings are created, the browser skips the
    // transition, transitionend never arrives, and every wheel deadlocks.
    rotate('sole', state.sole, 'instant');
    rotate('strap', state.strap, 'instant');
  }

  // Commit a finished spin. Called by transitionend and by a watchdog timer, so a
  // dropped transitionend can never leave a ring stuck in the spinning state.
  function settle(key) {
    var r = rings[key];
    if (!r || !r.spinning) return;
    clearTimeout(r.timer);
    r.spinning = false;
    r.g.classList.remove('hf-ring--quick');
    state[key] = r.pending;
    syncSliders();
    render();
  }

  // mode: 'spin' (long, random extra turns) | 'quick' (short) | 'instant' (no animation)
  function rotate(key, idx, mode) {
    var r = rings[key];
    if (!r) return;
    if (r.spinning && mode !== 'instant') return;

    var current = mod(r.rotation, 360);
    // Each ring rotates to bring the chosen slot under the pointer.
    var target = key === 'sole' ? mod(-(idx * STEP), 360) : mod(-(RING_POS[idx] * STEP_T), 360);
    var delta = target - current;

    if (mode === 'spin') {
      delta = mod(delta, 360) + (4 + Math.floor(Math.random() * 3)) * 360;
    } else {
      if (delta > 180) delta -= 360;      // take the short way round
      if (delta < -180) delta += 360;
    }

    r.pending = idx;
    warmOne(rings.sole.pending, rings.strap.pending);

    if (mode === 'instant') {
      clearTimeout(r.timer);
      r.spinning = false;
      r.g.classList.add('hf-ring--instant');
      r.rotation += delta;
      r.g.style.transform = 'rotate(' + r.rotation + 'deg)';
      void r.g.getBoundingClientRect();    // flush the frame before re-enabling
      r.g.classList.remove('hf-ring--instant');
      state[key] = idx;
      render();
      return;
    }

    if (Math.abs(delta) < 0.01) {
      state[key] = idx;
      render();
      return;
    }

    r.g.classList.toggle('hf-ring--quick', mode === 'quick');
    r.spinning = true;
    r.rotation += delta;
    r.g.style.transform = 'rotate(' + r.rotation + 'deg)';
    clearTimeout(r.timer);
    r.timer = setTimeout(function () { settle(key); }, mode === 'quick' ? 700 : 3600);
  }

  function pick(key, idx) {
    rotate(key, idx, 'quick');
    root.querySelector('[data-slider="' + key + '"]').value = key === 'strap' ? RING_POS[idx] : idx;
  }

  function syncSliders() {
    root.querySelector('[data-slider="sole"]').value = state.sole;
    root.querySelector('[data-slider="strap"]').value = RING_POS[state.strap];   // strap slider walks the ring order
  }

  // ---------------------------------------------------------------
  // Builder controls
  // ---------------------------------------------------------------
  function currentStrap() { return STRAPS[state.strap]; }

  function buildSizes(role, group, list) {
    var wrap = root.querySelector('[data-role="' + role + '"]');
    list.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hf-size';
      if (group === 'Adult' && HF.womens[s] != null) {
        b.className = 'hf-size hf-size--mw';
        b.innerHTML = '<span>M' + s + '</span><small>W' + HF.womens[s] + '</small>';
        b.setAttribute('aria-label', "Adult " + s + ": men's " + s + ", women's " + HF.womens[s]);
      } else {
        b.textContent = s;
        b.setAttribute('aria-label', group + ' ' + s);
      }
      b.dataset.size = group + ' ' + s;
      b.addEventListener('click', function () { state.size = group + ' ' + s; render(); });
      wrap.appendChild(b);
    });
  }

  // Photo cache warming: the pick a spin will land on is fetched as the spin
  // starts, and once a photo shows, every strap for that sole loads quietly.
  var warmed = {};
  function warmOne(si, ti) {
    var u = photoFor(COLORS[si], STRAPS[ti]);
    if (warmed[u]) return;
    warmed[u] = new Image(); warmed[u].src = u;
  }
  function warmSole(si) {
    if (warmed['s' + si]) return;
    warmed['s' + si] = 1;
    STRAPS.forEach(function (t, ti) { setTimeout(function () { warmOne(si, ti); }, 150 * ti); });
  }

  function render() {
    var sole = COLORS[state.sole];
    var strap = currentStrap();
    paintStraps();

    root.querySelector('[data-role="sole-name"]').textContent = sole.name;
    root.querySelector('[data-role="strap-name"]').textContent =
      strap.name;
    root.querySelector('[data-role="sole-detail"]').textContent = sole.name;
    root.querySelector('[data-role="strap-detail"]').textContent =
      strap.name + (strap.jelly ? ' · translucent' : '');

    // Real photo only. The previous photo stays up (dimmed) until the new one
    // has fully downloaded, so nothing flashes; a late load from an older pick
    // is ignored. Photos are pre-warmed (see warm) so most swaps are instant.
    var box  = root.querySelector('[data-role="preview-box"]');
    var shot = root.querySelector('[data-role="preview-photo"]');
    var url  = photoFor(sole, strap);
    shot.alt = sole.name + ' sole with ' + strap.name + ' strap';
    if (shot.dataset.want !== url) {
      shot.dataset.want = url;
      box.classList.add('is-loading');
      var pre = new Image();
      pre.addEventListener('load', function () {
        if (shot.dataset.want !== url) return;
        shot.src = url;
        shot.classList.remove('is-wait');
        box.classList.remove('is-loading');
        warmSole(state.sole);
      });
      pre.addEventListener('error', function () {
        if (shot.dataset.want === url) box.classList.remove('is-loading');
      });
      pre.src = url;
    }

    Array.prototype.forEach.call(root.querySelectorAll('.hf-size'), function (b) {
      b.classList.toggle('is-on', b.dataset.size === state.size);
    });
    var kidsSize = state.size.indexOf('Kids') === 0;
    var now = root.querySelector('[data-role="price-now"]');
    if (now) now.textContent = '$' + HF.price[kidsSize ? 'Kids' : 'Adult'] + (kidsSize ? ' kids pair' : ' adult pair');
  }

  // ---------------------------------------------------------------
  // Cart, via the Lightspeed eCom (Ecwid) storefront JS API
  // ---------------------------------------------------------------
  function say(msg) { root.querySelector('[data-role="status"]').textContent = msg || ''; }

  // The storefront script loads asynchronously and is usually NOT defined yet
  // when this section mounts, so poll rather than assume.
  function whenEcwidReady(cb) {
    var tries = 0;
    (function look() {
      if (typeof Ecwid !== 'undefined' && Ecwid.Cart) { cb(true); return; }
      if (++tries > 60) { cb(false); return; }
      setTimeout(look, 250);
    })();
  }

  var LINES_KEY = 'hastaOrderLines';

  function readLines() {
    try { return JSON.parse(sessionStorage.getItem(LINES_KEY) || '[]'); }
    catch (e) { return []; }
  }

  function writeComments(lines) {
    try { sessionStorage.setItem(LINES_KEY, JSON.stringify(lines)); } catch (e) {}
    if (!lines.length) { Ecwid.Cart.setOrderComments(''); return; }
    var body = lines.map(function (l, i) {
      return (i + 1) + '. Sole: ' + l.sole + '  |  Strap: ' + l.strap + '  |  Size: ' + l.size + ((l.qty || 1) > 1 ? '  |  Qty: ' + l.qty : '');
    }).join('\n');
    Ecwid.Cart.setOrderComments(HF.commentHeading + '\n' + body);
  }

  // --- bag plumbing -----------------------------------------------
  function cartGet(cb) { Ecwid.Cart.get(cb); }
  function sameLine(it, id, opts) {
    if (it.product.id !== id) return false;
    var o = it.options || {};
    for (var k in opts) if (o[k] !== opts[k]) return false;
    return true;
  }
  function qtyOf(cart, id, opts) {
    var n = 0;
    (cart.items || []).forEach(function (it) { if (sameLine(it, id, opts)) n += it.quantity; });
    return n;
  }
  // Add one of a line and report whether EXACTLY that line landed. Ecwid says
  // "success" in two cases where it didn't: a tracked variant that's out of
  // stock (adds nothing), and a colour name it doesn't recognise - it silently
  // adds the product's DEFAULT variant instead. So compare the bag before and
  // after, and take back any stray line so the wrong piece never ships.
  // (Colour names in Retail must match COLORS / STRAPS here letter for letter.)
  function addOne(id, opts, done) {
    cartGet(function (before) {
      var q0 = qtyOf(before, id, opts), t0 = qtyOf(before, id, {});
      Ecwid.Cart.addProduct({ id: id, quantity: 1, options: opts, callback: function (ok) {
        cartGet(function (after) {
          if (ok && qtyOf(after, id, opts) > q0) { done(true); return; }
          if (qtyOf(after, id, {}) <= t0) { done(false); return; }
          var items = after.items || [], i = items.length;   // find the stray and undo it
          while (i--) if (sameLine(items[i], id, {}) && !sameLine(items[i], id, opts)) break;
          removeOne(id, items[i].options || {}, function () { done(false); });
        });
      }});
    });
  }
  // Take one back off (used when the strap half of a pair fails).
  function removeOne(id, opts, done) {
    cartGet(function (cart) {
      var items = cart.items || [], i = items.length;
      while (i--) if (sameLine(items[i], id, opts)) break;
      if (i < 0) { done(); return; }
      var left = items[i].quantity - 1;
      Ecwid.Cart.removeProduct(i, function () {
        if (left > 0) Ecwid.Cart.addProduct({ id: id, quantity: left, options: opts, callback: function () { done(); } });
        else done();
      });
    });
  }

  function addToCart(thenCheckout) {
    var sole = COLORS[state.sole];
    var strap = currentStrap();
    var pair = sole.name + ' sole, ' + strap.name + ' strap, size ' + state.size;

    if (typeof Ecwid === 'undefined' || !Ecwid.Cart) {
      say('Bag not connected yet. ' + pair + '.');
      return;
    }
    function added() {
      window.__hfPairBusy = false;
      // site-extras.js rebuilds the color notes from the bag itself (all tabs); let it, when it's loaded.
      if (window.HastaCart && window.HastaCart.sync) { window.HastaCart.sync(); say('Added: ' + pair + '.'); if (!thenCheckout && window.HastaBag) window.HastaBag.open(); if (thenCheckout && Ecwid.openPage) Ecwid.openPage('cart'); return; }
      var lines = readLines();
      // one line per distinct pair, with a quantity (same format site-extras.js writes)
      var hit = null;
      lines.forEach(function (l) { if (!hit && l.sole === sole.name && l.strap === strap.name && l.size === state.size) hit = l; });
      if (hit) hit.qty = (hit.qty || 1) + 1;
      else lines.push({ sole: sole.name, strap: strap.name, size: state.size, qty: 1 });
      writeComments(lines);
      say('Added: ' + pair + '.');
      if (!thenCheckout && window.HastaBag) window.HastaBag.open();
      if (thenCheckout && Ecwid.openPage) Ecwid.openPage('cart');
    }
    function soldOut(what) { window.__hfPairBusy = false; say('Sorry, the ' + what + ' is sold out in ' + state.size + '. Try another color or size.'); }
    say('Adding to your bag...');
    window.__hfPairBusy = true;   // site-extras.js holds the bag drawer until the pair is complete

    var kids = state.size.indexOf('Kids') === 0;
      var soleId = kids ? HF.bins.soleKids : HF.bins.soleAdult;
      var strapId = kids ? HF.bins.strapKids : HF.bins.strapAdult;
      // Try the colour option under each known attribute name until one is accepted.
      function addColor(id, colorName, cb) {
        var keys = [HF.optionColour].concat(HF.optionColourAlt || []), i = 0;
        (function tryNext() {
          var o = {}; o[keys[i]] = colorName; o[HF.optionSize] = state.size;
          addOne(id, o, function (ok) {
            if (ok) { cb(true, o); return; }
            if (++i < keys.length) { tryNext(); return; }
            cb(false, o);
          });
        })();
      }
      addColor(soleId, sole.name, function (ok, so) {
        if (!ok) { soldOut(sole.name + ' sole'); return; }
        addColor(strapId, strap.name, function (ok2) {
          if (ok2) { added(); return; }
          // never leave half a pair in the bag
          removeOne(soleId, so, function () { soldOut(strap.name + ' strap'); });
        });
      });
  }

  function watchCart() {
    if (!Ecwid.OnCartChanged) return;
    Ecwid.OnCartChanged.add(function (cart) {
      if (cart && cart.productsQuantity === 0 && readLines().length) writeComments([]);
    });
  }

  // ---------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------
  buildStage();
  syncSliders();
  buildSizes('sizes-adult', 'Adult', SIZES_ADULT);
  buildSizes('sizes-kids', 'Kids', SIZES_KIDS);

  ['sole', 'strap'].forEach(function (key) {
    root.querySelector('[data-slider="' + key + '"]').addEventListener('input', function () {
      // Dragging fires fast, so snap instantly rather than queueing animations.
      var v = parseInt(this.value, 10);
      rotate(key, key === 'strap' ? RING_ORDER[v] : v, 'instant');
    });
    var spinBtn = root.querySelector('[data-spin="' + key + '"]');   // spin buttons removed 2026-11-02 (Zach); kept null-safe
    if (spinBtn) spinBtn.addEventListener('click', function () {
      var n = (key === 'sole' ? COLORS : STRAPS).length;
      rotate(key, Math.floor(Math.random() * n), 'spin');
    });
  });
  var spinAll = root.querySelector('[data-spin="both"]');
  if (spinAll) spinAll.addEventListener('click', spinBoth);

  root.querySelector('[data-role="add"]').addEventListener('click', function () { addToCart(false); });
  root.querySelector('[data-role="buy"]').addEventListener('click', function () { addToCart(true); });

  // Presets from the URL, e.g. ?sole=White&strap=Orange%20Jelly&size=Adult%208
  // (the Shop page links in with these so every combo goes through the bins).
  (function () {
    var q = new URLSearchParams(location.search);
    var ALIAS = { 'Grey / Tan': 'Tan' };   // old links
    var find = function (list, n) { n = ALIAS[n] || n; for (var i = 0; i < list.length; i++) if (list[i].name === n) return i; return -1; };
    var si = find(COLORS, q.get('sole')), ti = find(STRAPS, q.get('strap')), z = q.get('size');
    if (si >= 0) rotate('sole', si, 'instant');
    if (ti >= 0) rotate('strap', ti, 'instant');
    if (z && /^(Adult|Kids) \d+$/.test(z)) state.size = z;
    if (si >= 0 || ti >= 0) setTimeout(function () { root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 400);
  })();

  syncSliders();
  render();

  var addBtn = root.querySelector('[data-role="add"]');
  var buyBtn = root.querySelector('[data-role="buy"]');
  addBtn.disabled = buyBtn.disabled = true;
  say('Connecting to the store...');
  whenEcwidReady(function (ready) {
    addBtn.disabled = buyBtn.disabled = false;
    if (ready) { say(''); watchCart(); }
    else { say('Store did not load. Selections still work; reload to try again.'); }
  });
})();
}
function go(){if(document.getElementById("wheel"))return;var root=document.getElementById("ec-instantsite-website");if(root&&!root.__vue_app__)return;if(location.pathname.replace(/\/+$/,"")!=="")return;var anchor=document.getElementById("tile-custom-code-V2fSDh");if(!anchor)return;if(!document.getElementById("hf-wheel-css")){var st=document.createElement("style");st.id="hf-wheel-css";st.textContent=C;document.head.appendChild(st);}var w=document.createElement("div");w.id="tile-hf-wheel";w.innerHTML=M;anchor.parentNode.insertBefore(w,anchor);run();if(location.hash==="#wheel"){var el=document.getElementById("wheel");el&&setTimeout(function(){el.scrollIntoView({block:"start"})},300);}}
go();document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",go);setInterval(go,1000);})();
