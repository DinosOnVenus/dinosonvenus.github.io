/* ÖNDEKİ ANNE VE YAVRU
   Başta yavru başı yerde otlar, anne dik durur. Sayfa kaydırıldıkça anne eğilir, yavru başını ona kaldırır; geri kaydırınca geri dönerler.
   YOL: hareket ekranın ne kadarı kaydırılınca biter. bas: baştaki, son: sondaki duruş; derece, artı öne-aşağı, eksi geriye-yukarı
   Anne (green): [boynun tamamına yayılan eğim, dibe yakın başlayan eğim, başın dönüşü, boyun uzunluğu, omuzdan eğilme]
   Yavru (blue): [omuza yakın eğim, boynun tamamına yayılan eğim, ense eğimi, omzun yükselmesi (eksi: çökmesi)]; boynu düz kalır, omuzdan inip kalkar; başıyla tek parçadır */
const DINO = { YOL: .42, green: { bas: [0, 0, 0, 1, 0], son: [70, 0, -8, 1, 0] }, blue: { bas: [34, 3, 6, -.06], son: [-16, -5, 0, .11] } };
/* boyunların çizildiği duruş (kaynak/boyun-*.json): kökü, başın bağlandığı uç, boyu, kökten başa açıları; birim: resmin eni */
const BOYUN = {
  green: { kok: [0.7013, 0.5916], uc: [0.7664, 0.1934], boy: 0.4038, aci: [-74.0, -74.7, -75.1, -77.1, -78.6, -79.8, -80.7, -81.2, -81.5, -81.6, -81.3, -81.6, -82.2, -82.5, -82.8, -82.9, -82.9, -82.7, -82.4, -81.9, -81.7, -81.8, -81.7, -81.4, -80.7] }
};
/* yavrunun boynu ve başı tek parça (kaynak/boyun-blue.json): omurga noktaları, yarıçapı, açıları; basla: bükülmenin başladığı, bas: başın başladığı yer */
const YAVRU = {olcek: 0.72, en: [861, 768, 788], basla: 0.0946, bas: 0.7455, boy: 0.6413, x: [0.6643, 0.6748, 0.6853, 0.6959, 0.7065, 0.7172, 0.7278, 0.7384, 0.749, 0.7596, 0.7702, 0.7808, 0.7915, 0.8021, 0.8127, 0.8234, 0.834, 0.8447, 0.8553, 0.866, 0.8766, 0.8873, 0.8979, 0.9086, 0.9192, 0.9299, 0.9405, 0.9512, 0.9618, 0.9725, 0.9832, 0.9938, 1.0045, 1.0151, 1.0258, 1.0364, 1.0471, 1.0577, 1.0684, 1.079, 1.0897, 1.1003, 1.111, 1.1216, 1.1322, 1.1429, 1.1535, 1.164, 1.1746, 1.1852, 1.1958, 1.2064, 1.217, 1.2277, 1.238, 1.2479, 1.2574, 1.2669, 1.2766, 1.2867, 1.297], y: [0.7422, 0.7398, 0.738, 0.7367, 0.7356, 0.7345, 0.7333, 0.7319, 0.7306, 0.7293, 0.7281, 0.727, 0.7259, 0.7248, 0.7237, 0.7227, 0.7217, 0.7207, 0.7198, 0.7189, 0.718, 0.7171, 0.7162, 0.7153, 0.7144, 0.7136, 0.7128, 0.712, 0.7112, 0.7104, 0.7095, 0.7087, 0.7078, 0.707, 0.7061, 0.7052, 0.7044, 0.7035, 0.7026, 0.7017, 0.7007, 0.6998, 0.6989, 0.6979, 0.6968, 0.6957, 0.6943, 0.6928, 0.6912, 0.69, 0.6886, 0.687, 0.6861, 0.6866, 0.6893, 0.6934, 0.6982, 0.7032, 0.7076, 0.7111, 0.714], r: [0.1185, 0.1144, 0.1103, 0.1062, 0.1022, 0.0983, 0.0947, 0.0913, 0.088, 0.0848, 0.0818, 0.0789, 0.0762, 0.0737, 0.0714, 0.0693, 0.0674, 0.0656, 0.064, 0.0624, 0.061, 0.0596, 0.0583, 0.057, 0.0558, 0.0548, 0.0538, 0.0529, 0.052, 0.0512, 0.0505, 0.0497, 0.0491, 0.0485, 0.0479, 0.0474, 0.0469, 0.0465, 0.0462, 0.0459, 0.0457, 0.0455, 0.0455, 0.0456, 0.0458, 0.0461, 0.047, 0.0482, 0.0494, 0.05, 0.05, 0.0496, 0.0488, 0.0474, 0.0453, 0.0425, 0.0396, 0.0365, 0.0335, 0.0308, 0.028], aci: [-12.9, -11.3, -8.4, -6.6, -5.8, -6.1, -7.0, -7.3, -6.9, -6.6, -6.3, -6.0, -5.9, -5.8, -5.6, -5.4, -5.3, -5.1, -5.0, -4.9, -4.8, -4.8, -4.7, -4.6, -4.5, -4.4, -4.4, -4.3, -4.4, -4.4, -4.5, -4.6, -4.6, -4.6, -4.7, -4.7, -4.7, -4.8, -4.9, -4.9, -5.0, -5.0, -5.2, -5.5, -5.9, -6.7, -7.8, -8.3, -7.5, -7.2, -8.0, -6.6, -1.1, 8.5, 18.5, 24.8, 27.2, 26.2, 21.8, 17.3, 15.7]};

/* BEKLERKEN (sayfa kaymazken de sürer): nefes, kuyruk sallama, göz kırpma; anne boynunu hafifçe salındırıp arada yavruya eğilir, yavru otlar, arada başını kaldırıp annesine bakar.
   nefes: gövdenin kabarma payı, kuyruk: ucunun oynama payı (resmin enine göre), HIZ: hepsinin hızı */
const BEKLE = { HIZ: 1, green: { nefes: .007, kuyruk: .034, goz: [.8362, .0805, .0140], kapak: "#3f7a5c", kir: "#173a3c" }, blue: { nefes: .016, kuyruk: .042, goz: [1.2208, .6727, .0142], kapak: "#6f68a6", kir: "#2b2450" } };
function bekle(ad, sn, k) {
  const t = sn * BEKLE.HIZ, B = BEKLE[ad], anne = ad === "green", yum = v => (v = Math.min(1, Math.max(0, v))) * v * (3 - 2 * v), faz = anne ? 0 : 2.1;
  /* her "tur" saniyede bir: gir saniyede başlar, dur kadar sürer, yumuşak girip çıkar */
  const ara = (tur, gir, dur, gec) => { const x = (t + 1e3 * tur - gir) % tur; return yum(x / gec) * yum((dur - x) / gec); };
  const n = Math.sin(t * (anne ? 1.35 : 1.9) + faz), goz = Math.max(ara(anne ? 4.7 : 3.9, 1.5 + faz, .26, .11), ara(anne ? 13.1 : 11.3, 1.9 + faz, .26, .11));
  const savur = ara(anne ? 9.5 : 7.3, 2 + faz, 2.6, .8), kuyruk = q => B.kuyruk * q * q * (.65 * Math.sin(t * 1.15 + faz - 1.5 * q) + .25 * Math.sin(t * .47) + savur * .75 * Math.sin(t * 4.2 - 2 * q));
  let kay, don = 0;
  if (anne) { const bak = ara(14, 3, 5.2, 1.8); kay = (1 - k) * (.23 * bak + .035 + .035 * Math.sin(t * .62)) + k * (-.05 - .045 * Math.sin(t * .8) - .07 * bak); don = 2.6 * Math.sin(t * .62 - 1.1) + 3 * bak * (1 - k); }
  else { const bak = ara(15, 6.5, 4.6, 1.3), ot = (1 - bak) * ara(5, 0, 3.7, .5); kay = (1 - k) * (.5 * bak + ot * .055 * (1 - Math.cos(t * 5.2)) / 2 + .03 * (1 + Math.sin(t * .7)) / 2) - k * (.05 + .05 * Math.sin(t * .9) + .12 * bak); don = (1 - k) * ot * 2.2 * Math.sin(t * 5.2); }
  return { nefes: B.nefes * (.5 + .5 * n), kuyruk, goz, kay, don };
}
/* göz kapağı: yukarıdan iner; c göz resminin çizildiği duruşa ayarlanmış olmalı */
function gozKapa(c, ad, kapali) { if (kapali < .05) return; const { goz: [x, y, r], kapak, kir } = BEKLE[ad]; c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.fillStyle = kapak; c.fillRect(x - r, y - r, 2 * r, 2 * r * kapali); c.fillStyle = kir; c.fillRect(x - r, y - r + 2 * r * kapali - r * .28, 2 * r, r * .28); c.restore(); }
/* kuyruk: gövdenin arkasındaki ince sütunlar uca doğru artarak inip kalkar */
function kuyrukCiz(c, g, kokPx, ustPx, K, kuyruk, oran = 1, yer = 0) { const en = Math.max(1, Math.round(kokPx / 56)); for (let x = 0; x < kokPx; x += en) { const b = Math.min(en, kokPx - x); c.drawImage(g, x, 0, b, g.height, x, ustPx + yer * (1 - oran) + kuyruk(1 - (x + b / 2) / kokPx) * K, b, g.height * oran); } }

/* WebGL kullanmaz: tarayıcı aynı anda az sayıda WebGL tuvaline izin verir, fazlası çimleri ya da dumanı kapatır */
function yavruKur(kutu) {
  const t = document.createElement("canvas"), c = t.getContext("2d"), Y = YAVRU, EN = 1.5, UST = .25, BOY = 1.5, RAD = Math.PI / 180, E = 1 / Y.olcek, N = 64, SON = 1.09, ds = Y.boy * SON / N, resim = [...kutu.querySelectorAll("img")];
  const kis = v => Math.min(1, Math.max(0, v)), yum = v => (v = kis(v)) * v * (3 - 2 * v), ara = (a, s) => { const x = kis(s) * (a.length - 1), i = Math.min(a.length - 2, x | 0); return a[i] + (a[i + 1] - a[i]) * (x - i); };
  t.style.cssText = `position:absolute;left:0;top:0;width:${EN * 100}%;aspect-ratio:${EN}/${BOY}`; let kucuk = null, hazir = false;
  /* omurga boyunca kesitlerin yeri; egim verilmezse çizildiği duruş */
  const YERI = 1.155, ON = .28, ARKA = .45, kalkis = x => Math.min((Y.x[0] + .02 - ON) / ARKA, Math.max(0, (x - ON) / ARKA)) ** 1.5; /* gövdenin önü yere basan ayaklardan yukarı doğru uzar ya da çöker; arkası sabit */
  const yol = (egim, kay = 0) => { const d = []; let x = Y.x[0], y = Y.y[0] + kay; for (let i = 0; i < N; i++) { const s = (i + .5) / N * SON, a = (ara(Y.aci, s) + (egim ? egim(s) : 0)) * RAD; d.push([x + Math.cos(a) * ds / 2, y + Math.sin(a) * ds / 2, a]); x += Math.cos(a) * ds; y += Math.sin(a) * ds; } return d; }, ilk = yol();
  const o = { ad: "blue", w: 0, olc() { const w = kutu.offsetWidth, d = Math.min(2, devicePixelRatio || 1); if (!w) return; o.w = w; o.k = w * d; t.style.top = -UST * w + "px"; t.width = Math.round(o.k * EN); t.height = Math.round(o.k * BOY);
      if (hazir) kucuk = resim.map(r => { const e = document.createElement("canvas"), q = e.getContext("2d"); e.width = Math.ceil(o.k * E); e.height = Math.ceil(e.width * r.naturalHeight / r.naturalWidth); q.imageSmoothingQuality = "high"; q.drawImage(r, 0, 0, e.width, e.height); return e; }); },
    ciz(u, sn) { if (!kucuk || !o.w) return; const k0 = yum(u), D = sn == null ? null : bekle("blue", sn, k0), K = o.k, k = Math.min(1, Math.max(0, k0 + (D ? D.kay : 0))), { bas, son } = DINO.blue, [omuz, genis, ense0, kalk0] = bas.map((v, i) => v + (son[i] - v) * k), ense = ense0 + (D ? D.don : 0), kalk = kalk0 + (D ? D.nefes : 0), kok = Y.x[0], egik = -Math.atan(kalk * (YERI - Y.y[0]) * 1.5 / ARKA * Math.sqrt((kok - ON) / ARKA)) / RAD, P = yol(s => { const v = (s - Y.basla) / (Y.bas - Y.basla); return omuz * yum(v / .42) + genis * (.5 * kis(v) + .5 * yum(v)) + ense * yum((v - .76) / .36) + egik; }, -kalk * kalkis(kok) * (YERI - Y.y[0] + Y.r[0]));
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, t.width, t.height); let once = egik * RAD;
      const g = kucuk[0], sol = Math.round(ON * K), sag = Math.round((ON + ARKA * 1.15) * K), EN2 = Math.max(2, Math.round((sag - sol) / 48)), sutun = (x, en) => { const f = 1 + kalk * kalkis((x + en / 2) / K), b = Math.min(en, g.width - x); c.drawImage(g, x, 0, b, g.height, x, (UST + YERI * (1 - f)) * K, b, g.height * f); };
      if (D) kuyrukCiz(c, g, sol, UST * K, K, D.kuyruk); else c.drawImage(g, 0, 0, sol, g.height, 0, UST * K, sol, g.height); for (let x = sol; x < sag; x += EN2) sutun(x, EN2); const bit = sol + EN2 * Math.ceil((sag - sol) / EN2); if (bit < g.width) sutun(bit, g.width - bit);
      /* gövdenin yuvarlak ucu boynun üstünden taşmasın: boyun orta çizgisinin yukarısı silinir, yerini boyun doldurur */
      const i0 = Math.ceil(Y.basla / SON * N) + 1, i1 = Math.round(N * .5); c.save(); c.globalCompositeOperation = "destination-out"; c.beginPath(); for (let i = i0; i <= i1; i++) c.lineTo(P[i][0] * K, (P[i][1] + UST) * K);
      const ust = i => { const [x, y, a] = P[i]; return [(x + Math.sin(a) * .3) * K, (y - Math.cos(a) * .3 + UST) * K]; }; c.lineTo(...ust(i1)); c.lineTo(...ust(i0)); c.fill(); c.restore();
      for (let i = 0; i < N; i++) { const [x0, y0, a0] = ilk[i], [x, y, a] = P[i], don = a - a0, r = Math.max(ara(Y.r, (i + .5) / N * SON), .04) * 1.15 + .012, h = ds + 1.2 / K + 2 * r * Math.abs(don - once); once = don;
        /* boynun her ince dilimi olduğu gibi yerine taşınır; komşusuyla üst üste bindiği için ek yeri kalmaz */
        c.save(); c.setTransform(Math.cos(a) * K, Math.sin(a) * K, -Math.sin(a) * K, Math.cos(a) * K, x * K, (y + UST) * K); c.beginPath(); c.rect(-h / 2, -r, h, 2 * r); c.clip(); c.rotate(-a0); c.translate(-x0, -y0); const R = Math.hypot(r, h / 2), sx = Math.max(0, Math.floor((x0 - R) * K)), sy = Math.max(0, Math.floor((y0 - R) * K)), sw = Math.min(kucuk[1].width - sx, Math.ceil(2 * R * K) + 2), sh = Math.min(kucuk[1].height - sy, Math.ceil(2 * R * K) + 2); if (sw > 0 && sh > 0) c.drawImage(kucuk[1], sx, sy, sw, sh, sx / K, sy / K, sw / K, sh / K); c.restore(); }
      if (D) { let i = 0; while (i < N - 1 && ilk[i][0] < BEKLE.blue.goz[0]) i++; const [x0, y0, a0] = ilk[i], [x, y, a] = P[i]; c.setTransform(Math.cos(a) * K, Math.sin(a) * K, -Math.sin(a) * K, Math.cos(a) * K, x * K, (y + UST) * K); c.rotate(-a0); c.translate(-x0, -y0); gozKapa(c, "blue", D.goz); } } };
  Promise.all(resim.map(r => r.decode())).then(() => { hazir = true; kutu.append(t); o.olc(); o.ciz(o.u || 0); resim.forEach(r => r.style.visibility = "hidden"); }).catch(() => {}).then(() => kutu.dispatchEvent(new Event("cizildi")));
  return o;
}

function dinolariCanlandir(kutular, sakin) {
  const kis = v => Math.min(1, Math.max(0, v)), yum = v => (v = kis(v)) * v * (3 - 2 * v), RAD = Math.PI / 180, N = 64, EN = 1.5, UST = .25, BOY = 1.53, YER = 1.165, KUYRUK = .275, PAY = .012;
  const al = s => { const r = new Image(); r.src = s; return r.decode().then(() => r); };
  const hepsi = kutular.map(kutu => { if (kutu.dataset.ad === "blue") return yavruKur(kutu); const t = document.createElement("canvas"), ad = kutu.dataset.ad, o = { kutu, t, c: t.getContext("2d"), b: BOYUN[ad], ad, w: 0 }; t.style.cssText = `position:absolute;left:0;top:0;width:${EN * 100}%;aspect-ratio:${EN}/${BOY}`; kutu.append(t);
    Promise.all([al(ad + "-boyun.webp?3"), al(ad + "-bas.webp?3")]).then(r => { [o.boyun, o.kafa] = r; return o.kutu.querySelector("img").decode(); }).then(() => { o.resim = o.kutu.querySelector("img"); o.resim.style.visibility = "hidden"; olc(o); ciz(o); }).catch(() => {}).then(() => o.kutu.dispatchEvent(new Event("cizildi"))); return o; }).filter(Boolean);
  let u = 0, istek = 0, son = 0, saat = 0, cizim = 0;
  const olc = o => { if (o.olc) return o.olc(); o.w = o.kutu.offsetWidth; o.d = Math.min(2, devicePixelRatio || 1); o.t.style.top = -UST * o.w + "px"; o.t.width = Math.round(o.w * EN * o.d); o.t.height = Math.round(o.w * BOY * o.d);
    if (o.resim && o.w) { const e = document.createElement("canvas"), q = e.getContext("2d"); e.width = Math.round(o.w * o.d); e.height = Math.round(e.width * o.resim.naturalHeight / o.resim.naturalWidth); q.imageSmoothingQuality = "high"; q.drawImage(o.resim, 0, 0, e.width, e.height); o.govde = e; } };
  const ciz = o => {
    const sn = sakin ? null : saat;
    if (o.ciz) { o.u = u; return o.ciz(u, sn); } if (!o.govde || !o.w) return; const D = sn == null ? null : bekle(o.ad, sn, yum(u)), { c, w, d, b } = o, k = yum(u) + (D ? D.kay : 0), { bas, son } = DINO[o.ad], [genis, dip, don0, uz, omuz] = bas.map((v, i) => v + (son[i] - v) * k), R = Math.PI / 2, don = don0 + (D ? D.don : 0), F = 1 + (D ? D.nefes : 0), kok = [b.kok[0], YER - (YER - b.kok[1]) * F];
    const aci = v => { const A = b.aci, x = kis(v) * (A.length - 1), i = Math.min(A.length - 2, x | 0); return (A[i] + (A[i + 1] - A[i]) * (x - i) + genis * (.6 * kis(v) + .4 * yum(v)) + dip * yum(v / .6) + omuz) * RAD; };
    const ds = (b.boy + 2 * PAY) / N, H = o.boyun.naturalHeight / N, tas = 1.1 / w, ilk = Math.round(PAY / ds), uc = N - ilk;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, o.t.width, o.t.height);
    const K = w * d, g = o.govde, kp = Math.round(KUYRUK * K), tepe = (UST + YER * (1 - F)) * K; kuyrukCiz(c, g, kp, UST * K, K, D ? D.kuyruk : () => 0, F, YER * K); c.drawImage(g, kp, 0, g.width - kp, g.height, kp, tepe, g.width - kp, g.height * F); /* gövde ayaklardan yukarı nefes alır */
    const kon = (x, y, a) => c.setTransform(Math.cos(a) * d * w, Math.sin(a) * d * w, -Math.sin(a) * d * w, Math.cos(a) * d * w, x * d * w, (y + UST) * d * w);
    const dilim = (i, x, y, a, h) => { const e = .25 * (1 - .0036 * omuz * (1 - yum(i / N / .45))); kon(x, y, a + R); c.drawImage(o.boyun, 0, (N - 1 - i) * H, o.boyun.naturalWidth, H, -e / 2, -h / 2, e, h); }; /* omuzdan eğilirken dip biraz incelir, sırtta çıkıntı olmaz */
    const ok = b.aci[0] * RAD; if (omuz > .5) for (let i = 0; i <= 40; i++) dilim(ilk, ...kok, ok + omuz * RAD * i / 40, ds + tas); /* omuz dönerken sırtta boşluk kalmasın */
    const L = ds * uz; let [x, y] = kok, a = aci(0), once = a; x -= Math.cos(a) * ilk * ds; y -= Math.sin(a) * ilk * ds;
    for (let i = 0; i < uc; i++) { const l = i < ilk ? ds : L; a = aci((i + .5 - ilk) / (uc - ilk)); dilim(i, x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2, a, l + tas + .09 * Math.abs(a - once)); x += Math.cos(a) * l; y += Math.sin(a) * l; once = a; } /* kavisin dışında dilimler açılmasın diye boyları dönüşe göre uzar */
    const M = Math.ceil(Math.abs(don) / 3); for (let i = 0; i < M; i++) dilim(uc - 1, x, y, a + don * RAD * (i + 1) / M, ds + tas); /* başın dönüşü boğazda boşluk bırakmasın */
    const E = o.kafa.naturalWidth / (1 - .66); kon(x, y, a + don * RAD - b.aci[b.aci.length - 1] * RAD); c.drawImage(o.kafa, .66 - b.uc[0], -b.uc[1], o.kafa.naturalWidth / E, o.kafa.naturalHeight / E); if (D) { c.translate(-b.uc[0], -b.uc[1]); gozKapa(c, o.ad, D.goz); } /* baş resmi özgün resmin (.66, 0) köşesinden kesildi */
  };
  const hedef = () => sakin ? 1 : kis(scrollY / (innerHeight * DINO.YOL));
  const adim = an => { istek = 0; const dt = Math.min(60, an - son || 16); son = an; const h = hedef(); u = sakin || Math.abs(h - u) < .0015 ? h : u + (h - u) * (1 - Math.exp(-dt / 210)); const gor = scrollY < innerHeight * 1.3, kayiyor = u !== h; if (!sakin) saat += dt / 1000;
    if (gor && (kayiyor || sakin || an - cizim > 30)) { cizim = an; hepsi.forEach(ciz); } /* beklerken saniyede 30 kare yeter */
    if (kayiyor || (gor && !sakin)) uyan(); else son = 0; };
  const uyan = () => { if (!istek) istek = requestAnimationFrame(adim); };
  if (!sakin) addEventListener("scroll", uyan, { passive: true }); const yenile = () => { hepsi.forEach(o => { olc(o); ciz(o); }); uyan(); }; addEventListener("resize", yenile); addEventListener("load", yenile); uyan();
}
