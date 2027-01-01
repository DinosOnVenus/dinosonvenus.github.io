/* DİBE DALIŞ VE FOSİL
   Yüzen dinozor kumun önünden gelir, kumun ortasından toprağa dalar. O girerken aynı hizada, kumun altından kendi iskeletinin başı çıkar;
   iskelet toprağın içinde döner, boynunu kıvırır ve boş duran yerine fosil olarak oturur. Her şey kaydırmaya bağlıdır, geri kaydırınca geri sarar.
   YER: dalışın ekrandaki yüksekliği (0 üst, 1 alt), GIRIS: kaydırmanın ne kadarında dalış biter, TOZ: kalkan kum */
const DIP = { YER: .60, GIRIS: .46, TOZ: 1 };
/* son duruş. x, y: gövdenin ortası, boy: uzunluk (fosil alanının eni = 1), yon: başın baktığı yön (derece, 180 sol), donus: yerine giderken ne kadar dönüp dolandığı, boyun ve kuyruk: kıvrımları,
   yuzgec: [omurgadaki yeri, yana payı, boyu, sol açı, sağ açı] */
const FOSIL = { x: .417, y: .48, boy: 1.09, donus: 1, yon: 184, boyun: 96, kuyruk: -26, yuzgec: [[.437, 42, 290, -34, -16], [.678, 28, 190, 4, -30]] };
/* [kumun üst, alt çizgisi]; 20'şer piksel, 2800 x 620'lik deniz dibi resminde */
/* iki kabuk: [resimdeki ve yerindeki ortası x, y, yarıçapı (alanın eni = 1), kaç derece döner, yuvarlanarak geldiği uzaklık x, y] */
const KABUK = [[.10, .52, .072, -500, .15, -.045], [.905, .47, .058, 430, -.12, .05]];
const DIP_CIZGI = [[344.9,343.5,342.9,342.6,342.5,342.0,343.5,344.5,344.4,343.3,344.2,343.2,342.8,343.1,341.3,337.1,333.4,329.7,329.0,328.0,328.1,327.4,326.8,326.7,324.5,322.7,320.5,316.2,314.3,311.8,309.7,307.6,306.1,303.4,301.0,296.9,292.3,288.3,286.5,285.2,283.3,282.8,281.2,279.8,279.6,284.4,285.6,287.6,290.3,292.9,296.4,299.0,300.5,302.1,301.7,302.0,303.6,304.0,305.0,306.5,309.6,315.8,319.0,320.7,321.0,319.5,318.1,318.9,320.1,323.1,325.8,326.7,327.1,327.6,329.7,330.6,329.4,331.2,332.8,334.1,334.9,335.0,337.9,337.5,338.3,340.8,341.7,339.6,338.5,339.5,340.9,343.7,344.3,344.8,347.4,348.1,348.0,347.0,349.1,349.5,347.7,348.3,346.0,345.0,345.8,343.1,342.4,345.0,346.5,348.4,350.5,352.1,354.0,356.8,360.5,363.1,362.9,362.5,363.4,364.4,364.2,363.0,363.5,360.8,356.4,353.4,352.2,350.1,347.8,343.0,338.7,336.6,334.5,335.4,336.8,340.7,343.5,345.6,345.3,344.5],[461.2,459.5,460.2,459.2,458.4,457.7,460.4,463.0,463.1,460.9,460.1,460.6,461.3,461.4,460.5,455.1,452.2,448.6,444.4,442.1,443.6,445.7,448.1,447.8,447.7,449.1,447.2,442.2,440.3,437.0,431.8,427.4,423.8,421.1,420.8,417.6,413.2,409.6,407.5,406.4,403.1,398.0,394.1,392.6,389.8,389.3,387.1,386.7,388.4,393.5,399.6,404.3,405.0,405.5,405.4,409.1,412.4,414.9,417.5,416.9,422.1,429.2,432.8,431.1,429.6,425.7,426.1,426.6,426.8,429.2,428.9,429.4,431.5,430.3,431.7,434.5,433.5,437.3,438.4,441.2,441.3,443.8,447.5,446.3,451.6,453.8,456.7,454.2,455.3,459.4,463.1,469.5,469.5,471.2,474.0,476.2,475.1,476.5,482.2,485.5,487.0,491.1,490.5,490.6,491.8,487.2,487.1,491.0,492.0,495.1,498.7,499.1,499.4,498.5,496.8,496.8,493.8,492.3,491.3,491.6,489.6,489.6,490.7,490.1,485.0,482.9,482.2,480.2,478.7,474.7,468.6,464.9,461.1,461.0,462.4,465.6,465.7,464.5,462.0,460.0]];

function fosiliKur(deniz, alan, yuzen, sakin) {
  const OLCEK = 443 / 620, [ust, al] = DIP_CIZGI, N = ust.length, serit = deniz.querySelector(".seabed"), altlik = alan.closest("footer"), dar = () => innerWidth <= 760;
  const yuk = (L, x) => { const v = ((x / 2000 % 1) + 1) % 1 * N, i = v | 0; return (L[i] + (L[(i + 1) % N] - L[i]) * (v - i)) * OLCEK; }, kis = v => Math.min(1, Math.max(0, v)), yum = v => (v = kis(v)) * v * (3 - 2 * v), ara = (a, b, k) => a + (b - a) * k;
  /* kumun alt yarısı yüzenin önünde durur */
  const on = document.createElement("div"), tuval = document.createElement("canvas"), c = tuval.getContext("2d"), toz = document.createElement("canvas"), tc = toz.getContext("2d");
  on.className = "strip seabed"; serit.style.zIndex = 1; serit.after(on); tuval.className = "fosil-tuval"; altlik.prepend(tuval); toz.style.cssText = "position:absolute;z-index:4;pointer-events:none;width:560px;height:240px"; deniz.append(toz);
  let g = 0, d = 1, UST = 0, boy = 0, S0 = 0, S1 = 1, B = 0, L0 = 1, X = 0, kutu = null, u = 0, eskiD = 0, kirli = true, taneler = [], birikim = 0, bekle = 99, resim = null;
  const kum = x => deniz.offsetTop + deniz.offsetHeight - 443 + yuk(ust, x) * .52 + yuk(al, x) * .48;
  const s = { L: () => L0, x: () => X, kum: () => kum(X), t0: () => (S0 + innerHeight - deniz.offsetTop) / (deniz.offsetHeight + innerHeight), yer: () => B, iniyor: () => u > .002, D: () => dalis() };
  const dalis = () => L0 * 1.12 * kis(u / DIP.GIRIS);

  s.olc = () => {
    g = deniz.clientWidth; X = g * (dar() ? .60 : .60); L0 = yuzen.offsetHeight; d = Math.min(2, devicePixelRatio || 1, Math.max(1, 1300 / g));
    S1 = document.documentElement.scrollHeight - innerHeight - 30; S0 = Math.min(kum(X) - innerHeight * DIP.YER, S1 - 240); B = kum(X) - S0;
    const a = [], b = []; for (let x = 0; x < g + 24; x += 24) { a.push(`${x}px ${(yuk(ust, x) * .52 + yuk(al, x) * .48).toFixed(1)}px`); b.push(yuk(al, x)); }
    on.style.clipPath = `polygon(${a},${g + 24}px 443px,0 443px)`;
    UST = 443 - Math.min(...b) + 4; const k = alan.getBoundingClientRect(), f = altlik.getBoundingClientRect(); kutu = { x: k.left - f.left, y: k.top - f.top + UST, w: k.width, h: k.height }; boy = Math.round(kutu.y + kutu.h + 24);
    tuval.style.cssText = `top:${-UST}px;width:${g}px;height:${boy}px;clip-path:polygon(${b.map((y, i) => `${i * 24}px ${(y - 443 + UST + 1).toFixed(1)}px`)},${g + 24}px 100%,0 100%)`; tuval.width = Math.round(g * d); tuval.height = Math.round(boy * d);
    toz.width = 560 * d; toz.height = 240 * d; toz.style.left = X - 280 + "px"; toz.style.top = kum(X) - deniz.offsetTop - 170 + "px"; kirli = true;
  };

  /* kabuklar iskeletle aynı anda yuvarlanır, yerlerini azıcık geçip geri oturur */
  const kabuklar = () => {
    const w0 = kis((u - DIP.GIRIS * .66) / (1 - DIP.GIRIS * .66)), k = 1 - yum(w0), son = Math.sin(Math.PI * kis((w0 - .58) / .42)) ** 2, w = kutu.w;
    for (const [x, y, r, don, gx, gy] of KABUK) for (const [im, kay, al] of [[resim[5], 3, .8], [resim[4], 0, 1]]) { const q = im.width, R = r * w, px = kutu.x + w * (x + gx * k - Math.sign(gx) * .006 * son), py = kutu.y + w * (y + gy * Math.sin(Math.PI / 2 * k) + .012 * Math.sin(Math.PI * k)); c.globalAlpha = al; c.setTransform(d, 0, 0, d, (px + kay) * d, (py + kay) * d); c.rotate((don * k - Math.sign(don) * 9 * son) * Math.PI / 180); c.drawImage(im, (x - r) * q, (y - r) * q, 2 * r * q, 2 * r * q, -R, -R, 2 * R, 2 * R); }
    c.globalAlpha = 1;
  };

  /* iskeletin duruşu: baştan kuyruğa noktalar. v: 0 dikine dalış, 1 son duruş */
  const M = 60, ciz = () => {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, tuval.width, tuval.height); if (!resim) return; kabuklar(); if (u <= .002) return;
    const w0 = kis((u - DIP.GIRIS * .66) / (1 - DIP.GIRIS * .66)), v = yum(w0), dalga = (a, b) => { const k = kis((w0 - a) / (b - a)); return Math.sin(Math.PI * k) ** 2 * FOSIL.donus; }, sap = dalga(0, .62), geri = dalga(.58, 1), L = ara(L0, kutu.w * FOSIL.boy, v), don = Math.PI / 180, ds = L / M;
    const bas = yuk(al, X) - 443 + UST, mx = ara(X, kutu.x + kutu.w * FOSIL.x, v) + sap * L * .16 - geri * L * .03, my = ara(bas + dalis() - L0 / 2, kutu.y + kutu.h * FOSIL.y, v) + sap * L * .05, aci = r => (ara(90, FOSIL.yon, v) - sap * (62 + 46 * (.5 - r)) + geri * (13 + 20 * (.5 - r)) + v * (FOSIL.boyun * yum((.36 - r) / .30) + FOSIL.kuyruk * yum((r - .62) / .34))) * don;
    const P = []; let x = mx, y = my; for (let i = M / 2; i >= 0; i--) { const a = aci(i / M); P[i] = [x, y, a]; x += Math.cos(a) * ds; y += Math.sin(a) * ds; } x = mx; y = my; for (let i = M / 2 + 1; i <= M; i++) { const a = aci(i / M); x -= Math.cos(a) * ds; y -= Math.sin(a) * ds; P[i] = [x, y, a]; }
    const b = L / 988, kat = (kemik, yuz, kx, ky) => {
      for (const [r, pay, en, sol, sag] of FOSIL.yuzgec) for (const [yan, son] of [[1, sol], [-1, sag]]) { const p = P[Math.round(r * M)]; c.setTransform(d, 0, 0, d, (p[0] + kx) * d, (p[1] + ky) * d); c.rotate(p[2] + Math.PI / 2); c.scale(yan, 1); c.translate(-pay * b, 0); c.rotate(ara(-9, son, v) * don); const w = en * b, h = w * 300 / 320; c.drawImage(yuz, -w + 4 * b, -h * .27, w, h); }
      const H = kemik.height / M, w = kemik.width / 1.5 * b; for (let i = M - 1; i >= 0; i--) { const p = P[i], n = P[i + 1]; c.setTransform(d, 0, 0, d, ((p[0] + n[0]) / 2 + kx) * d, ((p[1] + n[1]) / 2 + ky) * d); c.rotate((p[2] + n[2]) / 2 + Math.PI / 2); c.drawImage(kemik, 0, i * H, kemik.width, H, -w / 2, -ds / 2 - .35, w, ds + .7); }
    };
    c.globalAlpha = .8; kat(resim[2], resim[3], 5 * b + 1, 4 * b + 1); c.globalAlpha = 1; kat(resim[0], resim[1], 0, 0);
  };

  /* kum tozu: kabarır, küçülerek kaybolur */
  const RENK = [["#a9626a", 1, 0], ["#d08a7a", .86, .12], ["#eab596", .56, .34]], tozla = (dt, yol) => {
    if (u > .002 && dalis() < L0 * 1.05) birikim += yol * DIP.TOZ / 2.2; else birikim = 0;
    for (birikim = Math.min(birikim, 7); birikim >= 1 && taneler.length < 90; birikim--) { const y = Math.random() * 2 - 1, k = Math.random(); taneler.push({ x: 280 + y * 46, y: 168 + k * 8, vx: y * (26 + 40 * k), vy: -(12 + 46 * k * (1 - Math.abs(y) * .7)), r: 8 + 12 * Math.random() ** 1.5, t: 0, o: 1 + .9 * Math.random() }); }
    if (!taneler.length && !s.tozlu) return false;
    tc.setTransform(d, 0, 0, d, 0, 0); tc.clearRect(0, 0, 560, 240); s.tozlu = taneler.length > 0;
    taneler = taneler.filter(p => (p.t += dt) < p.o); for (const p of taneler) { const k = p.t / p.o, f = Math.exp(-dt * 1.7); p.vx *= f; p.vy = p.vy * f + 9 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.R = p.r * Math.min(1, k * 5 + .3) * (1 - k * k); }
    /* tek parça bulut gibi: önce hepsinin gölgesi, sonra orta tonu, en son ışığı */
    for (const [renk, buyuk, kay] of RENK) { tc.fillStyle = renk; tc.beginPath(); for (const p of taneler) { const r = p.R * buyuk; if (r < .6) continue; const x = p.x - p.R * kay * .7, y = p.y - p.R * kay; tc.moveTo(x + r, y); tc.arc(x, y, r, 0, 6.3); } tc.fill(); }
    return true;
  };

  s.adim = ms => {
    const hedef = sakin ? 1 : kis((scrollY - S0) / (S1 - S0)), du = (hedef - u) * (sakin ? 1 : 1 - Math.exp(-ms / 170)); u = Math.abs(hedef - u) < .0004 ? hedef : u + du;
    if (Math.abs(du) > 1e-5) kirli = true; bekle += ms; if (kirli && (bekle > 22 || u === hedef)) { ciz(); kirli = false; bekle = 0; } /* saniyede en çok 45 çizim */ const D = dalis(), yol = Math.abs(D - eskiD); eskiD = D; const t = tozla(ms / 1000, yol); return u !== hedef || kirli || t;
  };
  /* resimler önceden tuvale alınır ki ilk dalışta çözülmeyi beklemesin */
  const hazirla = (im, koyu) => { const k = document.createElement("canvas"), q = k.getContext("2d"); k.width = im.naturalWidth; k.height = im.naturalHeight; q.drawImage(im, 0, 0); if (koyu) { q.globalCompositeOperation = "source-in"; q.fillStyle = "#221828"; q.fillRect(0, 0, k.width, k.height); } return k; };
  s.olc(); addEventListener("resize", s.olc); addEventListener("load", s.olc);
  Promise.all(["iskelet.webp", "yuzgec.webp", "ammonit.webp?2"].map(a => sonra.then(() => { const r = new Image(); r.src = a; return r.decode().then(() => r); }))).then(r => { resim = [hazirla(r[0]), hazirla(r[1]), hazirla(r[0], true), hazirla(r[1], true), hazirla(r[2]), hazirla(r[2], true)]; alan.querySelector("img").style.visibility = "hidden"; s.olc(); u = .5; ciz(); u = 0; ciz(); if (sakin) { s.adim(16); ciz(); } }).catch(() => {});
  if (sakin) addEventListener("resize", () => { u = 1; ciz(); });
  tuval.dene = () => ({ u, D: dalis(), S0, S1, B, L0, X }); return s;
}
