/* SU ALTI
   Bitkiler: yanlarda dipten yükselen uzun yosunlar, kumda seyrek deniz otu, tüy mercan ve anemon. Akıntı dipten uca doğru yürür.
   Silüetler: geniş turlar atar; bize yaklaşınca büyür ve koyulaşır, uzaklaşınca küçülüp suya karışır. Dönüşte incelip aynalanır.
   Yüzen: gövdesi arkaya doğru kıvrılır, kuyruk yüzgeci çırpar.
   AKINTI: sallanmanın büyüklüğü, TEMPO: sallanmanın hızı, SILUET: silüetlerin koyuluğu (0 kapatır), HIZ: turların hızı, KUYRUK: yüzenin kuyruk hareketi */
const DENIZ = { AKINTI: 1, TEMPO: 1, SILUET: 1, HIZ: 1, KUYRUK: 1, KARE: 15 };
/* [tür, yakındaki boyu, yüksekliği (bölümün oranı), turun eğimi: ekranı geçerken ne kadar yaklaşıp uzaklaşır, bir tur kaç saniye, nereden başlar]
   Turlar ekrandan geniştir: U dönüşü kenarın dışında kalır, ekranda hep yandan ya da çaprazdan görünürler. */
const SURU = [["elasmo", 470, .33, .75, 138, 1.2], ["ikti", 320, .46, -.7, 98, 4.4], ["mosa", 520, .60, .6, 150, 5.4], ["kaplumbaga", 230, .22, -.8, 128, 2.2], ["plio", 440, .72, .7, 142, 3.5]];

function deniziCanlandir(deniz, yuzen, sakin) {
  const dar = () => innerWidth <= 760, kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), yum = v => (v = kis(v)) * v * (3 - 2 * v);
  let gorunur = false; const isler = []; /* [saniyede kaç kez, iş] */
  bitkiler(); if (DENIZ.SILUET) suru(); if (!sakin) kuyruk(); if (sakin) return;
  let istek = 0, onceki = 0; const don = an => { istek = 0; if (!gorunur || document.hidden) return; istek = requestAnimationFrame(don); for (const i of isler) { const g = an - i.son; if (g < 1000 / i.kare * (i.agir ? ormanYuk : 1) - 5 || i.agir && (ormanSira === an && g < 300)) continue; if (i.agir) ormanSira = an; i.son = an; i.yap(Math.min(g / 1000, .12)); } onceki = an; };
  const uyan = () => { if (!istek) istek = requestAnimationFrame(don); };
  new IntersectionObserver(e => { gorunur = e[e.length - 1].isIntersecting; uyan(); }).observe(deniz); document.addEventListener("visibilitychange", uyan);

  /* ---------- bitkiler ---------- */
  function bitkiler() {
    const tuval = document.createElement("canvas"), gl = tuval.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }); if (!gl) return;
    tuval.className = "su-bitki"; deniz.querySelector(".seabed").after(tuval);
    const p = gl.createProgram();
    for (const [t, k] of [[gl.VERTEX_SHADER, `attribute vec2 a, kok, bag; attribute vec4 oz; attribute vec2 yap; attribute vec3 renk; uniform vec2 boy; uniform float t, g; varying vec3 r;
/* oz: [dipten uca 0-1, evre, boy, yaprak esnekliği], yap: [yaprağın dibinden ucuna 0-1, yaprağın evresi] */
void main() {
  float u = oz.x, f = oz.y, L = oz.z, e = pow(u, 1.45); vec2 p = a;
  float an = oz.w * yap.x * g * (.24 * sin(t * 1.0 - u * 6. + yap.y) + .16 * sin(t * .55 - u * 2.6 + f - .9)), c = cos(an), s = sin(an); p -= bag; p = bag + vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  float x = g * L * e * (.085 * sin(t * .55 - u * 2.6 + f) + .032 * sin(t * .97 - u * 5.2 + f * 1.7) + .055 * sin(t * .26 - kok.x * .0016));
  p += vec2(x, abs(x) * .22 * u); r = renk; gl_Position = vec4(p.x / boy.x * 2. - 1., 1. - p.y / boy.y * 2., 0., 1.);
}`], [gl.FRAGMENT_SHADER, "precision mediump float; varying vec3 r; void main() { gl_FragColor = vec4(r, 1.); }"]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return tuval.remove(); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    let k = 0; for (const [ad, n] of [["a", 2], ["kok", 2], ["bag", 2], ["oz", 4], ["yap", 2], ["renk", 3]]) { const y = gl.getAttribLocation(p, ad); gl.enableVertexAttribArray(y); gl.vertexAttribPointer(y, n, gl.FLOAT, false, 60, k * 4); k += n; }
    const U = a => gl.getUniformLocation(p, a), ut = U("t"), ug = U("g"), ub = U("boy"); let adet = 0, t = 30, genis = 0, yuksek = 0;
    const GUL = [[92, 40, 66], [150, 62, 78], [196, 96, 92], [238, 158, 124]], ALTIN = [[112, 68, 76], [168, 104, 86], [214, 154, 104], [250, 214, 146]], TURKUAZ = [[36, 54, 82], [48, 90, 104], [82, 130, 122], [188, 196, 148]], MOR = [[72, 46, 94], [114, 72, 126], [158, 104, 148], [224, 164, 172]];
    const kur = () => {
      let tohum = 77; const ras = (a = 0, b = 1) => { tohum = tohum + 0x6D2B79F5 | 0; let x = Math.imul(tohum ^ tohum >>> 15, 1 | tohum); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return a + (b - a) * ((x ^ x >>> 14) >>> 0) / 4294967296; };
      const W = deniz.clientWidth, m = dar(), SH = deniz.offsetHeight, H = Math.min(SH, m ? 1250 : 1560), V = [], oran = m ? .72 : 1;
      const [ust, al] = DIP_CIZGI, N = ust.length, kum = (x, d) => { const v = ((x / 2000 % 1) + 1) % 1 * N, i = v | 0, q = L => L[i] + (L[(i + 1) % N] - L[i]) * (v - i); return H - 443 + (q(ust) * (1 - d) + q(al) * d) * 443 / 620; };
      let K, L, F, sis = 0; const SU = [92, 56, 92];
      const ko = (q, c, u, B, e = 0, v = 0, lf = 0) => { V.push(q[0], q[1], K[0], K[1], B ? B[0] : q[0], B ? B[1] : q[1], u, F, L, e, v, lf, ...c.map((z, i) => (z * (1 - sis) + SU[i] * sis) / 255)); };
      const serit = (P, en, renk, ust) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d], wa = en(i / (P.length - 1)), wb = en((i + 1) / (P.length - 1)), q = [[a[0] + n[0] * wa, a[1] + n[1] * wa], [a[0] - n[0] * wa, a[1] - n[1] * wa], [b[0] - n[0] * wb, b[1] - n[1] * wb], [b[0] + n[0] * wb, b[1] + n[1] * wb]], o = [i, i, i + 1, i + 1]; for (const j of [0, 1, 2, 0, 2, 3]) ust(q[j], renk, o[j] / (P.length - 1)); } };
      /* yaprak: iki tonlu, ucu sivri, hafif dalgalı */
      const yaprak = (B, u, an, boy, en, pal, esnek, kivrim) => {
        const lf = ras(0, 6.3), P = [], n = 7; let x = B[0], y = B[1], a = an; for (let i = 0; i <= n; i++) { P.push([x, y]); x += Math.cos(a) * boy / n; y += Math.sin(a) * boy / n; a += kivrim / n; }
        const nor = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, w = i => en * Math.sin(Math.PI * Math.pow(i / n, .62)) * (1 + .16 * Math.sin(i * 2.3 + lf)) + .5;
        for (const [yan, c] of [[1, pal[1]], [-1, pal[2]]]) for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1], na = nor(i), nb = nor(i + 1), A = [a[0] + na[0] * w(i) * yan, a[1] + na[1] * w(i) * yan], C = [b[0] + nb[0] * w(i + 1) * yan, b[1] + nb[1] * w(i + 1) * yan]; for (const [q, j] of [[a, i], [b, i + 1], [C, i + 1], [a, i], [C, i + 1], [A, i]]) ko(q, c, u, B, esnek, j / n, lf); }
        serit(P, v => .9 * (1 - v) + .3, pal[3], (q, c, v) => ko(q, c, u, B, esnek, v, lf));
      };
      const govde = (x, d, boy, egri) => { K = [x, kum(x, d)]; L = boy; F = ras(0, 6.3) * .35 + x * .004; const s = ras(0, 6.3); return v => [x + egri * boy * v * v + Math.sin(v * 4.2 + s) * boy * .018 * v, K[1] - boy * v]; };
      /* uzun yosun: ince gövde, sırayla iki yana yapraklar ve hava keseleri */
      const yosun = (x, boy, pal, puslu, en = 1) => {
        sis = puslu; const g = govde(x, .12, boy, ras(-.05, .05)), n = Math.max(8, boy / 26 | 0), P = Array.from({ length: n + 1 }, (_, i) => g(i / n)); serit(P, v => (3.4 - 2.2 * v) * en, pal[0], (q, c, v) => ko(q, c, v));
        let yan = ras() < .5 ? 1 : -1; for (let y = 46; y < boy; y += ras(24, 36) * en) { const u = y / boy, B = g(u), l = ras(62, 104) * en * (.55 + .6 * Math.sin(Math.PI * (.12 + .8 * u))), a = -Math.PI / 2 + yan * ras(.75, 1.2); yaprak(B, u, a, l, l * .105, pal, 1, -yan * ras(.5, 1)); const r = 4.2 * en, o = [B[0] + yan * r * 1.2, B[1] - r * .4]; for (let i = 0; i < 8; i++) for (const q of [o, [o[0] + r * Math.cos(i * .785), o[1] + r * 1.25 * Math.sin(i * .785)], [o[0] + r * Math.cos((i + 1) * .785), o[1] + r * 1.25 * Math.sin((i + 1) * .785)]]) ko(q, pal[3], u); yan = -yan; }
        yaprak(g(1), 1, -Math.PI / 2, 80 * en, 8 * en, pal, 1, .3);
      };
      /* tüy mercan */
      const tuy = (x, d, boy, pal) => { sis = 0; const g = govde(x, d, boy, ras(-.12, .12)), n = 16; for (let y = boy * .16; y < boy * .97; y += 8.5) { const u = y / boy, B = g(u), l = boy * .17 * Math.sin(Math.PI * (.16 + .78 * u)) + 4; for (const yan of [1, -1]) { const lf = ras(0, 6.3) * .3 + u * 5, a = -Math.PI / 2 + yan * (1.05 - .35 * u), P = Array.from({ length: 4 }, (_, i) => { const v = i / 3; return [B[0] + Math.cos(a) * l * v, B[1] + Math.sin(a) * l * v - l * .22 * v * v]; }); serit(P, v => 2.5 - 1.4 * v, yan > 0 ? pal[2] : pal[1], (q, c, v) => ko(q, c, u, B, .8, v, lf)); } } serit(Array.from({ length: n + 1 }, (_, i) => g(i / n)), v => 2.9 - 1.7 * v, pal[3], (q, c, v) => ko(q, c, v)); };
      /* deniz otu demeti */
      const ot = (x, d, boy, pal, adet) => { sis = 0; for (let i = 0; i < adet; i++) { const s = (i + .5) / adet * 2 - 1, l = boy * (1 - .45 * s * s) * ras(.75, 1.1), g = govde(x + s * boy * .16, d, l, s * .32 + ras(-.06, .06)); serit(Array.from({ length: 9 }, (_, j) => g(j / 8)), v => 3.6 * (1 - v * v) + .4, pal[i % 3 === 0 ? 2 : i % 3 === 1 ? 1 : 0], (q, c, v) => ko(q, c, v)); } };
      /* anemon */
      const anemon = (x, d, r, pal) => { sis = 0; const y0 = kum(x, d); K = [x, y0]; L = r * 2.4; F = ras(0, 6.3); for (let i = 0; i < 15; i++) { const s = i / 14 * 2 - 1, B = [x + s * r * .8, y0 - r * (.95 - .2 * s * s)], lf = ras(0, 6.3), a = -Math.PI / 2 + s * 1.05, l = r * ras(1, 1.35), P = Array.from({ length: 6 }, (_, j) => { const v = j / 5; return [B[0] + Math.cos(a) * l * v, B[1] + Math.sin(a) * l * v - r * .2 * v * v]; }); serit(P, v => r * (.115 - .03 * v), i % 2 ? pal[2] : pal[3], (q, c, v) => ko(q, c, .35, B, 2.2, v, lf)); } const Q = [[x - r * 1.02, y0 + 3], [x + r * 1.02, y0 + 3], [x + r * .8, y0 - r * .98], [x - r * .8, y0 - r * .98]]; for (const [j, c] of [[0, 1], [1, 1], [2, 2], [0, 1], [2, 2], [3, 2]]) ko(Q[j], pal[c], 0); };

      /* yerleşim: uzaktakiler önce */
      const yanlar = m ? [[-.02, .95, TURKUAZ, .62], [1.02, .85, MOR, .62], [.045, .62, MOR, .42], [.965, .56, TURKUAZ, .42], [.0, .36, GUL, .15], [1.0, .30, ALTIN, .15]]
        : [[.085, .80, MOR, .66], [.925, .92, TURKUAZ, .66], [.135, .52, TURKUAZ, .62], [.865, .60, MOR, .62], [.012, .97, TURKUAZ, .42], [.985, .78, GUL, .45], [.060, .64, GUL, .36], [.945, .58, TURKUAZ, .32], [.105, .36, ALTIN, .32], [.895, .34, ALTIN, .32], [.028, .46, MOR, .24], [.970, .42, GUL, .22]];
      for (const [x, b, pal, s] of yanlar) yosun(x * W, b * (H - 480), pal, s, (m ? .72 : 1) * (1.12 - s * .45));
      const dal = W * .60, bos = x => Math.abs(x - dal) > (m ? 70 : 130) && x > 8 && x < W - 8, adim = m ? 92 : 128; let son = -1;
      for (let x = adim * .5; x < W; x += adim * ras(.7, 1.3)) { const d = ras(.06, .34); if (!bos(x)) continue; let c; do c = ras(0, 5) | 0; while (c === son); son = c; if (c === 0) tuy(x, d, ras(110, 190) * oran, GUL); else if (c === 1) ot(x, d, ras(64, 118) * oran, TURKUAZ, 9); else if (c === 2) anemon(x, d + .08, ras(15, 22) * oran, [GUL[0], GUL[1], MOR[2], MOR[3]]); else if (c === 3) ot(x, d, ras(56, 92) * oran, ALTIN, 7); else tuy(x, d, ras(70, 120) * oran, MOR); }

      genis = W; yuksek = SH; const d = Math.min(m ? 1.6 : 1.25, devicePixelRatio || 1); tuval.style.height = H + "px"; tuval.width = Math.round(W * d); tuval.height = Math.round(H * d); gl.viewport(0, 0, tuval.width, tuval.height); gl.uniform2f(ub, W, H); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); adet = V.length / 15; ciz();
    };
    const ciz = () => { gl.uniform1f(ut, t); gl.uniform1f(ug, DENIZ.AKINTI); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, adet); };
    kur(); const yenile = () => { if (deniz.clientWidth !== genis || deniz.offsetHeight !== yuksek) kur(); }; addEventListener("resize", yenile); addEventListener("load", yenile); tuval.addEventListener("webglcontextlost", () => tuval.remove());
    isler.push({ kare: DENIZ.KARE, son: 0, agir: true, yap: dt => { t += dt * DENIZ.TEMPO; ciz(); } }); tuval.dene = () => ({ adet, t, hata: gl.getError() });
  }

  /* ---------- silüetler ----------
     Her hayvan üç boyutlu bir omurga: gövde kesitleri, kuyruk ve yüzgeçler aynı omurgaya bağlı olduğu için hiçbir parça kopmaz;
     dönerken bize burnunu, sonra öbür yanını gösterir, yakındaki ucu büyür. Birim: hayvanın boyu. x ileri, y aşağı, z bize doğru. */
  function suru() {
    const kutu = document.createElement("div"); kutu.className = "su-suru"; kutu.setAttribute("aria-hidden", "true"); deniz.querySelector(".rays").after(kutu);
    /* g: [x, üst, alt]; en: gövdenin genişliği / yüksekliği; yan: kuyruğun yana, dik: aşağı yukarı salınımı
       levha: omurgaya dik duran yüzgeç (kuyruk, sırt); kol: [x, kökün y'si, boy, en, geriye, aşağı, dışarı, salınım, evre] (iki yanda birer tane) */
    const TUR = {
      ikti: { g: [[-.47, .007, .007], [-.40, .016, .016], [-.33, .032, .03], [-.17, .078, .072], [.02, .108, .104], [.18, .092, .098], [.27, .056, .066], [.33, .028, .038], [.42, .014, .02], [.5, .004, .008]], en: .85, yan: .55, dik: .008, hiz: 2.5, levha: [[[-.36, .012], [-.36, -.012], [-.43, -.05], [-.53, -.165], [-.488, -.01], [-.525, .14], [-.43, .05]], [[.07, -.07], [-.0, -.15], [-.06, -.215], [-.055, -.13], [-.09, -.06]]], kol: [[.17, .06, .19, .035, .75, .55, .6, .25, 0], [-.19, .045, .1, .022, .8, .5, .5, .2, 1]] },
      mosa: { g: [[-.5, .004, .004], [-.37, .02, .022], [-.2, .036, .04], [0, .054, .064], [.15, .056, .068], [.26, .042, .05], [.32, .04, .042], [.39, .034, .036], [.46, .018, .022], [.5, .006, .01]], en: 1, yan: .75, dik: .012, hiz: 1.5, levha: [[[-.30, .014], [-.30, -.014], [-.41, -.035], [-.50, -.062], [-.492, .0], [-.545, .1], [-.43, .05]]], kol: [[.16, .04, .15, .03, .75, .5, .6, .25, 0], [-.1, .035, .12, .024, .8, .5, .6, .25, 1.4]] },
      elasmo: { g: [[-.5, .003, .003], [-.38, .018, .018], [-.27, .052, .05], [-.13, .076, .07], [-.01, .05, .05], [.07, .024, .026], [.18, .014, .015], [.3, .011, .011], [.4, .01, .011], [.435, .018, .016], [.475, .012, .012], [.5, .004, .005]], en: 1.3, yan: .22, dik: .012, hiz: 1.2, boyun: -.075, kol: [[-.05, .03, .25, .034, .55, .5, .8, .42, 0], [-.27, .02, .21, .028, .75, .45, .7, .38, 1.5]] },
      plio: { g: [[-.5, .004, .004], [-.39, .02, .02], [-.22, .07, .072], [-.02, .09, .096], [.14, .068, .074], [.22, .052, .054], [.29, .058, .05], [.37, .046, .042], [.45, .022, .026], [.5, .006, .012]], en: 1.15, yan: .28, dik: .012, hiz: 1.3, kol: [[.07, .045, .28, .042, .55, .5, .8, .4, 0], [-.22, .035, .25, .038, .7, .45, .75, .4, 1.6]] },
      kaplumbaga: { g: [[-.36, .008, .01], [-.27, .09, .05], [-.1, .165, .085], [.08, .165, .09], [.22, .1, .07], [.27, .045, .045], [.34, .05, .035], [.42, .035, .03], [.46, .008, .012]], en: 1.5, yan: 0, dik: .004, hiz: 1.35, kol: [[.15, .03, .42, .06, .5, .4, .9, .5, 0], [-.22, .02, .2, .04, .9, .25, .5, .25, 1.2]] }
    };
    const N = 44, TAU = 6.2832;
    /* kesitleri sıklaştır: [x, üst, alt] */
    for (const k in TUR) { const g = TUR[k].g, a = g[0][0], b = g[g.length - 1][0]; TUR[k].k = Array.from({ length: N + 1 }, (_, n) => { const x = a + (b - a) * n / N; let i = 0; while (i < g.length - 2 && g[i + 1][0] < x) i++; const v = kis((x - g[i][0]) / (g[i + 1][0] - g[i][0])), P = q => g[kis(q, 0, g.length - 1)]; return [x, ...[1, 2].map(m => { const [p0, p1, p2, p3] = [P(i - 1)[m], P(i)[m], P(i + 1)[m], P(i + 2)[m]]; return Math.max(.003, .5 * (2 * p1 + (p2 - p0) * v + (2 * p0 - 5 * p1 + 4 * p2 - p3) * v * v + (3 * p1 - p0 - 3 * p2 + p3) * v * v * v)); })]; }); }
    const hepsi = SURU.map(([tur, boy, y, egim, sure, bas]) => { const e = document.createElement("canvas"), c = e.getContext("2d"); kutu.append(e); return { ...TUR[tur], boy, y, egim, sure, e, c, f: bas, t: bas * 3, B: 0 }; });
    let W = 0, H = 0, d = 1; const EN = 1.3, BOY = 1.0;
    const olc = () => { W = deniz.clientWidth; H = deniz.offsetHeight; d = Math.min(1.25, devicePixelRatio || 1); for (const s of hepsi) { s.B = s.boy * (dar() ? .56 : 1); s.e.style.width = s.B * EN + "px"; s.e.style.height = s.B * BOY + "px"; s.e.width = Math.round(s.B * EN * d); s.e.height = Math.round(s.B * BOY * d); } };
    /* bütün parçalar aynı yönde çizilir, tek seferde doldurulur: üst üste gelen yerler ne delinir ne koyulaşır */
    const parca = (c, P, yumusak) => { let A = 0; const n = P.length; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; } if (A < 0) P.reverse(); if (!yumusak) { P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); return c.closePath(); } const o = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.moveTo(...o(P[n - 1], P[0])); for (let i = 0; i < n; i++) c.quadraticCurveTo(P[i][0], P[i][1], ...o(P[i], P[(i + 1) % n])); c.closePath(); };
    const yap = dt => {
      for (const s of hepsi) {
        s.f += dt / s.sure * TAU * DENIZ.HIZ; s.t += dt * s.hiz; const t = s.t, f = s.f, c = s.c, A = W * .5 + s.B * .42, D = .7, yakin = Math.sin(f + s.egim), z = (yakin + 1) / 2, ol = .36 + .64 * yum(z);
        const X = W * .5 + Math.cos(f) * A, Y = H * s.y + Math.sin(f * 2 + 1) * 34 + yakin * 60;
        s.e.style.transform = `translate(${(X - s.B * EN / 2).toFixed(1)}px, ${(Y - s.B * BOY / 2).toFixed(1)}px)`; s.e.style.opacity = ((.12 + .28 * z) * (1 + 1.1 * kis(s.y - .3)) * DENIZ.SILUET).toFixed(3);
        /* yön: turun teğeti; gövde de dönüşün içine doğru kıvrılır */
        const vx = -Math.sin(f), vz = D * Math.cos(f + s.egim), yon = Math.atan2(vz, vx), donus = D * Math.cos(s.egim) / (vx * vx + vz * vz), kiv = kis(donus * s.B * ol / A * .9, 0, .9), dal = .09 * Math.cos(f * 2 + 1);
        const aci = x => yon + kiv * x + s.yan * (1 - yum((x + .5) / .75)) * Math.sin(t + x * 6), yuk = x => s.dik * (1 - yum((x + .5) / .9)) * Math.sin(t * 1.0 + x * 7) + (s.boyun ? s.boyun * yum((x + .02) / .5) + .018 * yum(x / .5) * Math.sin(t * .4 + x * 5) : 0) + dal * x;
        /* omurga: ortadan iki uca doğru yürür; n: -.6 ile .6 arası */
        const M = 60, h = .02, O = Array(M + 1), orta = M / 2; O[orta] = [0, yuk(0), 0, aci(0)]; for (const q of [1, -1]) for (let i = orta + q; i >= 0 && i <= M; i += q) { const e = O[i - q], x = (i - orta) * h, a = aci(x - q * h / 2); O[i] = [e[0] + q * h * Math.cos(a), yuk(x), e[2] + q * h * Math.sin(a), aci(x)]; }
        const om = x => { const v = kis((x / h) + orta, 0, M - .001), i = v | 0, k = v - i, a = O[i], b = O[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, a[3] + (b[3] - a[3]) * k]; };
        const iz = (p, x, y, z) => { const b = 1 / (1 - .55 * (p[2] + z)); return [(p[0] + x) * b, (p[1] + y) * b, b]; };
        const u = s.B * ol * d; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, s.e.width, s.e.height); c.setTransform(u, 0, 0, u, s.e.width / 2, s.e.height / 2); c.fillStyle = "#1c0e2e"; c.beginPath();
        let on = null; for (const [x, ust, alt] of s.k) {
          const p = om(x), r = (ust + alt) / 2, m = iz(p, 0, (alt - ust) / 2, 0), E = [m[0], m[1], Math.max(r * .15, r * s.en * Math.abs(Math.sin(p[3]))) * m[2], r * m[2]]; c.moveTo(E[0] + E[2], E[1]); c.ellipse(E[0], E[1], E[2], E[3], 0, 0, TAU); c.closePath();
          if (on) { const dx = E[0] - on[0], dy = E[1] - on[1], l = Math.hypot(dx, dy); if (l > 1e-4) { const nx = -dy / l, ny = dx / l, uc = (e, q) => { const k = q / Math.hypot(e[2] * nx, e[3] * ny); return [e[0] + e[2] * e[2] * nx * k, e[1] + e[3] * e[3] * ny * k]; }; parca(c, [uc(on, 1), uc(E, 1), uc(E, -1), uc(on, -1)]); } } on = E;
        }
        for (const [x, y, l, w, geri, asagi, dis, sal, ev] of s.kol) { const p = om(x), C = Math.cos(p[3]), S = Math.sin(p[3]); let i = 0; while (i < N && s.k[i][0] < x) i++; const kok = (s.k[i][1] + s.k[i][2]) / 2 * s.en * .55;
          for (const yan of [1, -1]) {
            const g = Math.atan2(asagi, dis) + sal * Math.sin(t - ev), R = Math.hypot(asagi, dis), T = Math.hypot(R, geri), F = -geri / T, G = R * Math.sin(g) / T, K = R * Math.cos(g) / T * yan, b = .3 * Math.cos(t - ev);
            /* v: kökten uca, r: genişlik; genişlik gövde boyunca, biraz da eğik */
            const n = (v, r) => { const ile = F * l * v + r * (.55 + .45 * R / T), a = y + G * l * v + b * l * v * v * .35 + r * .5 * geri * Math.sin(g), di = kok * yan + K * l * v, q = iz(p, ile * C - di * S, a, ile * S + di * C); return [q[0], q[1]]; };
            parca(c, [n(-.1, -w * .7), n(.35, -w), n(.75, -w * .62), n(1.04, 0), n(.75, w * .5), n(.35, w), n(-.1, w * .7)], true);
          } }
        c.fill("nonzero");
        /* kuyruk ve sırt yüzgeci: tam kenardan görününce de incelip kaybolmasın diye kalınlığı var */
        if (s.levha) { c.beginPath(); for (const L of s.levha) parca(c, L.map(([x, y]) => iz(om(x), 0, y, 0)), true); c.fillStyle = c.strokeStyle = "#1c0e2e"; c.lineWidth = .016; c.lineJoin = "round"; c.fill("nonzero"); c.stroke(); }
      }
    };
    olc(); yap(0); addEventListener("resize", () => { olc(); yap(0); }); addEventListener("load", () => { olc(); yap(0); }); isler.push({ kare: 24, son: 0, yap }); kutu.dene = (f, t) => { hepsi.forEach(s => { s.f = f; if (t != null) s.t = t; }); yap(0); };
  }

  /* ---------- yüzenin gövdesi ve kuyruğu ---------- */
  function kuyruk() {
    const im = yuzen.querySelector(".b"), e = document.createElement("canvas"), c = e.getContext("2d"), N = 52, EN = 1.7, BOY = 1.12; let w = 0, h = 0, d = 1, t = 0, hiz = 0, y0 = scrollY, kollar = [];
    const r = new Image(); sonra.then(() => { r.src = im.src; return r.decode(); }).then(() => {
      const k = document.createElement("canvas"); k.width = r.naturalWidth; k.height = r.naturalHeight; k.getContext("2d").drawImage(r, 0, 0); e.className = "govde";
      const olc = () => { w = im.offsetWidth || w; h = im.offsetHeight || h; d = Math.min(2, devicePixelRatio || 1); e.style.cssText = `left:${im.offsetLeft - w * (EN - 1) / 2}px;top:${im.offsetTop}px;width:${w * EN}px;height:${h * BOY}px`; e.width = Math.round(w * EN * d); e.height = Math.round(h * BOY * d);
        /* yüzgeçlerin kökü gövdenin neresinde: u boyunca, uzak omurgadan yana. İkinci span aynalı, orada x ve açı ters */
        kollar = [...yuzen.querySelectorAll("span img")].map(k => ({ k, yan: k.parentNode === yuzen.querySelector("span") ? 1 : -1, u: (k.offsetTop + k.offsetHeight * .25 - im.offsetTop) / h, uzak: k.offsetLeft + k.offsetWidth - im.offsetLeft - w / 2 })); };
      olc(); im.after(e); im.style.visibility = "hidden"; addEventListener("resize", olc);
      const yap = dt => {
        const v = Math.abs(scrollY - y0) / Math.max(dt, .01); y0 = scrollY; hiz += (kis(v / 900) - hiz) * (1 - Math.exp(-dt / .4)); t += dt * (1.9 + 3.2 * hiz);
        const G = DENIZ.KUYRUK * (1 + .35 * hiz), H = k.height / N, ds = h / N; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, e.width, e.height); let x = w * EN / 2, y = 0; const iz = [];
        for (let i = 0; i < N; i++) {
          const u = (i + .5) / N, a = G * (.40 * yum((u - .42) / .5) * Math.sin(t - u * 4.6) + .03 * Math.sin(t - 1.2) * (1 - yum(u / .4))), yuz = yum((u - .80) / .08), cirp = 1 - G * .20 * yuz * (1 - Math.sin(t - 4.2)), l = ds * cirp;
          const nx = x - Math.sin(a) * l, ny = y + Math.cos(a) * l; c.setTransform(d, 0, 0, d, (x + nx) / 2 * d, (y + ny) / 2 * d); c.rotate(a); const g = w * (1 + G * .07 * yuz * Math.sin(t - 4.2)); c.drawImage(k, 0, i * H, k.width, H, -g / 2, -l / 2 - .4, g, l + .8); iz.push([(x + nx) / 2 - w * EN / 2, (y + ny) / 2 - u * h, a]); x = nx; y = ny;
        }
        for (const q of kollar) { const v = kis(q.u * N - .5, 0, N - 1.001), i = v | 0, o = m => iz[i][m] + (iz[i + 1][m] - iz[i][m]) * (v - i), a = o(2), z = q.uzak * q.yan; q.k.style.translate = `${(q.yan * (o(0) + z * (Math.cos(a) - 1))).toFixed(2)}px ${(o(1) + z * Math.sin(a)).toFixed(2)}px`; q.k.style.rotate = (q.yan * a).toFixed(4) + "rad"; }
      };
      yap(0); isler.push({ kare: 40, son: 0, yap });
    }).catch(() => {});
  }
}
