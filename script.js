const $ = (s) => document.querySelector(s);
const IT = {
  bk: [
    "🥛",
    "Gelas Beker",
    "Alat Gelas",
    "Wadah penampung minyak jelantah bersih hasil penyaringan, pelarut metoksida, dan penampung fasa terpisah.",
    "Gunakan kaca borosilikat tahan panas.",
  ],
  ck: [
    "🔻",
    "Corong Kaca",
    "Alat Penyaring",
    "Menopang kertas saring di atas gelas beker saat minyak disaring.",
    "Pastikan corong stabil dan tidak mudah terguling.",
  ],
  ks: [
    "📄",
    "Kertas Saring Whatman",
    "Media Filtrasi",
    "Menahan kotoran padat dan sisa makanan dari minyak jelantah.",
    "Jangan menyentuh minyak panas langsung.",
  ],
  min: [
    "🛢️",
    "Minyak Jelantah",
    "Bahan Baku",
    "Sumber trigliserida untuk reaksi transesterifikasi. Harus bersih dan bebas air.",
    "Minyak panas dapat menyebabkan luka bakar.",
  ],
  hot: [
    "🔥",
    "Hot Plate Magnetic Stirrer",
    "Pemanas & Pengaduk",
    "Memanaskan dan memutar batang magnet secara bersamaan.",
    "Permukaan sangat panas. Jangan disentuh.",
  ],
  gu: [
    "📏",
    "Gelas Ukur",
    "Alat Ukur Volume",
    "Mengukur volume cairan secara teliti.",
    "Baca meniskus sejajar mata.",
  ],
  bm: [
    "💊",
    "Batang Pengaduk Magnet",
    "Pengaduk",
    "Berputar karena medan magnet hot plate sehingga campuran homogen.",
    "Masukkan pelan agar kaca tidak pecah.",
  ],
  met: [
    "🧪",
    "Metanol (CH₃OH)",
    "Pereaksi Alkohol",
    "Pereaksi alkohol dalam reaksi transesterifikasi.",
    "Beracun dan mudah terbakar. Gunakan di lemari asam.",
  ],
  koh: [
    "⚪",
    "Katalis KOH",
    "Katalis Basa",
    "Katalis basa kuat yang membentuk metoksida bersama metanol.",
    "Korosif. Pakai sarung tangan, jangan disentuh langsung.",
  ],
  lb: [
    "⚗️",
    "Labu Leher Tiga",
    "Reaktor Utama",
    "Reaktor reaksi: satu leher untuk kondensor, satu untuk termometer, satu untuk memasukkan bahan.",
    "Jepit dengan kuat pada statif.",
  ],
  tm: [
    "🌡️",
    "Termometer Celup",
    "Sensor Suhu",
    "Memantau suhu reaksi agar tetap 55–60°C.",
    "Jangan melebihi 65°C (titik didih metanol).",
  ],
  kr: [
    "💨",
    "Kondensor Refluks",
    "Pendingin Uap",
    "Mengembunkan uap metanol agar kembali ke labu.",
    "Pastikan air pendingin mengalir sebelum pemanasan.",
  ],
  sl: [
    "➰",
    "Selang Inlet & Outlet",
    "Saluran Pendingin",
    "Inlet (bawah) memasukkan air dingin, outlet (atas) mengeluarkan air.",
    "Pasang erat agar tidak bocor.",
  ],
  pm: [
    "💧",
    "Pompa Aquarium & Bak Air",
    "Sirkulasi Air",
    "Mengalirkan air pendingin ke kondensor.",
    "Jauhkan listrik dari tumpahan air.",
  ],
  cp: [
    "⏳",
    "Corong Pisah (Separatory Funnel)",
    "Alat Pemisah Fasa",
    "Memisahkan biodiesel (atas) dan gliserol atau air (bawah) menurut massa jenis.",
    "Buka keran perlahan dan pegang kuat.",
  ],
  mk: [
    "🟡",
    "Larutan Metoksida (CH₃OK)",
    "Hasil Campuran",
    "Campuran metanol dan KOH sebagai pereaksi aktif; dibagi 80% dan 20%.",
    "Korosif dan beracun. Gunakan di lemari asam.",
  ],
  aq: [
    "💦",
    "Aquades Hangat",
    "Bahan Pencuci",
    "Mencuci biodiesel dari sisa katalis, sabun, dan metanol.",
    "Air hangat dapat menyebabkan luka bakar ringan.",
  ],
  as: [
    "☣️",
    "Asam Sulfat (H₂SO₄)",
    "Pereaksi Asam",
    "Esterifikasi asam lemak bebas pada jalur FFA tinggi.",
    "Asam kuat sangat korosif.",
  ],
  ph: [
    "📟",
    "pH Meter / Kertas Indikator pH",
    "Alat Ukur Keasaman",
    "Mengukur pH air cucian untuk memastikan sisa katalis KOH dan sabun sudah hilang. Lanjut hanya bila pH = 7 (netral).",
    "Bilas elektroda dengan aquades sebelum dan sesudah dipakai.",
  ],
};
const S = {
  u: null,
  st: 0,
  vol: 100,
  vs: 0,
  fl: { oil: 0, met: 0, koh: 0, h2: 0, gly: 0 },
  done: {},
  ffa: null,
  apd: new Set(),
  hood: false,
  temp: 28,
  sc: 100,
  log: [],
  sel: "bk",
  tab: "m",
  q: 0,
  qs: null,
  qa: 0,
  rx: {},
  play: 0,
};
const isD = (t) => (t.chk ? t.chk() : S.done[t.id]),
  dn = (id) => !!S.done[id];
const fm = (n) => String(+(+n).toFixed(2)).replace(".", ",");
const std = (x) =>
  [50, 100, 250, 500, 1000, 2000, 3000, 5000, 10000].find(
    (s) => s >= x,
  ) || Math.ceil(x / 1000) * 1000;
const bkS = () => Math.max(500, std(S.vol * 1.5));
const nm = (k) =>
  k == "bk"
    ? "Gelas Beker " + bkS() + " mL"
    : k == "gu"
      ? "Gelas Ukur " + std(S.vol) + " mL"
      : IT[k][1];
function C() {
  const v = S.vol,
    mass = v * 0.9, // massa minyak (g) = massa jenis 0,9 g/mL × volume
    met = mass * 0.15, // metanol 15% dari massa minyak (g)
    koh = mass * 0.015; // KOH 1,5% dari massa minyak (g)
  return {
    v,
    mass,
    met,
    koh,
    m1: met * 0.8,
    m2: met * 0.2,
    k1: koh * 0.8,
    k2: koh * 0.2,
    me: v * 0.1,
    h2: v * 0.005,
  };
}
const preHT = () =>
  S.temp > 65
    ? "Suhu >65°C! Metanol mendidih (64,7°C). Turunkan suhu."
    : S.temp < 55 || S.temp > 60
      ? "Suhu harus 55–60°C. Atur dengan slider."
      : 0;
function SG() {
  const c = C(),
    F = S.fl,
    hi = S.ffa == "tinggi",
    bs = bkS(),
    v = fm(c.v);
  const sep = (n, a, b, g) => [
    {
      id: "p" + n,
      b: "Pasang Corong",
      item: "cp",
      m: "Corong pisah dipasang pada statif.",
    },
    {
      id: "q" + n,
      b: n == 7 ? "Tuang Biodiesel" : "Tuang Campuran",
      item: "bk",
      m: `${a} dituang ke corong pisah.`,
    },
    ...(n == 7
      ? [
          {
            id: "w7",
            b: "Tambah Air Hangat",
            item: "aq",
            m: `${fm(c.v * 0.3)} mL aquades hangat ditambahkan.`,
          },
        ]
      : []),
    {
      id: "r" + n,
      b: "Diamkan 2 Fasa",
      item: "cp",
      m:
        n == 7
          ? "Terbentuk 2 fasa: biodiesel (atas) dan air cucian (bawah)."
          : "Terbentuk 2 fasa: biodiesel (atas) dan gliserol (bawah).",
    },
    {
      id: "s" + n,
      b: n == 7 ? "Buang Air Cucian" : "Buang Gliserol",
      item: "cp",
      m:
        n == 7
          ? "Air cucian dibuang lewat keran."
          : `Gliserol ≈ ${fm(g)} mL dibuang lewat keran.`,
      fx: () => {
        if (n != 7) F.gly = (n == 4 ? 0 : c.v * 0.08) + g;
      },
    },
    {
      id: "t" + n,
      b: "Tampung Biodiesel",
      item: "bk",
      m: b + " berhasil ditampung!",
    },
  ];
  const rxn = (n, sb, si, sm, mb, mm, fx) => [
    {
      id: "a" + n,
      b: "Labu Leher 3",
      item: "lb",
      m: "Labu leher tiga dipasang di atas hot plate.",
    },
    {
      id: "b" + n,
      b: "Batang Magnet",
      item: "bm",
      m: "Batang pengaduk magnet dimasukkan ke labu.",
    },
    { id: "c" + n, b: sb, item: si, m: sm },
    { id: "d" + n, b: mb, item: "mk", m: mm, fx },
    {
      id: "e" + n,
      b: "Kondensor",
      item: "kr",
      m: "Kondensor refluks dipasang agar uap metanol mengembun kembali.",
    },
    {
      id: "f" + n,
      b: "Selang Air",
      item: "sl",
      m: "Selang inlet (bawah) dan outlet (atas) dipasang.",
    },
    {
      id: "g" + n,
      b: "Pompa Air",
      item: "pm",
      m: "Pompa menyala, air pendingin bersirkulasi. Atur suhu 55–60°C lalu tekan PLAY.",
    },
    {
      id: "x" + n,
      t: "Jalankan reaksi 20 detik (55–60°C)",
      chk: () => (S.rx[n] || 0) >= 20,
    },
  ];
  const all = Object.keys(IT).filter((k) => k != "as" || hi);
  return [
    {
      nav: "0. K3 & FFA",
      t: "Tahap 0: Persiapan K3 & Jalur FFA",
      rack: all,
      exp: "Kenakan APD, nyalakan lemari asam, pilih jalur FFA, lalu tetapkan jumlah minyak. Semua takaran dihitung dari jumlah ini.",
      steps: [
        {
          id: "apd",
          b: "Kenakan APD lengkap",
          chk: () => S.apd.size == 3,
          open: 1,
        },
        {
          id: "hood",
          b: "Nyalakan lemari asam",
          chk: () => S.hood,
          fx: () => (S.hood = true),
          m: "Lemari asam menyala.",
        },
        {
          id: "ffa",
          b: "Pilih jalur FFA",
          chk: () => !!S.ffa,
          hint: "Pilih jalur FFA pada tombol di bawah meja.",
        },
        {
          id: "vol",
          b: "Tetapkan jumlah minyak",
          chk: () => !!S.vs,
          hint: "Isi jumlah minyak di bawah meja, lalu klik Hitung & Tetapkan.",
        },
      ],
    },
    {
      nav: "1. Preparasi",
      t: "Tahap 1: Penyaringan & Pemanasan Awal Minyak Jelantah",
      rack: ["bk", "ck", "ks", "min", "hot", "gu", ...(hi ? ["as"] : [])],
      exp: "Minyak disaring untuk membuang kotoran, dipanaskan 100°C untuk menguapkan air, lalu diukur volumenya.",
      steps: [
        {
          id: "a1",
          b: "Gelas Beker",
          item: "bk",
          m: `Gelas beker ${bs} mL ditempatkan di atas hot plate.`,
        },
        {
          id: "b1",
          b: "Corong Kaca",
          item: "ck",
          m: "Corong kaca dipasang di atas gelas beker.",
        },
        {
          id: "c1",
          b: "Kertas Saring",
          item: "ks",
          m: "Kertas saring Whatman dipasang di corong.",
        },
        {
          id: "d1",
          b: "Saring Minyak",
          item: "min",
          m: `${v} mL minyak jelantah disaring ke gelas beker.`,
          fx: () => (F.oil = c.v),
        },
        {
          id: "e1",
          b: "Panaskan 100°C",
          item: "hot",
          m: "Minyak dipanaskan hingga 100°C untuk menguapkan air.",
          fx: () => (S.temp = 100),
        },
        ...(hi
          ? [
              {
                id: "h1",
                b: "Esterifikasi H₂SO₄",
                item: "as",
                m: `${fm(c.h2)} mL H₂SO₄ + ${fm(c.me)} mL metanol ditambahkan (FFA tinggi).`,
                fx: () => (F.h2 = c.h2),
              },
            ]
          : []),
        {
          id: "f1",
          b: `Ukur ${v} mL`,
          item: "gu",
          m: `${v} mL minyak bersih siap untuk direaksikan!`,
        },
      ],
    },
    {
      nav: "2. Metoksida",
      t: "Tahap 2: Pembuatan Larutan Metoksida (KOH + Metanol)",
      rack: ["bk", "bm", "met", "koh", "hot"],
      exp: "KOH dilarutkan ke dalam metanol membentuk kalium metoksida. Larutan ini dibagi 80% untuk tahap 1 dan 20% untuk tahap 2.",
      steps: [
        {
          id: "a2",
          b: "Gelas Beker",
          item: "bk",
          m: "Gelas beker ditempatkan di atas hot plate.",
        },
        {
          id: "b2",
          b: "Batang Magnet",
          item: "bm",
          m: "Batang pengaduk magnet dimasukkan.",
        },
        {
          id: "c2",
          b: "Tuang Metanol",
          item: "met",
          m: `${fm(c.met)} g metanol (15% × ${fm(c.mass)} g) dituang.`,
        },
        {
          id: "d2",
          b: "Tambah KOH",
          item: "koh",
          m: `${fm(c.koh)} g KOH (1,5% × ${fm(c.mass)} g) ditambahkan.`,
        },
        {
          id: "e2",
          b: "Aduk Larutkan",
          item: "hot",
          m: "KOH larut sempurna dalam metanol membentuk Larutan Metoksida (CH₃OK)!",
          fx: () => (S.temp = 36),
        },
      ],
    },
    {
      nav: "3. Transest. 1",
      t: "Tahap 3: Transesterifikasi Tahap 1 (80% Metoksida)",
      rack: ["lb", "bm", "tm", "kr", "sl", "pm", "hot", "min", "mk"],
      exp: "Minyak direaksikan dengan 80% metoksida pada 55–60°C dengan refluks. Jangan melewati 65°C.",
      steps: rxn(
        3,
        `Minyak ${v} mL`,
        "min",
        `${v} mL minyak bersih dituang ke labu.`,
        "Metoksida 80%",
        `Metoksida 80% (${fm(c.m1)} g metanol + ${fm(c.k1)} g KOH) ditambahkan.`,
        () => {
          F.met = c.m1;
          F.koh = c.k1;
        },
      ),
    },
    {
      nav: "4. Pemisahan 1",
      t: "Tahap 4: Pemisahan Biodiesel & Gliserol Tahap 1",
      rack: ["cp", "bk"],
      exp: "Gliserol lebih rapat massa sehingga mengendap di bawah dan dibuang lewat keran.",
      steps: sep(4, "Campuran reaksi", "Biodiesel tahap 1", c.v * 0.08),
    },
    {
      nav: "5. Transest. 2",
      t: "Tahap 5: Transesterifikasi Tahap 2 (20% Metoksida)",
      rack: ["lb", "bm", "tm", "kr", "sl", "pm", "hot", "bk", "mk"],
      exp: "Biodiesel tahap 1 direaksikan dengan sisa 20% metoksida untuk menyempurnakan konversi.",
      steps: rxn(
        5,
        "Biodiesel Tahap 1",
        "bk",
        "Biodiesel tahap 1 dituang ke labu.",
        "Metoksida 20%",
        `Metoksida 20% (${fm(c.m2)} g metanol + ${fm(c.k2)} g KOH) ditambahkan.`,
        () => {
          F.met = c.met;
          F.koh = c.koh;
        },
      ),
    },
    {
      nav: "6. Pemisahan 2",
      t: "Tahap 6: Pemisahan Biodiesel & Gliserol Tahap 2",
      rack: ["cp", "bk"],
      exp: "Gliserol sisa dipisahkan lagi dari biodiesel tahap 2.",
      steps: sep(
        6,
        "Campuran reaksi tahap 2",
        "Biodiesel tahap 2",
        c.v * 0.02,
      ),
    },
    {
      nav: "7. Pencucian",
      t: "Tahap 7: Pencucian Biodiesel (Water Washing)",
      rack: ["cp", "bk", "aq"],
      exp: "Biodiesel dicuci air hangat untuk membuang sisa katalis, sabun, dan metanol.",
      steps: sep(7, "Biodiesel tahap 2", "Biodiesel tercuci", 0),
    },
    {
      nav: "8. Pengeringan",
      t: "Tahap 8: Pemurnian & Pengeringan (Drying 100°C)",
      rack: ["bk", "hot", "tm"],
      exp: "Biodiesel dipanaskan 100°C untuk menguapkan sisa air dan metanol hingga jernih keemasan.",
      steps: [
        {
          id: "a8",
          b: "Gelas Beker",
          item: "bk",
          m: "Gelas beker berisi biodiesel ditempatkan di atas hot plate.",
        },
        {
          id: "b8",
          b: "Termometer",
          item: "tm",
          m: "Termometer dipasang untuk memantau suhu 100°C.",
        },
        {
          id: "c8",
          b: "Pengeringan 100°C",
          item: "hot",
          m: "Pengeringan selesai! Biodiesel murni jernih keemasan siap masuk ke evaluasi.",
          fx: () => (S.temp = 100),
        },
      ],
    },
    {
      nav: "9. Evaluasi",
      t: "Tahap 9: Kuis Evaluasi",
      rack: [],
      exp: "Kerjakan 10 soal kuis evaluasi.",
      steps: [],
    },
  ];
}
const RF = [
  [
    "Mengapa lemari asam harus menyala?",
    "Menghisap uap metanol yang beracun dan mudah terbakar",
    "Mendinginkan minyak",
    "Menambah massa minyak",
    "Mewarnai biodiesel",
  ],
  [
    "Mengapa minyak dipanaskan hingga 100°C setelah disaring?",
    "Menguapkan air agar tidak terbentuk sabun",
    "Menambah kadar air",
    "Mengubah minyak jadi gliserol",
    "Menurunkan massa jenis",
  ],
  () => {
    const c = C();
    return [
      `Berapa gram metanol total untuk ${fm(c.v)} mL minyak (massa jenis 0,9 g/mL; metanol 15% dari massa minyak)?`,
      fm(c.met) + " g",
      fm(c.mass) + " g",
      fm(c.m1) + " g",
      fm(c.met * 2) + " g",
    ];
  },
  [
    "Apa risiko suhu reaksi di atas 65°C?",
    "Metanol mendidih dan menguap sehingga rendemen turun",
    "Minyak membeku",
    "Gliserol hilang sendiri",
    "Tidak ada risiko",
  ],
  [
    "Mengapa gliserol berada di lapisan bawah?",
    "Massa jenisnya lebih besar dari biodiesel",
    "Lebih ringan dari biodiesel",
    "Larut sempurna di biodiesel",
    "Menguap ke bawah",
  ],
  () => {
    const c = C();
    return [
      `Berapa gram KOH pada metoksida tahap 2 (20%) bila total ${fm(c.koh)} g?`,
      fm(c.k2) + " g",
      fm(c.k1) + " g",
      fm(c.koh) + " g",
      fm(c.koh * 0.5) + " g",
    ];
  },
  [
    "Mengapa gliserol dibuang di antara tahap 1 dan 2?",
    "Agar kesetimbangan bergeser ke produk sehingga konversi naik",
    "Agar minyak berwarna gelap",
    "Agar KOH habis",
    "Agar suhu turun",
  ],
  [
    "Apa tujuan pencucian biodiesel?",
    "Membuang sisa katalis, sabun, dan metanol",
    "Menambah kadar air",
    "Menambah gliserol",
    "Mengubah warna saja",
  ],
  [
    "Mengapa biodiesel dikeringkan pada 100°C?",
    "Menguapkan sisa air dan metanol",
    "Menambah gliserol",
    "Membentuk sabun",
    "Mengubah KOH jadi asam",
  ],
];
function fillTxt() {
  const F = S.fl;
  return (
    fm(F.oil) +
    " mL minyak" +
    (F.h2 ? `, H₂SO₄ ${fm(F.h2)} mL` : "") +
    (F.met ? `, metanol ${fm(F.met)} g, KOH ${fm(F.koh)} g` : "")
  );
}
function calc() {
  const c = C();
  return `<div class="eq"><b>Perhitungan (minyak ${fm(c.v)} mL):</b><br>Massa minyak = massa jenis × volume = 0,9 × ${fm(c.v)} = <b>${fm(c.mass)} g</b><br>Metanol = 15% × ${fm(c.mass)} = 0,15 × ${fm(c.mass)} = <b>${fm(c.met)} g</b><br>KOH = 1,5% × ${fm(c.mass)} = 0,015 × ${fm(c.mass)} = <b>${fm(c.koh)} g</b><br>Tahap 1 (80%): metanol ${fm(c.m1)} g · KOH ${fm(c.k1)} g<br>Tahap 2 (20%): metanol ${fm(c.m2)} g · KOH ${fm(c.k2)} g<br>Estimasi gliserol ≈ ${fm(c.v * 0.1)} mL · biodiesel ≈ ${fm(c.v * 0.9)} mL</div>`;
}
function sp(k) {
  const c = C(),
    mix = c.v + c.met / 0.79; // metanol g → mL (massa jenis ±0,79)
  return (
    {
      min: `Jumlah: ${fm(c.v)} mL (massa = 0,9 × ${fm(c.v)} = ${fm(c.mass)} g).`,
      met: `Total ${fm(c.met)} g (15% × ${fm(c.mass)} g). Tahap 1 (80%): ${fm(c.m1)} g, tahap 2 (20%): ${fm(c.m2)} g.`,
      koh: `Total ${fm(c.koh)} g (1,5% × ${fm(c.mass)} g). Tahap 1 (80%): ${fm(c.k1)} g, tahap 2 (20%): ${fm(c.k2)} g.`,
      as: `${fm(c.h2)} mL (0,5% v/v) + metanol ${fm(c.me)} mL, hanya jalur FFA tinggi.`,
      aq: `±${fm(c.v * 0.3)} mL per cucian.`,
      bk: `Kapasitas ${bkS()} mL untuk ${fm(c.v)} mL minyak.`,
      gu: `Kapasitas ${std(c.v)} mL untuk mengukur ${fm(c.v)} mL minyak.`,
      lb: `Minimal ${std(mix * 1.5)} mL (campuran ≈ ${fm(mix)} mL).`,
      cp: `Minimal ${std(mix * 1.5)} mL.`,
      mk: `Total ${fm(c.met)} g metanol + ${fm(c.koh)} g KOH. Dipakai 80% lalu 20%.`,
    }[k] || ""
  );
}
const DEFS =
  '<defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#dff0ff" stop-opacity=".75"/><stop offset="1" stop-color="#b9dcfa" stop-opacity=".9"/></linearGradient><linearGradient id="hpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfe3f7"/></linearGradient></defs>';
const tbl =
  '<rect x="70" y="296" width="620" height="14" rx="4" fill="#b7814a" stroke="#1b2a41" stroke-width="3"/>';
let PV = new Set(),
  PR = false;
function personG() {
  const A = S.apd,
    N = (i) => (A.has(i) && !PV.has(i) ? "don" : ""),
    rdy = A.size == 3 && S.hood,
    O = 'stroke="#1b2a41" stroke-width="3"',
    sk = "#f2c29b",
    cs = A.has(0) ? "#fff" : "#7cc3e8",
    gv = A.has(2) ? "#2f80ed" : sk;
  const hand = (cx) =>
    `<g class="${N(2)}"><circle cx="${cx}" cy="214" r="11" fill="${gv}" ${O}/>${A.has(2) ? `<rect x="${cx - 10}" y="200" width="20" height="8" rx="3" fill="#1d63c9" stroke="#1b2a41" stroke-width="2.5"/>` : ""}</g>`;
  const out =
    `<ellipse cx="100" cy="291" rx="48" ry="6" fill="#1b2a41" opacity=".15"/><g class="idle">` +
    `<rect x="74" y="215" width="23" height="66" rx="7" fill="#2d4a6b" ${O}/><rect x="103" y="215" width="23" height="66" rx="7" fill="#2d4a6b" ${O}/><rect x="68" y="276" width="31" height="13" rx="6" fill="#1b2a41"/><rect x="101" y="276" width="31" height="13" rx="6" fill="#1b2a41"/>` +
    `<rect x="62" y="130" width="76" height="95" rx="18" fill="#7cc3e8" ${O}/>` +
    (A.has(0)
      ? `<g class="${N(0)}"><path d="M58 138Q58 128 72 128H128Q142 128 142 138L148 246H52Z" fill="#fff" ${O}/><path d="M100 142V246M100 142L86 130M100 142L114 130" fill="none" ${O}/><rect x="112" y="192" width="20" height="17" rx="3" fill="none" stroke="#1b2a41" stroke-width="2.5"/><rect x="118" y="186" width="3" height="9" fill="#d6452c"/></g>`
      : `<path d="M88 130L100 146L112 130" fill="#fff" ${O}/>`) +
    `<rect x="40" y="136" width="22" height="72" rx="11" fill="${cs}" ${O}/>${hand(51)}` +
    `<g${rdy ? ' class="wv" style="transform-origin:149px 144px"' : ""}><rect x="138" y="136" width="22" height="72" rx="11" fill="${cs}" ${O}/>${hand(149)}</g>` +
    `<rect x="92" y="108" width="16" height="24" rx="5" fill="${sk}" ${O}/><circle cx="100" cy="82" r="32" fill="${sk}" ${O}/><path d="M67 80Q66 48 100 48Q134 48 133 80Q120 62 100 64Q80 62 67 80Z" fill="#1b2a41"/><circle cx="68" cy="88" r="5" fill="${sk}" ${O}/><circle cx="132" cy="88" r="5" fill="${sk}" ${O}/>` +
    `<g class="blink"><circle cx="88" cy="88" r="3.5" fill="#1b2a41"/><circle cx="112" cy="88" r="3.5" fill="#1b2a41"/></g><circle cx="79" cy="98" r="4.5" fill="#f4978e" opacity=".6"/><circle cx="121" cy="98" r="4.5" fill="#f4978e" opacity=".6"/><path d="M89 99Q100 ${rdy ? 112 : 106} 111 99" fill="none" ${O}/>` +
    (A.has(1)
      ? `<g class="${N(1)}"><path d="M67 84Q100 72 133 84" fill="none" stroke="#d6452c" stroke-width="7"/><ellipse cx="86" cy="88" rx="15" ry="12" fill="#bfe7f5" fill-opacity=".75" ${O}/><ellipse cx="114" cy="88" rx="15" ry="12" fill="#bfe7f5" fill-opacity=".75" ${O}/><path d="M78 83l7-4M106 83l7-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`
      : "") +
    `</g>` +
    (rdy
      ? `<g class="${PR ? "" : "don"}"><circle cx="170" cy="36" r="20" fill="#2fb36e" ${O}/><path d="M160 36l8 8 14-16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`
      : "");
  PV = new Set(A);
  PR = rdy;
  return out;
}
function pn(g) {
  const T = g.steps,
    nx = T.find((x) => !isD(x)),
    k = T.filter(isD).length;
  let cur;
  if (S.st == 9)
    cur =
      '<div class="now"><h3>Kuis evaluasi</h3><p>Jawab 10 soal di meja kerja. Nilai akhir = 60% skor praktikum + 40% kuis.</p></div>';
  else if (!nx)
    cur =
      '<div class="now ok"><h3>✅ Tahap ini selesai</h3><p>Klik <b>Refleksi &amp; Lanjut</b> di bawah meja kerja.</p></div>';
  else {
    const it = nx.item && IT[nx.item],
      ins = nx.item
        ? `Seret atau klik <b>${nm(nx.item)}</b> ke meja kerja.`
        : nx.id == "apd"
          ? "Klik <b>K3 &amp; APD</b>, lalu pakai jas lab, kacamata, dan sarung tangan."
          : nx.id == "hood"
            ? "Klik tombol <b>Nyalakan lemari asam</b> di bawah meja kerja."
            : nx.t
              ? "Atur suhu <b>55–60°C</b> dengan slider, tekan <b>PLAY</b>, dan jaga selama 20 detik."
              : nx.hint || "";
    cur = `<div class="now"><span class="tag">Langkah ${k + 1} dari ${T.length}</span><h3>${nx.b || nx.t}</h3><p>${ins}</p>${nx.m && nx.item ? `<p><b>Hasilnya:</b> ${nx.m}</p>` : ""}${it ? `<p class="mu">${it[3]}</p>` : ""}${it && sp(nx.item) ? `<div class="eq"><b>Takaran:</b> ${sp(nx.item)}</div>` : ""}${it ? `<div class="k3b">⚠ ${it[4]}</div>` : ""}</div>`;
  }
  return (
    cur +
    T.map(
      (t, i) =>
        `<div class="task ${isD(t) ? "d" : t === nx ? "cur" : ""}"><span>${i + 1}. ${t.b || t.t}</span>${isD(t) ? "✓" : t === nx ? "◀" : ""}</div>`,
    ).join("") +
    `<div class="eq"><b>Mengapa begini?</b> ${g.exp}</div>` +
    (S.st >= 3 && S.st <= 6
      ? '<div class="eq"><b>Reaksi:</b> Trigliserida + 3 CH₃OH ⇌ 3 R-COOCH₃ (biodiesel) + C₃H₅(OH)₃ (gliserol)</div>'
      : "") +
    (S.vs && S.st > 0 ? calc() : "")
  );
}
const ph = (p) =>
  `style="animation-duration:${p}s;animation-delay:-${((performance.now() / 1000) % p).toFixed(2)}s"`;
const bar = (cx, cy, on) =>
  `<g${on ? ` class="stirbar" ${ph(0.5)}` : ""}><rect x="${cx - 15}" y="${cy - 5}" width="30" height="10" rx="5" fill="#fff" stroke="#1b2a41" stroke-width="1.5"/><path d="M${cx} ${cy - 5}H${cx - 10}A5 5 0 0 0 ${cx - 10} ${cy + 5}H${cx}Z" fill="#3b82d6"/></g>`;
const liq = (x, y, w, h, cx) => {
  const id = "lq" + Math.round(x + y),
    n = Math.ceil((w + 80) / 40);
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><g class="wave" ${ph(1.2)}><path d="M${x - 40} ${y + 4}${"q10 -6 20 0t20 0".repeat(n)}V${y + 12}H${x - 40}Z" fill="#fff" opacity=".45"/></g><ellipse class="swl" ${ph(1.2)} cx="${cx}" cy="${y + h * 0.5}" rx="${w * 0.34}" ry="${Math.max(4, h * 0.13)}"/><ellipse class="swl" ${ph(1.8)} cx="${cx}" cy="${y + h * 0.72}" rx="${w * 0.24}" ry="${Math.max(3, h * 0.09)}"/></g>`;
};
const tx = (x, y, t, sz = 14, fl = "var(--ink)") =>
  `<text x="${x}" y="${y}" font-size="${sz}" font-weight="600" fill="${fl}" text-anchor="middle">${t}</text>`;
const bub = (x, y, w, h) =>
  [0, 1, 2, 3, 4, 5]
    .map(
      (i) =>
        `<circle class="bub" cx="${x + w * (0.12 + 0.15 * i)}" cy="${y + h - 6}" r="${2.5 + (i % 3)}" ${ph(1.4 + i * 0.25)}/>`,
    )
    .join("");
const stm = (x, y) =>
  [-14, 0, 14]
    .map(
      (d, i) =>
        `<path class="stm" d="M${x + d} ${y}q-6 -8 0 -16t0 -16" style="animation-delay:-${((performance.now() / 1000 + i * 0.8) % 2.4).toFixed(2)}s"/>`,
    )
    .join("");
const hp = (x, w, t, on) =>
  `<rect x="${x}" y="262" width="${w}" height="34" rx="6" fill="#3d5a73" stroke="#1b2a41" stroke-width="3"/><rect x="${x + 4}" y="258" width="${w - 8}" height="8" rx="3" fill="${on ? "#e8553d" : "#cfd8e0"}" stroke="#1b2a41" stroke-width="2.5"${on ? ` class="pulse" ${ph(1)}` : ""}/><circle cx="${x + 20}" cy="282" r="7" fill="#f4b41a" stroke="#1b2a41" stroke-width="2.5"/><rect x="${x + 40}" y="271" width="${w - 50}" height="19" rx="4" fill="#1b2a41"/><text x="${x + 15 + w / 2}" y="284" fill="#ffd166" font-size="11" font-weight="800" text-anchor="middle">${t}</text>`;
const bkr = (x, y, w, h, lv, col, lab) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#gl)" stroke="#1b2a41" stroke-width="3"/>${lv ? `<rect x="${x + 2}" y="${y + h - h * lv - 2}" width="${w - 4}" height="${h * lv}" rx="3" fill="${col}" opacity=".92"/>` : ""}<rect x="${x + 7}" y="${y + 8}" width="4" height="${h - 22}" rx="2" fill="#fff" opacity=".7"/>${[0.25, 0.5, 0.75].map((f) => `<line x1="${x + w - 15}" y1="${y + h * f}" x2="${x + w - 5}" y2="${y + h * f}" stroke="#1b2a41" stroke-width="1.5"/>`).join("")}${lab ? `<text x="${x + w / 2}" y="${y + h - 8}" font-size="11" text-anchor="middle" fill="#0f2a43" font-weight="600">${lab}</text>` : ""}`;
function scene() {
  const n = S.st,
    c = C(),
    v = fm(c.v);
  let o = "";
  if (n == 0) {
    const row = (a, i) => {
      const d = S.apd.has(a[2]);
      return `<rect x="360" y="${58 + i * 38}" width="200" height="30" rx="8" fill="${d ? "#d8f3e4" : "#fff"}" stroke="#1b2a41" stroke-width="2.5"/><text x="374" y="${78 + i * 38}" font-size="14" font-weight="800" text-anchor="start" fill="#1b2a41">${a[0]} ${a[1]}</text><text x="546" y="${79 + i * 38}" font-size="17" font-weight="800" text-anchor="end" fill="${d ? "#12804a" : "#8aa0b4"}">${d ? "✓" : "○"}</text>`;
    };
    const hd = `<rect x="585" y="84" width="150" height="212" rx="10" fill="#e9eff4" stroke="#1b2a41" stroke-width="3"/><rect x="615" y="70" width="90" height="16" rx="4" fill="#1b2a41"/><rect x="597" y="100" width="126" height="126" rx="6" fill="#cfeaf3" stroke="#1b2a41" stroke-width="2.5"/>${bkr(646, 170, 34, 50, 0.5, "#facc15", "")}${S.hood ? stm(660, 164) + stm(695, 150) : ""}<rect x="597" y="238" width="126" height="26" rx="8" fill="${S.hood ? "#2fb36e" : "#c4d0da"}" stroke="#1b2a41" stroke-width="2.5"/><text x="660" y="256" font-size="11" font-weight="800" text-anchor="middle" fill="${S.hood ? "#fff" : "#52667c"}">Lemari Asam ${S.hood ? "ON" : "OFF"}</text>`;
    o =
      `<svg x="110" y="8" width="210" height="287" viewBox="0 0 200 300">${personG()}</svg>` +
      tx(460, 38, "Persiapan Keselamatan (K3)", 16) +
      [
        ["🥼", "Jas lab", 0],
        ["🥽", "Kacamata", 1],
        ["🧤", "Sarung tangan", 2],
      ]
        .map(row)
        .join("") +
      tx(
        460,
        196,
        S.ffa ? "Jalur FFA " + S.ffa : "Jalur FFA: belum dipilih",
        14,
      ) +
      tx(
        460,
        220,
        S.vs
          ? "Minyak jelantah " + v + " mL"
          : "Jumlah minyak: belum ditetapkan",
        14,
      ) +
      (S.apd.size == 3 && S.hood
        ? tx(460, 258, "APD lengkap, siap bekerja!", 14, "#12804a")
        : "") +
      hd;
  } else if (n == 1) {
    o = hp(220, 170, S.temp + "°C", S.temp > 60);
    if (dn("a1"))
      o += bkr(
        240,
        150,
        130,
        112,
        dn("d1") ? 0.4 : 0,
        "#facc15",
        "Beker " + bkS(),
      );
    if (dn("a1") && dn("d1") && S.temp >= 100)
      o += bub(244, 215, 122, 45);
    if (dn("b1"))
      o +=
        `<polygon points="245,95 365,95 315,148 295,148" fill="#e0f2fe" stroke="#1b2a41" stroke-width="3"/>` +
        (dn("c1")
          ? `<polygon points="262,100 348,100 308,140 302,140" fill="none" stroke="#64748b" stroke-dasharray="4"/>`
          : "");
    o +=
      bkr(520, 90, 46, 206, dn("f1") ? 0.75 : 0, "#facc15", "") +
      tx(543, 80, std(c.v) + " mL", 12) +
      (dn("f1") ? tx(640, 150, v + " mL Pas!", 13, "#12804a") : "");
  } else if (n == 2) {
    o =
      tx(
        380,
        40,
        "Pembuatan Larutan Metoksida: Metanol (CH₃OH) + KOH",
        15,
      ) +
      hp(
        250,
        170,
        dn("e2") ? "STIR: ON (36°C)" : S.temp + "°C",
        dn("e2"),
      );
    if (dn("a2")) {
      const lv = dn("d2") ? 0.5 : dn("c2") ? 0.3 : 0,
        st = dn("e2");
      o += bkr(
        270,
        150,
        130,
        112,
        lv,
        dn("d2") ? "#fde68a" : "#bae6fd",
        "",
      );
      if (st) o += tx(335, 138, "Larutan Metoksida (CH₃OK)", 13);
      if (st && lv)
        o += liq(272, 150 + 112 - 112 * lv - 2, 126, 112 * lv, 335);
      if (dn("b2")) o += bar(335, 253, st);
    }
  } else if (n == 3 || n == 5) {
    const x = 335,
      L = dn("d" + n) ? 0.7 : dn("c" + n) ? 0.5 : 0;
    o =
      tx(
        380,
        30,
        (n == 3
          ? "Transesterifikasi Tahap 1 (80% Metoksida)"
          : "Transesterifikasi Tahap 2 (20% Metoksida)") +
          " • Waktu: " +
          (S.rx[n] || 0) +
          "/20 dtk",
        14,
      ) +
      hp(250, 170, S.temp + "°C", S.play) +
      `<defs><clipPath id="fc"><circle cx="${x}" cy="205" r="52"/></clipPath></defs>`;
    if (dn("a" + n)) {
      o +=
        `<rect x="${x - 13}" y="110" width="26" height="45" fill="#e0f2fe" stroke="#1b2a41" stroke-width="3"/><circle cx="${x}" cy="205" r="52" fill="#e0f2fe" stroke="#1b2a41" stroke-width="3"/><g clip-path="url(#fc)"><rect x="${x - 52}" y="${257 - 104 * L}" width="104" height="104" fill="${dn("d" + n) ? "#f59e0b" : "#facc15"}"/></g>` +
        (dn("b" + n) ? bar(x, 250, S.play) : "") +
        (S.play && L
          ? `<g clip-path="url(#fc)">${liq(x - 52, 257 - 104 * L, 104, 104 * L, x)}${bub(x - 40, 257 - 104 * L, 80, 104 * L)}</g>`
          : "") +
        `<line x1="${x + 18}" y1="100" x2="${x + 5}" y2="215" stroke="#ef4444" stroke-width="3"/>`;
    }
    if (dn("e" + n))
      o += `<rect x="${x - 13}" y="45" width="26" height="70" rx="5" fill="#bae6fd" stroke="#1b2a41" stroke-width="3"/>`;
    if (dn("f" + n))
      o += `<path d="M${x + 13} 60 C 450 40 560 80 590 190" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 5"${S.play ? ` class="flow" ${ph(1)}` : ""}/><path d="M${x + 13} 100 C 440 110 520 130 560 190" fill="none" stroke="#0ea5e9" stroke-width="3" stroke-dasharray="6 5"${S.play ? ` class="flow" ${ph(1)}` : ""}/>`;
    if (dn("g" + n))
      o +=
        `<rect x="540" y="190" width="120" height="106" rx="6" fill="#bae6fd" stroke="#1b2a41" stroke-width="3"/><rect x="580" y="250" width="34" height="30" fill="#16a34a"/>` +
        tx(600, 210, "Bak Air & Pompa (ON)", 10, "#1e293b");
  } else if (n == 4 || n == 6 || n == 7) {
    const bot = n == 7 ? "#7dd3fc" : "#5b3a1e",
      yel = n == 7 ? "#e8cf4a" : "#d9a521",
      z = dn("t" + n)
        ? 0
        : dn("s" + n)
          ? 3
          : dn("r" + n)
            ? 2
            : n == 7 && dn("w7")
              ? 5
              : dn("q" + n)
                ? 1
                : 0;
    o = `<rect x="250" y="90" width="8" height="206" fill="#334155"/><rect x="250" y="130" width="100" height="7" fill="#64748b"/>`;
    if (dn("p" + n)) {
      const P = "310,90 430,90 382,195 358,195";
      o +=
        `<defs><clipPath id="fn"><polygon points="${P}"/></clipPath></defs><g clip-path="url(#fn)">` +
        (z == 1 || z == 5
          ? `<rect x="300" y="100" width="140" height="100" fill="${z == 5 ? "#d8d36a" : yel}"/>`
          : "") +
        (z == 2
          ? `<rect x="300" y="100" width="140" height="55" fill="#facc15"/><rect x="300" y="155" width="140" height="45" fill="${bot}"/>`
          : "") +
        (z == 3
          ? `<rect x="300" y="105" width="140" height="50" fill="#facc15"/>`
          : "") +
        `</g><polygon points="${P}" fill="none" stroke="#1b2a41" stroke-width="3"/><rect x="362" y="195" width="16" height="32" fill="#e0f2fe" stroke="#1b2a41" stroke-width="2"/><rect x="356" y="205" width="28" height="7" rx="3" fill="#ef4444"/>`;
    }
    o += bkr(
      330,
      236,
      80,
      60,
      dn("t" + n) ? 0.5 : 0,
      "#facc15",
      n == 7 ? "Biodiesel Cuci" : "Biodiesel Tahap " + (n == 4 ? 1 : 2),
    );
  } else if (n == 8) {
    o = hp(270, 190, S.temp + "°C", S.temp >= 100);
    if (dn("a8"))
      o += bkr(
        300,
        150,
        130,
        112,
        0.5,
        "#facc15",
        dn("c8") ? "Biodiesel Murni Jernih" : "Biodiesel Cuci",
      );
    if (dn("a8") && S.temp >= 100)
      o += bub(304, 204, 122, 56) + stm(365, 146);
    if (dn("b8"))
      o += `<line x1="410" y1="110" x2="375" y2="230" stroke="#ef4444" stroke-width="3"/>`;
  }
  return n == 9
    ? ""
    : `<svg viewBox="0 0 760 320">${DEFS}${tbl}${o}</svg>`;
}
const QZ = [
  [
    "Reaksi utama pembuatan biodiesel disebut?",
    "Transesterifikasi",
    "Saponifikasi",
    "Hidrolisis",
    "Fermentasi",
  ],
  [
    "Hasil samping reaksi biodiesel adalah?",
    "Gliserol",
    "Etanol",
    "Asam asetat",
    "Amonia",
  ],
  [
    "Fungsi KOH dalam reaksi?",
    "Katalis",
    "Pelarut",
    "Pewarna",
    "Pengawet",
  ],
  [
    "Pembagian metoksida pada metode 2 tahap?",
    "80% tahap 1 dan 20% tahap 2",
    "50% dan 50%",
    "20% tahap 1 dan 80% tahap 2",
    "100% di tahap 1",
  ],
  [
    "FFA tinggi langsung diberi KOH akan membentuk?",
    "Sabun",
    "Solar",
    "Gas hidrogen",
    "Etanol",
  ],
  [
    "Mengapa FFA tinggi diesterifikasi dengan asam dahulu?",
    "Mengubah FFA menjadi ester sebelum tahap basa",
    "Agar minyak membeku",
    "Menambah air",
    "Menghilangkan gliserol",
  ],
  ["Suhu reaksi harus di bawah?", "65°C", "100°C", "120°C", "150°C"],
  [
    "Untuk 500 mL minyak (massa jenis 0,9 g/mL), berapa gram metanol total (15% dari massa minyak)?",
    "67,5 g",
    "75 g",
    "450 g",
    "6,75 g",
  ],
  [
    "Lapisan bawah setelah pengendapan adalah?",
    "Gliserol",
    "Biodiesel",
    "Udara",
    "Metanol murni",
  ],
  [
    "Manfaat utama biodiesel?",
    "Energi terbarukan dengan emisi lebih rendah",
    "Menambah kadar sulfur",
    "Tidak dapat terurai",
    "Menambah limbah minyak",
  ],
];
const sh = (a) => {
  a = a.map((x, i) => [x, i == 0]);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
function say(t, ok) {
  S.m = t;
  const m = $("#msg");
  if (m) {
    m.textContent = "ℹ️ " + t;
    m.className = ok === 0 ? "bad" : "";
  }
}
function bad(t) {
  S.sc = Math.max(0, S.sc - 3);
  log("⚠ " + t + " (−3)");
  say(t + " (−3 poin)", 0);
  hdr();
}
function log(t) {
  S.log.unshift(new Date().toLocaleTimeString("id-ID") + " — " + t);
}
function hdr() {
  $("#sc").textContent =
    (S.apd.size == 3 && S.hood
      ? "● APD & Lemari Asam: Siap"
      : "○ APD & Lemari Asam: Belum") +
    " · Skor: " +
    S.sc;
  $("#ffa").textContent = S.ffa
    ? "Jalur: FFA " +
      (S.ffa == "tinggi" ? "Tinggi (≥2%)" : "Rendah (<2%)")
    : "Jalur: -";
}
function enter() {
  S.temp = S.st == 3 || S.st == 5 ? 57 : 28;
  S.play = 0;
}
function act(id) {
  const T = SG()[S.st].steps,
    t = T.find((x) => x.id == id);
  if (!t) return;
  if (isD(t)) return say("Langkah ini sudah selesai.");
  const nx = T.find((x) => !isD(x));
  if (t !== nx) return bad("Urutan salah! Selesaikan dulu: " + nx.b);
  if (t.open) return k3();
  if (t.hint) return say(t.hint);
  if (S.st > 0 && (S.apd.size < 3 || !S.hood))
    return bad(
      "APD belum lengkap atau lemari asam mati. Keselamatan dulu!",
    );
  t.fx && t.fx();
  if (!t.chk) S.done[t.id] = 1;
  log("✔ " + t.b);
  say(t.m || t.b);
  render();
}
function useItem(k) {
  S.sel = k;
  const t = SG()[S.st].steps.find((x) => x.item == k && !isD(x));
  if (!t) {
    S.tab = "i";
    say(
      nm(k) +
        " tidak diperlukan pada langkah ini. Lihat info alat di panel kanan.",
    );
    return render();
  }
  act(t.id);
}
function playRx() {
  const n = S.st,
    T = SG()[n].steps;
  if (S.apd.size < 3 || !S.hood)
    return bad("APD belum lengkap atau lemari asam mati.");
  if (!T.filter((s) => s.item).every(isD))
    return bad("Lengkapi dulu semua langkah di meja kerja sebelum PLAY.");
  const e = preHT();
  if (e) return bad(e);
  S.play = 1;
  say("Reaksi berjalan... jaga suhu 55–60°C.");
  drawScene();
}
setInterval(() => {
  if (!S.play) return;
  const n = S.st,
    e = preHT();
  if (e) {
    S.play = 0;
    drawScene();
    return bad(e);
  }
  S.rx[n] = (S.rx[n] || 0) + 1;
  if (S.rx[n] >= 20) {
    S.play = 0;
    log("✔ Reaksi selesai");
    say(
      "Reaksi selesai! Campuran berubah menjadi biodiesel dan gliserol.",
    );
    return render();
  }
  drawScene();
}, 1000);
function drawScene() {
  $("#fl").innerHTML = scene();
}
function render() {
  hdr();
  const G = SG(),
    g = G[S.st],
    T = g.steps,
    all = T.every(isD),
    nx = T.find((x) => !isD(x));
  $("#nav").innerHTML = G.map(
    (x, i) =>
      `<span class="nv ${i == S.st ? "on" : i < S.st ? "dn" : ""}">${i < S.st ? "✓ " : ""}${x.nav}</span>`,
  ).join("");
  $("#stt").textContent = g.t;
  $("#vent").textContent =
    "Ventilasi: Lemari Asam " + (S.hood ? "Aktif" : "Mati");
  $("#bhd").textContent = "💨 Lemari Asam: " + (S.hood ? "ON" : "OFF");
  if (g.rack.length && !g.rack.includes(S.sel)) S.sel = g.rack[0];
  $("#rack").innerHTML = g.rack
    .map(
      (k) =>
        `<div class="it ${S.sel == k ? "on" : ""}" draggable="true" data-k="${k}"><i>${IT[k][0]}</i><div><b>${nm(k)}</b><br><small>${IT[k][2]}</small></div></div>`,
    )
    .join("");
  document.querySelectorAll(".it").forEach((e) => {
    e.onclick = () => useItem(e.dataset.k);
    e.ondragstart = (ev) => ev.dataTransfer.setData("text", e.dataset.k);
  });
  $("#pl").innerHTML =
    `<span class="pill">🌡️ ${S.temp}°C</span><span class="pill">${S.ffa ? "FFA " + S.ffa : "Jalur: -"}</span>${S.vs ? `<span class="pill">Isi labu: ${fillTxt()}</span>` : ""}`;
  let tc = "",
    cz = "";
  if (S.st == 3 || S.st == 5)
    cz = `<span>Target Suhu (55–60°C):</span><input type="range" id="sl" min="25" max="80" value="${S.temp}"><b id="sv">${S.temp}°C</b><button class="p" id="pl2">▶ PLAY Reaksi</button><button id="ps">⏸ PAUSE</button>`;
  $("#cz").innerHTML = cz;
  if (S.st < 9)
    tc = T.filter((s) => s.b && (s.item || S.st == 0))
      .map(
        (s, i) =>
          `<button class="${isD(s) ? "dn" : s === nx ? "nx" : ""}" data-a="${s.id}">${i + 1}. ${s.b}</button>`,
      )
      .join("");
  if (S.st == 0 && S.apd.size == 3 && S.hood && !S.ffa)
    tc +=
      '<button data-f="rendah">FFA Rendah (&lt;2%)</button><button data-f="tinggi">FFA Tinggi (≥2%)</button>';
  if (S.st == 0 && S.ffa && !S.vs)
    tc += `<span class="mu">Jumlah minyak jelantah (mL)</span><input id="vi" type="number" min="100" max="5000" step="50" value="${S.vol}" style="width:110px"><button class="p" id="vb">Hitung &amp; Tetapkan</button>`;
  $("#tc").innerHTML = tc;
  document
    .querySelectorAll("[data-a]")
    .forEach((b) => (b.onclick = () => act(b.dataset.a)));
  document.querySelectorAll("[data-f]").forEach(
    (b) =>
      (b.onclick = () => {
        S.ffa = b.dataset.f;
        log("Jalur: FFA " + S.ffa);
        say(
          S.ffa == "tinggi"
            ? "FFA tinggi: ada langkah esterifikasi H₂SO₄ di Tahap 1."
            : "FFA rendah: langsung transesterifikasi.",
        );
        render();
      }),
  );
  if ($("#vb"))
    $("#vb").onclick = () => {
      const v = Math.round(+$("#vi").value);
      if (!(v >= 100 && v <= 5000))
        return say("Jumlah minyak harus 100–5000 mL.", 0);
      S.vol = v;
      S.vs = 1;
      log("Minyak jelantah: " + v + " mL");
      say("Jumlah minyak " + v + " mL. Semua takaran dihitung otomatis.");
      render();
    };
  if ($("#sl")) {
    $("#sl").oninput = (e) => {
      const o = S.temp;
      S.temp = +e.target.value;
      $("#sv").textContent = S.temp + "°C";
      drawScene();
      if (S.temp > 65 && o <= 65)
        bad(
          "Suhu " + S.temp + "°C melewati titik didih metanol (64,7°C)!",
        );
    };
    $("#pl2").onclick = playRx;
    $("#ps").onclick = () => {
      S.play = 0;
      say("Reaksi dijeda.");
    };
  }
  $("#st2").innerHTML =
    "Status: <b>" +
    (S.st == 9
      ? "Kerjakan 10 soal kuis"
      : all
        ? "Misi tahap ini lengkap — siap refleksi & lanjut"
        : "Selesaikan seluruh langkah pada meja kerja") +
    "</b>";
  const f = $("#fin");
  f.textContent =
    all && S.st < 9
      ? "Refleksi & Lanjut Tahap " + (S.st + 1) + " ▸"
      : "Selesaikan Misi Tahap Ini";
  f.disabled = !(all && S.st < 9);
  f.style.display = S.st == 9 ? "none" : "";
  drawScene();
  if (S.st == 9) quiz();
  else tabs();
}
function tabs() {
  document
    .querySelectorAll(".tabs button")
    .forEach((b) => (b.className = b.dataset.t == S.tab ? "a" : ""));
  document.querySelector("[data-t=l]").textContent =
    "📋 Log (" + S.log.length + ")";
  let h = "";
  const g = SG()[S.st];
  if (S.tab == "m") h = pn(g);
  else if (S.tab == "i") {
    const k = S.sel,
      i = IT[k];
    h = `<span class="tag">${i[2].toUpperCase()}</span><h3>${i[0]} ${nm(k)}</h3><b>Fungsi & Karakteristik:</b><p>${i[3]}</p>${sp(k) ? `<p class="eq"><b>Takaran:</b> ${sp(k)}</p>` : ""}<div class="eq"><b>⚠ Petunjuk Keselamatan (K3):</b> ${i[4]}</div>`;
  } else
    h = `<h3>Log (${S.log.length})</h3><div class="log">${S.log.map((l) => `<div>${l}</div>`).join("") || '<span class="mu">Belum ada aktivitas.</span>'}</div>`;
  $("#tp").innerHTML = h;
}
document.querySelectorAll(".tabs button").forEach(
  (b) =>
    (b.onclick = () => {
      S.tab = b.dataset.t;
      tabs();
    }),
);
const bn = $("#bench");
bn.ondragover = (e) => {
  e.preventDefault();
  bn.classList.add("over");
};
bn.ondragleave = () => bn.classList.remove("over");
bn.ondrop = (e) => {
  e.preventDefault();
  bn.classList.remove("over");
  const k = e.dataTransfer.getData("text");
  if (k) useItem(k);
};
const D = $("#dlg");
function modal(h) {
  D.innerHTML = h;
  if (!D.open) D.showModal();
}
function k3() {
  const A = [
    ["Jas lab", "🥼"],
    ["Kacamata pelindung", "🥽"],
    ["Sarung tangan", "🧤"],
  ];
  modal(
    `<h3>🛡️ Keselamatan Kerja Laboratorium (K3)</h3><p class="mu"><b>Metanol:</b> mudah terbakar, beracun. <b>KOH:</b> basa kuat korosif. <b>H₂SO₄:</b> asam kuat sangat korosif.</p><div class="k3w"><div class="k3fig"><svg viewBox="0 0 200 300">${personG()}</svg></div><div class="k3b2"><p>Klik untuk memakai APD:</p>` +
      A.map(
        (a, i) =>
          `<button class="opt ${S.apd.has(i) ? "s" : ""}" data-p="${i}">${a[1]} ${a[0]} ${S.apd.has(i) ? "✓" : ""}</button>`,
      ).join("") +
      `<button class="opt ${S.hood ? "s" : ""}" data-h="1">💨 Lemari asam (fume hood): ${S.hood ? "ON" : "OFF"}</button></div></div><p style="text-align:right"><button class="p" id="x">Selesai &amp; kembali ke lab</button></p>`,
  );
  D.querySelectorAll("[data-p]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = +b.dataset.p;
        S.apd.has(i) ? S.apd.delete(i) : S.apd.add(i);
        k3();
      }),
  );
  D.querySelector("[data-h]").onclick = () => {
    S.hood = !S.hood;
    k3();
  };
  $("#x").onclick = () => {
    D.close();
    if (S.apd.size == 3) log("APD lengkap");
    render();
  };
}
function mcq(title, r, cb, btn) {
  const o = sh(r.slice(1));
  let pick = -1;
  modal(
    `<h3>${title}</h3><p>${r[0]}</p>` +
      o
        .map(
          (x, i) => `<button class="opt" data-o="${i}">${x[0]}</button>`,
        )
        .join("") +
      `<p style="text-align:right"><button class="p" id="ck" disabled>${btn}</button></p>`,
  );
  D.querySelectorAll("[data-o]").forEach(
    (b) =>
      (b.onclick = () => {
        pick = +b.dataset.o;
        D.querySelectorAll(".opt").forEach((x) =>
          x.classList.remove("s"),
        );
        b.classList.add("s");
        $("#ck").disabled = false;
      }),
  );
  $("#ck").onclick = () => {
    const ok = o[pick][1];
    D.querySelectorAll("[data-o]").forEach((b, i) => {
      b.disabled = true;
      if (o[i][1]) b.classList.add("ok");
      else if (i == pick) b.classList.add("no");
    });
    $("#ck").textContent = "Lanjut ▸";
    $("#ck").onclick = () => {
      D.close();
      cb(ok);
    };
  };
}
function refl() {
  mcq(
    "Pertanyaan Refleksi",
    typeof RF[S.st] == "function" ? RF[S.st]() : RF[S.st],
    (ok) => {
      if (!ok) {
        S.sc = Math.max(0, S.sc - 3);
        log("Refleksi keliru (−3)");
      }
      S.st++;
      enter();
      S.tab = "m";
      if (S.st == 9) {
        S.q = 0;
        S.qa = 0;
        S.qs = QZ.map((q) => sh(q.slice(1)).concat([q[0]]));
      }
      render();
    },
    "Periksa Jawaban",
  );
}
function quiz() {
  $("#fl").innerHTML = "";
  $("#pl").innerHTML =
    `<span class="pill">Soal ${S.q + 1} dari 10</span>`;
  $("#tc").innerHTML = "";
  const q = S.qs[S.q];
  $("#tc").innerHTML =
    `<div style="width:100%;text-align:left"><p><b>${q[4]}</b></p>` +
    q
      .slice(0, 4)
      .map((o, i) => `<button class="opt" data-q="${i}">${o[0]}</button>`)
      .join("") +
    "</div>";
  document.querySelectorAll("[data-q]").forEach(
    (b) =>
      (b.onclick = () => {
        const ok = q[+b.dataset.q][1];
        if (ok) S.qa++;
        S.q++;
        if (S.q == 10) finish();
        else render();
      }),
  );
  tabs();
}
function finish() {
  const qn = S.qa * 10,
    fin = Math.round(S.sc * 0.6 + qn * 0.4),
    pr = fin >= 90 ? "Sangat Baik" : fin >= 75 ? "Baik" : "Cukup";
  const rec = {
    t: new Date().toLocaleString("id-ID"),
    n: S.u.n,
    i: S.u.i,
    r: S.u.r,
    f: S.ffa || "-",
    p: S.sc,
    q: qn,
    a: fin,
  };
  save(rec);
  S.final = rec;
  modal(
    `<div style="text-align:center"><div class="logo">🏆</div><h2>Praktikum Selesai!</h2><p class="mu">${S.u.n} · NIS ${S.u.i} · ${S.u.r}</p><div class="big">${fin}</div><p>Predikat: <b>${pr}</b></p><p class="mu">Skor praktikum ${S.sc} · Nilai kuis ${qn}</p><p class="eq" style="text-align:left"><b>Neraca bahan:</b> minyak ${fm(S.vol)} mL · metanol terpakai ${fm(S.fl.met)} g · KOH ${fm(S.fl.koh)} g · gliserol dibuang ≈ ${fm(S.fl.gly)} mL · biodiesel ≈ ${fm(S.vol * 0.9)} mL</p><button id="r1">📊 Lihat rekap</button> <button class="p" id="r2">Selesai</button></div>`,
  );
  $("#r1").onclick = recap;
  $("#r2").onclick = () => D.close();
}
function load() {
  try {
    return JSON.parse(localStorage.getItem("bd_rec") || "[]");
  } catch (e) {
    return [];
  }
}
function save(r) {
  const a = load();
  a.push(r);
  try {
    localStorage.setItem("bd_rec", JSON.stringify(a));
  } catch (e) {}
  window._m = a;
}
function recap() {
  let a = load();
  if (!a.length && window._m) a = window._m;
  modal(
    `<h3>📊 Rekap Siswa (${a.length})</h3><table id="tb"><tr><th>No</th><th>Waktu</th><th>Nama</th><th>NIS</th><th>Rombel</th><th>FFA</th><th>Praktikum</th><th>Kuis</th><th>Akhir</th></tr>${a.map((r, i) => `<tr><td>${i + 1}</td><td>${r.t}</td><td>${r.n}</td><td>${r.i}</td><td>${r.r}</td><td>${r.f}</td><td>${r.p}</td><td>${r.q}</td><td>${r.a}</td></tr>`).join("") || '<tr><td colspan="9">Belum ada data.</td></tr>'}</table><p class="mu">Data tersimpan di peramban perangkat ini.</p><p style="text-align:right"><button id="cp">📋 Salin tabel</button> <button class="p" id="x">Tutup</button></p>`,
  );
  $("#x").onclick = () => D.close();
  $("#cp").onclick = () => {
    const t = [...document.querySelectorAll("#tb tr")]
      .map((r) => [...r.children].map((c) => c.textContent).join("\t"))
      .join("\n");
    try {
      navigator.clipboard.writeText(t);
      $("#cp").textContent = "Tersalin ✓";
    } catch (e) {
      $("#cp").textContent = "Gagal menyalin";
    }
  };
}
function guide() {
  modal(
    `<h3>📖 Panduan Lab Maya</h3><p><b>1. Interaksi dua arah:</b> seret alat dari rak ke meja, atau klik tombol Lakukan di panel misi.</p><p><b>2. Deteksi kesalahan:</b> suhu &gt;65°C, urutan keliru, atau APD belum lengkap akan mengurangi skor.</p><p><b>3. Dua jalur FFA:</b> FFA rendah langsung transesterifikasi; FFA tinggi perlu esterifikasi asam H₂SO₄ lebih dulu.</p><p><b>4. Refleksi &amp; kuis:</b> tiap tahap ada pertanyaan refleksi, lalu 10 soal kuis di Tahap 6.</p><p style="text-align:right"><button class="p" id="x">Mengerti</button></p>`,
  );
  $("#x").onclick = () => D.close();
}
$("#go").onclick = () => {
  const n = $("#nm").value.trim(),
    i = $("#ni").value.trim(),
    r = $("#rb").value.trim();
  if (!n || !i || !r) {
    $("#le").textContent = "Nama, NIS, dan Rombel wajib diisi.";
    return;
  }
  S.u = { n, i, r };
  $("#login").classList.add("hide");
  $("#app").classList.remove("hide");
  $("#who").textContent = `${n} · NIS ${i} · ${r}`;
  log("Login: " + n);
  say(
    "Selamat datang! Mulai dengan APD, lemari asam, lalu pilih jalur FFA.",
  );
  render();
};
$("#rc0").onclick = (e) => {
  e.preventDefault();
  recap();
};
$("#brc").onclick = recap;
$("#bk3").onclick = k3;
$("#bapd").onclick = k3;
$("#bhd").onclick = () => {
  S.hood = !S.hood;
  log("Lemari asam " + (S.hood ? "ON" : "OFF"));
  render();
};
$("#fin").onclick = refl;
$("#rst").onclick = () => {
  SG()[S.st].steps.forEach((x) => {
    delete S.done[x.id];
  });
  S.rx[S.st] = 0;
  enter();
  say("Tahap direset.");
  render();
};
$("#bgd").onclick = guide;
$("#bmf").onclick = () => $("#manfaat").scrollIntoView();

/* AUDIO LAB MAYA — musik latar + efek suara (soundboard)
   Semua suara dibuat langsung di browser dengan Web Audio API:
   tanpa file audio, tanpa hak cipta, bisa diatur on/off dan volumenya. */
const { Music, Sfx } = (() => {
  const KEY = "bd_audio";
  const cfg = { mOn: true, sOn: true, mv: 0.7, sv: 0.8 };
  try {
    Object.assign(cfg, JSON.parse(localStorage.getItem(KEY) || "{}"));
  } catch (e) {}
  const saveCfg = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cfg));
    } catch (e) {}
  };

  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx, mBus, sBus, noiseBuf;

  function ensure() {
    if (!AC) return false;
    if (!ctx) {
      ctx = new AC();
      mBus = ctx.createGain();
      sBus = ctx.createGain();
      const comp = ctx.createDynamicsCompressor();
      mBus.connect(comp);
      sBus.connect(comp);
      comp.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      applyVol();
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  }

  function applyVol() {
    if (!ctx) return;
    const t = ctx.currentTime;
    mBus.gain.setTargetAtTime(cfg.mOn ? cfg.mv * 0.7 : 0, t, 0.05);
    sBus.gain.setTargetAtTime(cfg.sOn ? cfg.sv : 0, t, 0.02);
  }

  /* ---------- pembangun suara dasar ---------- */
  // nada: o(waktu, jenis, frekuensi, durasi, volume, {f1: frekuensi akhir, cut: lowpass, bus})
  function o(t, type, f, dur, vol, x = {}) {
    const osc = ctx.createOscillator(),
      g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, t);
    if (x.f1) osc.frequency.exponentialRampToValueAtTime(x.f1, t + dur);
    let out = osc;
    if (x.cut) {
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = x.cut;
      osc.connect(lp);
      out = lp;
    }
    out.connect(g);
    g.connect(x.bus || sBus);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.01, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }
  // derau (air, serbuk, kertas, desis)
  function n(t, x = {}) {
    const { dur = 0.1, type = "bandpass", f = 1000, f1, q = 1, vol = 0.2 } = x;
    const s = ctx.createBufferSource(),
      fl = ctx.createBiquadFilter(),
      g = ctx.createGain();
    s.buffer = noiseBuf;
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    if (f1) fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    fl.Q.value = q;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl);
    fl.connect(g);
    g.connect(x.bus || sBus);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.02);
  }
  const blub = (t, vol = 0.1) => {
    const f = 350 + Math.random() * 250;
    o(t, "sine", f, 0.09, vol, { f1: f * 1.8 });
  };

  /* ================= MUSIK LATAR ================= */
  const BPM = 108,
    STEP = 60 / BPM / 2,
    LOOK = 0.25;
  const ROOT = [48, 45, 41, 43]; // C - Am - F - G
  const CHORD = [
    [60, 64, 67],
    [57, 60, 64],
    [57, 60, 65],
    [59, 62, 67],
  ];
  const _ = null;
  const MEL = [
    [76, 79, 76, 72, 74, 76, 79, _],
    [81, 79, 76, 72, 76, 79, 81, _],
    [77, 76, 72, 69, 72, 76, 77, _],
    [79, 77, 74, 71, 74, 77, 79, _],
    [76, 79, 84, 79, 76, 72, 76, _],
    [81, 84, 81, 79, 76, 79, 81, _],
    [77, 81, 77, 76, 72, 74, 76, 77],
    [79, _, 74, _, 71, 74, 79, _],
  ];
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  let step = 0,
    next = 0,
    timer = null;

  function schedule(i, t) {
    const bar = Math.floor(i / 8) % 8,
      s = i % 8,
      c = bar % 4,
      B = { bus: mBus };
    const m = MEL[bar][s];
    if (m) o(t, "square", hz(m), STEP * 0.9, 0.055, { cut: 2600, ...B });
    if (s === 0 || s === 3 || s === 6)
      o(t, "triangle", hz(ROOT[c]), STEP * 1.6, 0.2, B);
    if (s === 4) o(t, "triangle", hz(ROOT[c] + 7), STEP * 1.6, 0.16, B);
    if (s % 2 === 0)
      o(t, "triangle", hz(CHORD[c][(s / 2) % 3] + 12), STEP * 1.2, 0.06, B);
    if (s === 0 || s === 4) o(t, "sine", 140, 0.15, 0.35, { f1: 45, ...B });
    if (s % 2 === 1)
      n(t, { dur: 0.05, type: "highpass", f: 7000, vol: 0.05, bus: mBus });
    if (s === 7 && (bar === 3 || bar === 7))
      o(t, "sine", 500, 0.12, 0.12, { f1: 1100, ...B });
  }
  function tick() {
    while (next < ctx.currentTime + LOOK) {
      schedule(step, next);
      next += STEP;
      step = (step + 1) % 64;
    }
  }
  function startMusic() {
    if (!ensure() || timer) return;
    next = ctx.currentTime + 0.1;
    timer = setInterval(tick, 50);
  }
  function stopMusic() {
    clearInterval(timer);
    timer = null;
  }

  /* ================= EFEK SUARA (SOUNDBOARD) ================= */
  const FX = {
    tick: (t) => o(t, "triangle", 1300, 0.04, 0.12, { f1: 900 }),
    pick: (t) => o(t, "sine", 420, 0.08, 0.15, { f1: 640 }),
    open: (t) => {
      o(t, "sine", 520, 0.1, 0.14);
      o(t + 0.07, "sine", 780, 0.14, 0.14);
    },
    select: (t) => o(t, "sine", 680, 0.06, 0.14),
    wear: (t) => {
      n(t, { dur: 0.18, f: 700, f1: 2600, q: 1.5, vol: 0.25 });
      o(t + 0.15, "triangle", 1000, 0.05, 0.1);
    },
    fan: (t) => {
      n(t, { dur: 0.6, type: "lowpass", f: 300, f1: 900, vol: 0.3 });
      o(t, "sine", 110, 0.5, 0.1, { f1: 160 });
    },
    pour: (t) => {
      n(t, { dur: 0.7, f: 900, f1: 500, q: 2, vol: 0.28 });
      for (let i = 0; i < 5; i++) blub(t + 0.1 + i * 0.13, 0.09);
    },
    powder: (t) => {
      for (let i = 0; i < 4; i++)
        n(t + i * 0.07, { dur: 0.08, type: "highpass", f: 3500, vol: 0.18 });
      o(t + 0.28, "triangle", 700, 0.04, 0.08);
    },
    glass: (t) => {
      o(t, "sine", 2350, 0.3, 0.12);
      o(t, "sine", 3520, 0.2, 0.07);
      o(t + 0.01, "triangle", 1400, 0.1, 0.06);
    },
    paper: (t) => {
      for (let i = 0; i < 4; i++)
        n(t + i * 0.05, { dur: 0.06, f: 3500, q: 0.8, vol: 0.2 });
    },
    heat: (t) => {
      o(t, "square", 110, 0.05, 0.1);
      n(t + 0.03, { dur: 0.6, type: "highpass", f: 4500, vol: 0.12 });
      o(t + 0.05, "sine", 130, 0.5, 0.1, { f1: 210 });
    },
    magnet: (t) => {
      o(t, "triangle", 2000, 0.06, 0.1);
      o(t + 0.03, "sawtooth", 220, 0.5, 0.05, { f1: 420, cut: 900 });
    },
    ping: (t) => {
      o(t, "sine", 1568, 0.35, 0.16);
      o(t, "sine", 3136, 0.2, 0.05);
    },
    clack: (t) => {
      o(t, "square", 160, 0.04, 0.12, { cut: 1200 });
      o(t + 0.09, "square", 130, 0.05, 0.12, { cut: 1200 });
    },
    pump: (t) => {
      for (let i = 0; i < 4; i++)
        o(t + i * 0.1, "sawtooth", 95, 0.08, 0.1, { cut: 400 });
    },
    ok: (t) => {
      o(t, "sine", 660, 0.1, 0.15);
      o(t + 0.09, "sine", 880, 0.16, 0.15);
    },
    error: (t) => {
      o(t, "sawtooth", 200, 0.16, 0.15, { f1: 140, cut: 1500 });
      o(t + 0.18, "sawtooth", 160, 0.22, 0.15, { f1: 100, cut: 1500 });
    },
    start: (t) => {
      o(t, "triangle", 300, 0.5, 0.15, { f1: 900 });
      blub(t + 0.4, 0.12);
    },
    bubble: (t) => blub(t, 0.07),
    stage: (t) =>
      [523, 659, 784, 1047].forEach((f, i) =>
        o(t + i * 0.09, "triangle", f, 0.25, 0.14),
      ),
    right: (t) => {
      o(t, "sine", 784, 0.12, 0.16);
      o(t + 0.1, "sine", 1047, 0.3, 0.16);
      o(t + 0.1, "sine", 2093, 0.2, 0.04);
    },
    wrong: (t) => o(t, "sawtooth", 220, 0.4, 0.14, { f1: 110, cut: 900 }),
    fanfare: (t) => {
      [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
        o(t + i * 0.12, "square", f, 0.22, 0.09, { cut: 3000 }),
      );
      [523, 659, 784, 1047].forEach((f) =>
        o(t + 0.9, "triangle", f, 0.8, 0.1),
      );
    },
  };
  // alat di rak → bunyi yang cocok
  const ITEM = {
    min: "pour", met: "pour", aq: "pour", as: "pour", mk: "pour",
    koh: "powder",
    bk: "glass", gu: "glass", lb: "glass", cp: "glass", ck: "glass",
    ks: "paper", hot: "heat", bm: "magnet", tm: "ping",
    kr: "clack", sl: "clack", pm: "pump",
  };

  const Sfx = {
    play(name) {
      if (!cfg.sOn || !FX[name] || !ensure()) return;
      try {
        FX[name](ctx.currentTime + 0.005);
      } catch (e) {}
    },
    // langkah praktikum berhasil: bunyi sesuai alat; bila tahap tuntas, tambah dentingan
    item(k, stageDone) {
      Sfx.play(ITEM[k] || "ok");
      if (stageDone) setTimeout(() => Sfx.play("stage"), 550);
    },
  };

  const Music = {
    play: () => cfg.mOn && startMusic(),
    stop: stopMusic,
  };

  /* ================= PANEL PENGATURAN ================= */
  const $a = (id) => document.getElementById(id);
  const fab = $a("aud-btn"),
    panel = $a("aud-panel");

  function ui() {
    $a("mu-t").textContent = (cfg.mOn ? "🔊" : "🔇") + " Musik: " + (cfg.mOn ? "ON" : "OFF");
    $a("sf-t").textContent = (cfg.sOn ? "🔔" : "🔕") + " Efek: " + (cfg.sOn ? "ON" : "OFF");
    $a("mu-v").value = Math.round(cfg.mv * 100);
    $a("sf-v").value = Math.round(cfg.sv * 100);
    $a("mu-p").textContent = Math.round(cfg.mv * 100) + "%";
    $a("sf-p").textContent = Math.round(cfg.sv * 100) + "%";
    fab.textContent = cfg.mOn || cfg.sOn ? "🎧" : "🔇";
  }
  function togglePanel(open) {
    const show = open ?? panel.classList.contains("hide");
    panel.classList.toggle("hide", !show);
    fab.setAttribute("aria-expanded", show);
  }

  if (fab && panel) {
    fab.addEventListener("click", () => togglePanel());
    document.addEventListener("click", (e) => {
      if (!panel.classList.contains("hide") && !e.target.closest("#aud"))
        togglePanel(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") togglePanel(false);
    });

    $a("mu-t").addEventListener("click", () => {
      cfg.mOn = !cfg.mOn;
      saveCfg();
      ensure();
      applyVol();
      cfg.mOn ? startMusic() : stopMusic();
      ui();
      Sfx.play("tick");
    });
    $a("sf-t").addEventListener("click", () => {
      cfg.sOn = !cfg.sOn;
      saveCfg();
      ensure();
      applyVol();
      ui();
      Sfx.play("ok");
    });
    $a("mu-v").addEventListener("input", (e) => {
      cfg.mv = e.target.value / 100;
      ensure();
      applyVol();
      if (cfg.mOn && cfg.mv > 0) startMusic();
      ui();
    });
    $a("sf-v").addEventListener("input", (e) => {
      cfg.sv = e.target.value / 100;
      ensure();
      applyVol();
      ui();
    });
    // simpan & beri contoh bunyi setelah slider dilepas
    $a("mu-v").addEventListener("change", saveCfg);
    $a("sf-v").addEventListener("change", () => {
      saveCfg();
      Sfx.play("ok");
    });
    panel.querySelectorAll("[data-sfx]").forEach((b) =>
      b.addEventListener("click", () => Sfx.play(b.dataset.sfx)),
    );
    ui();
  }

  /* ================= PEMICU OTOMATIS ================= */
  // Bunyi klik umum untuk tombol (yang punya bunyi khusus dilewati)
  document.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest && e.target.closest("button");
      if (!b || b.closest("#aud")) return;
      if (b.matches("[data-a],[data-q],#ck,#pl2,#go")) return;
      if (b.matches("[data-p]")) return Sfx.play("wear");
      if (b.matches("[data-h],#bhd")) return Sfx.play("fan");
      if (b.matches("[data-o]")) return Sfx.play("select");
      if (b.matches("#bk3,#bapd,#bgd,#brc,#fin,#bmf")) return Sfx.play("open");
      Sfx.play("tick");
    },
    true,
  );
  document.addEventListener("dragstart", (e) => {
    if (e.target.closest && e.target.closest(".it")) Sfx.play("pick");
  });

  // Browser memblokir suara otomatis → musik mulai setelah berhasil login
  const go = $a("go");
  if (go)
    go.addEventListener("click", () =>
      setTimeout(() => {
        const app = $a("app");
        if (app && !app.classList.contains("hide")) {
          Sfx.play("stage");
          Music.play();
        } else Sfx.play("error");
      }, 0),
    );

  document.addEventListener("visibilitychange", () => {
    if (!ctx || !timer) return;
    document.hidden ? ctx.suspend() : ctx.resume();
  });

  return { Music, Sfx };
})();