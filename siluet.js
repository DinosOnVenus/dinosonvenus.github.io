/* UZAK SİLÜETLER
   UCAN: gökyüzünün dibinde, bulutların önünde ve yanardağın arkasında süzülen sürüler.
   DURAN: uzak ormanın arkasındaki uzun boyunlular; yerlerinde durur, ağaçlara eğilir, başını kaldırıp etrafa bakar.
   HIZ: hepsinin hızı (1 = şimdiki), RENK: silüet renkleri, KARE: saniyede çizim */
const SILUET = { HIZ: 1, KARE: 14, UCAN_RENK: "rgb(112,84,122)", UCAN_SAYDAM: .72, DURAN_RENK: [[132, 98, 130], [178, 134, 140]], SIS: [204, 176, 182] };
/* uçanlar: [yer, kayma, y, kanat boyu, hız (eksi: sola)]; yer: görünen gökyüzündeki başlangıcı (0 sol, 1 sağ), kayma: grubun başından uzaklığı.
   Üç grup eşit aralıklı ve aynı hızda gider; biri dumanın ya da palmiyenin arkasındayken öbürü açık gökyüzündedir. Son ikisi uzakta, ters yöne uçar */
const UCAN = [[.66, 0, 540, 54, -9], [.66, 92, 496, 42, -9], [.66, 160, 566, 36, -9], [.3267, 0, 440, 44, -9], [.3267, 84, 478, 34, -9], [.9933, 0, 500, 48, -9], [.9933, 88, 548, 36, -9], [.52, 0, 300, 30, 6.5], [.52, -72, 336, 25, 6.5]];
/* duranlar: [x, yer, boy, baktığı yön (1 sağ, -1 sol), zaman farkı, uzaklık sisi 0-1] */
const DURAN = [[862, 1020, 108, 1, 0, 0], [1292, 974, 70, -1, 23, .15], [632, 966, 78, 1, 41, .45]];
/* sırayla girdikleri duruşlar: [eğilme 0-1, başı çevirme (radyan; 0 ileri, 1.6 bize, 2.6 arkaya), süre (saniye)] */
const DURUS = [[0, 0, 5], [.35, .2, 5], [1, 0, 9], [.85, .7, 6], [1, .1, 6], [.1, .4, 5], [0, 1.5, 6], [0, 2.5, 7], [.05, 1.2, 5], [0, -.3, 6], [.6, 0, 8], [.5, .9, 6]];

function siluetler(gok, orman, duragan) {
  const sahne = gok.parentNode, TUR = Math.PI * 2, kis = (v, a, b) => Math.min(b, Math.max(a, v)), yum = v => { v = kis(v, 0, 1); return v * v * (3 - 2 * v); }, sar = (x, b) => { const p = en + 300; return ((x - b + 150) % p + p) % p - 150 + b; };
  const yogunluk = () => Math.min(2, devicePixelRatio || 1); let oran = 1, son = 0, t = 0, gorunur = true, istek = 0, bas = 0, en = 2000;
  const ekle = k => { const c = document.createElement("canvas"); k.append(c); return [c, c.getContext("2d")]; };
  const ucan = UCAN.map(u => ekle(gok)), [iri, c2] = ekle(orman), UST = 660, BOY = 330;
  const olc = () => {
    oran = sahne.offsetWidth / 2000; const d = yogunluk(), g = sahne.parentNode.clientWidth, sol = -sahne.offsetLeft; bas = sol / oran; en = g / oran;
    UCAN.forEach((u, i) => { const b = u[3] * 2.6 * oran, c = ucan[i][0]; c.style.cssText = `position:absolute;left:0;top:0;width:${b}px;height:${b}px;opacity:${SILUET.UCAN_SAYDAM};will-change:transform`; c.width = c.height = Math.ceil(b * d); });
    iri.style.cssText = `position:absolute;left:${sol}px;top:${UST * oran}px;width:${g}px;height:${BOY * oran}px`; iri.width = Math.round(g * d); iri.height = Math.round(BOY * oran * d);
  };
  /* ---- uçan: birkaç kanat çırpar, sonra uzun uzun süzülür ---- */
  const ucanCiz = (i) => {
    const [yer, kay, y0, boy, hiz] = UCAN[i], [tuval, c] = ucan[i], f = i * 1.7, yon = Math.sign(hiz);
    const x = sar(bas - 150 + yer * (en + 300) + kay + hiz * t, bas), y = y0 + 16 * Math.sin(t * .11 + f) + 5 * Math.sin(t * .31 + f * 2), cirp = yum(Math.sin(t * .42 + f) * 1.6 - .2), faz = t * 3.6 + f, a = .62 + cirp * .75 * Math.sin(faz), uc = .06 + cirp * .85 * Math.sin(faz - .7);
    const b = tuval.width; tuval.style.transform = `translate(${(x - boy * 1.3) * oran}px, ${(y - boy * 1.3 - cirp * boy * .06 * Math.sin(faz - .5)) * oran}px)`;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, b, b); c.setTransform(b / 2.6 * yon, 0, 0, b / 2.6, b / 2, b / 2); c.rotate(.10 + .05 * Math.sin(t * .2 + f)); c.fillStyle = SILUET.UCAN_RENK;
    for (const s of [1, -1]) { /* öndeki kanat geriye, arkadaki öne uzanır */
      const g = s > 0 ? 1 : .86, bx = s > 0 ? -.34 : .30, ux = s > 0 ? -.82 : .62, by = -.10 - a * .42 * g + (s > 0 ? .05 : -.05), uy = by - uc * .62 * g + (s > 0 ? .07 : -.04);
      c.beginPath(); c.moveTo(.13, -.03); c.quadraticCurveTo((.13 + bx) / 2 + .05, by - .06, bx + .05, by - .03); c.quadraticCurveTo((bx + ux) / 2 + .03, (by + uy) / 2 - .07, ux * g, uy); c.quadraticCurveTo((bx + ux) / 2 - .13, (by + uy) / 2 + .09, bx - .13, by + .13); c.quadraticCurveTo(-.14 + bx * .3, .04 + by * .2, -.20, .05); c.lineTo(.13, .03); c.fill();
    }
    c.beginPath(); c.moveTo(-.34, .03); c.quadraticCurveTo(-.1, -.06, .16, -.05); c.lineTo(.25, -.09); c.lineTo(.17, -.17); c.lineTo(.34, -.10); c.lineTo(.58, -.01); c.lineTo(.33, -.01); c.quadraticCurveTo(.1, .09, -.34, .03); c.fill();
  };
  /* ---- duran: kuyruktan burna tek parça; omurga boyunca sık daireler dizilir, hepsi bir kerede boyanır ---- */
  const TOPLAM = DURUS.reduce((a, d) => a + d[2], 0);
  const durus = z => { let u = (z % TOPLAM + TOPLAM) % TOPLAM, i = 0; while (u >= DURUS[i][2]) u -= DURUS[i++][2]; const a = DURUS[(i + DURUS.length - 1) % DURUS.length], b = DURUS[i], k = yum(u / 3.6); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  const duranCiz = ([x, yer, boy, yon, fark, sis]) => {
    if (en < 900 && yon > 0) x -= 85; /* telefonda öndeki yeşil dinozorun arkasında kalmasın */
    if (x < bas - boy * 3 || x > bas + en + boy * 3) return;
    const z = t + fark, d = c2.canvas.width / en * boy, ne = Math.sin(z * .9), [eg] = durus(z + .5), yas = .02 * Math.sin(z * .21 + fark); /* nefes, öne yaslanma, ağırlık aktarma */
    c2.setTransform(d * yon, 0, 0, d, (x - bas) * d / boy, (yer - UST) * d / boy);
    const ks = i => .09 * Math.sin(z * .45 - i * .5 + fark), N = [[-2.3, -.50 + 1.5 * ks(3), .010], [-1.85, -.60 + ks(2), .035], [-1.3, -.73 + .5 * ks(1), .085], [-.8, -.82 + .2 * ks(0), .19], [-.32 + yas, -.84, .30 + .004 * ne], [.12 + yas, -.83 + .02 * eg, .335 + .008 * ne], [.5 + yas, -.87 + .07 * eg, .27]];
    let p = [.70 + yas, -1.0 + .10 * eg], a = 0, yw = 0; const n = 9, adim = .182;
    /* boyun: dipten başlayan hareket uca geç varır */
    for (let i = 0; i <= n; i++) {
      const u = i / n, [e, y] = durus(z + .5 - u * 1.1); yw = y * yum(u * 1.15) + .05 * Math.sin(z * .31 + fark); a = (1.0 - .42 * e) + (-.42 - 1.0 * e) * u * u + .30 * Math.sin(Math.PI * u) * (1 - e) + .025 * Math.sin(z * .5 + fark - u);
      N.push([p[0], p[1], .175 * (1 - u) ** 1.6 + .060]); p = [p[0] + Math.cos(a) * Math.cos(yw) * adim, p[1] - Math.sin(a) * adim];
    }
    /* baş: boynun devamı; ense, kafatası, burun */
    const [be, by] = durus(z - .8), ba = .10 - .75 * be + .10 * Math.sin(z * .37 + fark * 2), yb = Math.cos(by + .12 * Math.sin(z * .29)), son2 = N[N.length - 1];
    for (const [l, h, k] of [[.075, .020, .074], [.140, .012, .066], [.205, -.006, .046], [.240, -.014, .034]]) N.push([son2[0] + l * Math.cos(ba) * yb - h * Math.sin(ba) * yb, son2[1] - l * Math.sin(ba) - h * Math.cos(ba), k]);
    const cr = (a, b, c, e, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - e) * u * u + (3 * b - a - 3 * c + e) * u ** 3), P = [], M = N.length - 1, q = j => N[kis(j, 0, M)];
    for (let i = 0; i < M; i++) { const K = i < 7 ? 14 : 6; for (let k = 0; k < K; k++) P.push([0, 1, 2].map(m => cr(q(i - 1)[m], q(i)[m], q(i + 1)[m], q(i + 2)[m], k / K))); } P.push(N[M]);
    const yan = s => P.map((o, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [o[0] + (b[1] - a[1]) / l * o[2] * s, o[1] - (b[0] - a[0]) / l * o[2] * s]; }), g = c2.createLinearGradient(0, -1.9, 0, -.45);
    SILUET.DURAN_RENK.forEach((r, i) => g.addColorStop(i, `rgb(${r.map((v, j) => v + (SILUET.SIS[j] - v) * sis)})`)); c2.fillStyle = g;
    c2.beginPath(); [...yan(1), ...yan(-1).reverse()].forEach((o, i) => i ? c2.lineTo(o[0], o[1]) : c2.moveTo(o[0], o[1])); c2.closePath(); c2.fill();
    c2.beginPath(); for (const o of P) { const k = Math.max(.008, o[2]); c2.moveTo(o[0] + k, o[1]); c2.arc(o[0], o[1], k, 0, TUR); } c2.fill();
    for (const bx of [-.42, -.20, .32, .54]) { c2.beginPath(); c2.moveTo(bx - .13 + yas, -.75); c2.lineTo(bx + .13 + yas, -.75); c2.lineTo(bx + .09, 0); c2.lineTo(bx - .09, 0); c2.fill(); }
  };
  const ciz = () => { ucan.forEach((_, i) => ucanCiz(i)); c2.setTransform(1, 0, 0, 1, 0, 0); c2.clearRect(0, 0, iri.width, iri.height); [...DURAN].reverse().forEach(duranCiz); };
  const kare = an => { istek = 0; if (!gorunur || document.hidden) return; istek = requestAnimationFrame(kare); const g = an - son; if (g < 1000 / SILUET.KARE - 5) return; son = an; t += Math.min(g / 1000, .15) * SILUET.HIZ; ciz(); }, uyan = () => { if (!istek && !duragan) istek = requestAnimationFrame(kare); };
  iri.ciz = z => { t = z; ciz(); }; /* denemeler için */
  olc(); ciz(); addEventListener("resize", () => { olc(); ciz(); }); new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; uyan(); }).observe(sahne); document.addEventListener("visibilitychange", uyan); uyan();
}
