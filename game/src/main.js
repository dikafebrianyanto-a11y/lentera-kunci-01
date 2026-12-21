// Lentera Kunci — kampanye escape room 6 ruangan.
// Tiap ruangan punya 3 kunci di pintu: kunci benda (temukan alatnya di ruangan),
// kunci kode (baca hitungan titik pada lambang petunjuk), dan kunci tuas
// (tekan tuas berwarna sesuai urutan petunjuk). Di antara ruangan ada toko
// upgrade; lentera adalah timer — kalau padam, ruangan diulang.
'use strict';

/* ============================== data ruangan ============================== */

const LEVER_COLORS = [
  { id: 'merah',  name: 'Merah',  hex: '#e5484d' },
  { id: 'kuning', name: 'Kuning', hex: '#f2b544' },
  { id: 'hijau',  name: 'Hijau',  hex: '#46a758' },
  { id: 'biru',   name: 'Biru',   hex: '#3e8ef7' },
  { id: 'ungu',   name: 'Ungu',   hex: '#9b7bff' },
];
const leverById = (id) => LEVER_COLORS.find((c) => c.id === id);

// find: 'item' | 'prep' | 'code' | 'seq' | 'coins' | 'flavor'
const ROOMS = [
  {
    id: 'pustaka', name: 'Perpustakaan Senja', icon: '📚', prop: 'books',
    wall: ['#3a2a52', '#241a38'], floor: '#4a3220', accent: '#f2b544',
    goal: 'Pintu kayu ek terkunci tiga lapis. Bau kertas tua dan lilin.',
    item: { name: 'Kunci Kuningan', icon: '🗝️', use: 'Kunci kuningannya pas di lubang pertama. Klik!' },
    prep: null,
    symbols: ['🌙', '⭐', '🕯️', '🦉'], seqLen: 4, baseTime: 190,
    spots: [
      { x: 14, y: 34, icon: '📚', label: 'Rak buku', find: 'code',
        text: 'Di punggung empat buku ada lambang berurutan, masing-masing bertitik.' },
      { x: 30, y: 62, icon: '🪑', label: 'Kursi baca', find: 'coins', coins: 14,
        text: 'Di bawah bantal kursi: koin-koin receh peninggalan pembaca.' },
      { x: 46, y: 30, icon: '🖼️', label: 'Lukisan', find: 'seq',
        text: 'Di balik lukisan: pita warna ditempel berurutan. Itu urutan tuasnya!' },
      { x: 58, y: 70, icon: '🧰', label: 'Kotak kayu', find: 'flavor',
        text: 'Isinya kapur, penghapus, dan catatan: “jangan percaya rak ketiga.”' },
      { x: 22, y: 82, icon: '🧺', label: 'Keranjang', find: 'item',
        text: 'Di dasar keranjang, di bawah syal rajut: sebuah kunci kuningan!' },
      { x: 52, y: 48, icon: '🕰️', label: 'Jam dinding', find: 'coins', coins: 10,
        text: 'Bandul jam menyapu koin yang terselip di casing-nya.' },
      { x: 8,  y: 66, icon: '🪴', label: 'Tanaman', find: 'flavor',
        text: 'Tanaman ini disiram terakhir kali… entah kapan. Daunnya tetap hijau.' },
    ],
  },
  {
    id: 'kereta', name: 'Dapur Kereta Malam', icon: '🚂', prop: 'kitchen',
    wall: ['#173a3a', '#0f2a2c'], floor: '#3d2c1c', accent: '#39d0c4',
    goal: 'Kereta melaju menembus malam. Pintu gerbong berikutnya terkunci rapat.',
    item: { name: 'Engkol Besi', icon: '⚙️', use: 'Engkol dipasang dan diputar. Mekanisme pintu bergerak!' },
    prep: { name: 'Minyak Pelumas', icon: '🛢️', use: 'Engkol berkarat harus dilumasi dulu sebelum bisa diputar.' },
    symbols: ['🍵', '🔔', '🍋', '🚂'], seqLen: 4, baseTime: 185,
    spots: [
      { x: 12, y: 40, icon: '🍳', label: 'Kompor', find: 'flavor',
        text: 'Panci masih hangat. Sup tomat, sepertinya. Fokus, fokus.' },
      { x: 28, y: 28, icon: '🧂', label: 'Rak bumbu', find: 'code',
        text: 'Empat toples bumbu berlabel lambang, tiap label bertitik sejumlah isinya.' },
      { x: 44, y: 66, icon: '🧊', label: 'Kotak es', find: 'coins', coins: 16,
        text: 'Di antara balok es: kantong koin yang membeku. Cairkan, ambil.' },
      { x: 58, y: 36, icon: '🪟', label: 'Jendela', find: 'seq',
        text: 'Di embun jendela ada coretan urutan warna — ditulis dari luar?!' },
      { x: 20, y: 78, icon: '🗄️', label: 'Laci bawah', find: 'item',
        text: 'Engkol besi berkarat tergeletak di laci. Berat, tapi utuh.' },
      { x: 50, y: 84, icon: '🧹', label: 'Sudut gerbong', find: 'prep',
        text: 'Botol minyak pelumas di samping sapu. Pasangan engkol berkarat.' },
      { x: 62, y: 60, icon: '☕', label: 'Meja saji', find: 'coins', coins: 9,
        text: 'Tips dari penumpang meja saji. Rezeki anak kabur.' },
    ],
  },
  {
    id: 'bintang', name: 'Observatorium Bukit', icon: '🔭', prop: 'stars',
    wall: ['#1b2350', '#10163a'], floor: '#2c2a44', accent: '#9b7bff',
    goal: 'Kubah teleskop tertutup, pintu baja terkunci. Bintang-bintang menonton.',
    item: { name: 'Roda Gigi Perak', icon: '⚙️', use: 'Roda gigi perak masuk ke slotnya. Kubah berderit membuka jalan!' },
    prep: null,
    symbols: ['☄️', '🪐', '🌠', '🔭'], seqLen: 5, baseTime: 180,
    spots: [
      { x: 16, y: 30, icon: '🔭', label: 'Teleskop', find: 'code',
        text: 'Di lensa teleskop terpantul empat lambang rasi, bertitik seperti bintang.' },
      { x: 34, y: 58, icon: '📐', label: 'Meja peta', find: 'seq',
        text: 'Peta bintang ditandai garis warna berurutan dari rasi ke rasi.' },
      { x: 50, y: 34, icon: '🌐', label: 'Globe langit', find: 'coins', coins: 15,
        text: 'Globe-nya berongga. Di dalamnya koin untuk dana riset — pinjam dulu.' },
      { x: 60, y: 72, icon: '🧳', label: 'Koper alat', find: 'item',
        text: 'Roda gigi perak, dibungkus kain beludru. Ini yang hilang dari mekanisme.' },
      { x: 24, y: 80, icon: '🪜', label: 'Tangga kubah', find: 'flavor',
        text: 'Anak tangga ketiga berderit paling keras. Catatan untuk nanti.' },
      { x: 44, y: 82, icon: '☕', label: 'Cangkir kopi', find: 'coins', coins: 8,
        text: 'Di bawah tatakan cangkir: koin. Astronom memang pelupa.' },
      { x: 8,  y: 58, icon: '📡', label: 'Antena', find: 'flavor',
        text: 'Antena menangkap dengung jauh. Bukan sinyal bantuan, sayangnya.' },
    ],
  },
  {
    id: 'jam', name: 'Bengkel Jam Tua', icon: '🕰️', prop: 'gears',
    wall: ['#40260f', '#2a1808'], floor: '#38240f', accent: '#ff9d5c',
    goal: 'Seribu jam berdetak tidak serempak. Pintu bengkel terkunci dari dalam.',
    item: { name: 'Kunci Putar Raksasa', icon: '🔑', use: 'Kunci putar raksasa memutar mekanisme utama. Berhasil!' },
    prep: { name: 'Per Pegas Cadangan', icon: '🌀', use: 'Mekanismenya kehilangan pegas. Pasang pegas cadangan dulu.' },
    symbols: ['⏰', '🕯️', '🔔', '⚙️'], seqLen: 5, baseTime: 175,
    spots: [
      { x: 14, y: 36, icon: '🕰️', label: 'Jam kakek', find: 'seq',
        text: 'Bandul jam kakek dicat warna bergantian — urutannya jelas terlihat.' },
      { x: 30, y: 66, icon: '🧰', label: 'Kotak perkakas', find: 'prep',
        text: 'Per pegas cadangan, masih berminyak dan lentur.' },
      { x: 46, y: 28, icon: '🖼️', label: 'Foto bengkel', find: 'coins', coins: 13,
        text: 'Di balik bingkai foto: uang kertas lama dan beberapa koin.' },
      { x: 58, y: 56, icon: '⚙️', label: 'Mesin bubut', find: 'flavor',
        text: 'Mesin bubut masih berputar pelan. Jangan sentuh, jangan sentuh.' },
      { x: 20, y: 84, icon: '🪣', label: 'Ember roda gigi', find: 'item',
        text: 'Di dasar ember: kunci putar raksasa, sebesar telapak tangan!' },
      { x: 52, y: 80, icon: '🗄️', label: 'Laci arsip', find: 'code',
        text: 'Kartu servis empat jam: tiap kartu berlambang dan bertitik.' },
      { x: 64, y: 30, icon: '🔔', label: 'Lonceng kecil', find: 'coins', coins: 11,
        text: 'Loncengnya berbunyi… dan menjatuhkan koin dari dalamnya.' },
    ],
  },
  {
    id: 'kaca', name: 'Rumah Kaca Hujan', icon: '🌿', prop: 'plants',
    wall: ['#14351f', '#0c2415'], floor: '#2e3a22', accent: '#5ee08a',
    goal: 'Hujan menghantam atap kaca. Pintu taman terkunci, tanaman merambat menutupinya.',
    item: { name: 'Gunting Kebun', icon: '✂️', use: 'Rambatan dipotong satu-satu. Pintu akhirnya bisa bergerak!' },
    prep: null,
    symbols: ['🌸', '🍄', '🦋', '🌧️'], seqLen: 5, baseTime: 170,
    spots: [
      { x: 12, y: 44, icon: '🌵', label: 'Kaktus besar', find: 'coins', coins: 12,
        text: 'Di pot kaktus: koin-koin yang jatuh dari saku pengunjung.' },
      { x: 28, y: 26, icon: '🦋', label: 'Kupu-kupu', find: 'seq',
        text: 'Kupu-kupu hinggap berurutan di bunga berwarna. Urutan tuas, jelas.' },
      { x: 44, y: 62, icon: '🪴', label: 'Pot anggrek', find: 'code',
        text: 'Label empat pot anggrek berlambang, titiknya menunjukkan hitungan.' },
      { x: 58, y: 38, icon: '💧', label: 'Keran air', find: 'flavor',
        text: 'Keran menetes mengikuti irama hujan. Hampir seperti musik.' },
      { x: 22, y: 80, icon: '🧺', label: 'Keranjang panen', find: 'item',
        text: 'Gunting kebun tersembunyi di bawah daun-daun kering!' },
      { x: 52, y: 84, icon: '🍄', label: 'Jamur bercahaya', find: 'coins', coins: 17,
        text: 'Jamur bercahaya menerangi koin-koin di tanah lembap.' },
      { x: 64, y: 66, icon: '🐌', label: 'Siput', find: 'flavor',
        text: 'Siput ini sudah setengah jalan keluar. Ia lebih bebas darimu.' },
    ],
  },
  {
    id: 'menara', name: 'Menara Lonceng Terakhir', icon: '🔔', prop: 'vault',
    wall: ['#33172e', '#1f0f1e'], floor: '#33241f', accent: '#ff6b81',
    goal: 'Lonceng terakhir akan berdentang tengah malam. Pintu menara adalah satu-satunya jalan turun.',
    item: { name: 'Kunci Lonceng Emas', icon: '🔔', use: 'Kunci lonceng emas berputar sambil berdenting pelan. Terbuka!' },
    prep: { name: 'Tali Lonceng', icon: '🪢', use: 'Mekanisme lonceng butuh talinya terpasang sebelum kunci diputar.' },
    symbols: ['🌕', '🦇', '🕯️', '🔔'], seqLen: 6, baseTime: 180,
    spots: [
      { x: 14, y: 32, icon: '🦇', label: 'Kelelawar', find: 'flavor',
        text: 'Kelelawar menara menatapmu. Ia sudah bebas sejak lahir.' },
      { x: 30, y: 56, icon: '🪢', label: 'Gulungan tali', find: 'prep',
        text: 'Tali lonceng cadangan, kuat dan tidak lapuk.' },
      { x: 46, y: 26, icon: '🌕', label: 'Jendela bulan', find: 'code',
        text: 'Cahaya bulan menyorot empat ukiran lambang bertitik di kusen.' },
      { x: 58, y: 64, icon: '📦', label: 'Peti penjaga', find: 'item',
        text: 'Di peti penjaga menara: kunci lonceng emas di atas bantalan!' },
      { x: 20, y: 82, icon: '🕯️', label: 'Lilin-lilin', find: 'seq',
        text: 'Lilin menyala berurutan mengikuti warna apinya yang aneh.' },
      { x: 50, y: 84, icon: '🧱', label: 'Bata longgar', find: 'coins', coins: 22,
        text: 'Di balik bata longgar: simpanan koin penjaga menara.' },
      { x: 64, y: 34, icon: '🕸️', label: 'Sarang laba-laba', find: 'coins', coins: 10,
        text: 'Laba-laba menenun di sekitar koin yang tersangkut. Ambil hati-hati.' },
    ],
  },
];

const WARES = [
  { id: 'senter', icon: '🔦', name: 'Senter Petunjuk', max: 3, costs: [40, 70, 110],
    desc: 'Petunjuk (hint) makin murah: 15 → 10 → 6 → 3 koin per petunjuk.' },
  { id: 'jam', icon: '⏳', name: 'Jam Pasir Besar', max: 3, costs: [50, 85, 130],
    desc: 'Lentera menyala lebih lama: +30 detik di setiap ruangan per level.' },
  { id: 'magnet', icon: '🧲', name: 'Magnet Koin', max: 3, costs: [45, 80, 120],
    desc: 'Koin temuan di ruangan bertambah +50% per level.' },
  { id: 'peta', icon: '🗺️', name: 'Peta Ruangan', max: 1, costs: [60],
    desc: 'Semua benda yang bisa digeledah ditandai garis putus-putus emas.' },
  { id: 'teh', icon: '🍵', name: 'Teh Hangat', max: 1, costs: [55],
    desc: 'Waktu berhenti selama kamu membuka kunci kode atau tuas. Santai.' },
  { id: 'cadangan', icon: '🗝️', name: 'Kunci Cadangan', max: 3, costs: [35, 35, 35],
    desc: 'Barang sekali pakai: lewati kunci benda tanpa menemukan alatnya.' },
];

/* ============================== state ============================== */

const SAVE_KEY = 'lentera-kunci-v1';
const freshSave = () => ({
  coins: 30, score: 0, unlocked: 1, stars: {}, grades: {},
  upgrades: { senter: 0, jam: 0, magnet: 0, peta: 0, teh: 0 },
  spares: 0, sound: true, escapes: 0,
});
let S = freshSave();
try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) S = Object.assign(freshSave(), JSON.parse(raw));
} catch (e) { /* penyimpanan tidak tersedia: main tanpa simpan */ }
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} };

// sesi ruangan yang sedang berjalan (null = di layar peta/toko)
let run = null;
let timerId = null;
let modalOpen = false;
const shot = new URLSearchParams(location.search).get('shot');

const $ = (sel) => document.querySelector(sel);
const main = $('#main');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, Math.ceil(s)) % 60).padStart(2, '0')}`;

/* ============================== suara ============================== */

let audioCtx = null;
function beep(freq, dur = 0.09, type = 'sine', gain = 0.05) {
  if (!S.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + dur);
  } catch (e) { /* tanpa suara tidak apa-apa */ }
}
const sfx = {
  click: () => beep(620, 0.05, 'triangle', 0.03),
  find: () => { beep(880, 0.09); setTimeout(() => beep(1320, 0.12), 70); },
  coin: () => { beep(1560, 0.06, 'square', 0.025); setTimeout(() => beep(2090, 0.1, 'square', 0.025), 55); },
  bad: () => beep(170, 0.18, 'sawtooth', 0.04),
  unlock: () => { [523, 659, 784].forEach((f, i) => setTimeout(() => beep(f, 0.14), i * 85)); },
  win: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => beep(f, 0.22), i * 120)); },
};

function toast(html, ms = 3400) {
  const t = $('#toast'); if (!t) return;
  t.innerHTML = html; t.classList.add('show');
  clearTimeout(toast._id); toast._id = setTimeout(() => t.classList.remove('show'), ms);
  $('#status').textContent = t.textContent;
}
function hud() {
  $('#hudCoins').textContent = `🪙 ${S.coins}`;
  $('#hudScore').textContent = S.score.toLocaleString('id-ID');
  $('#soundBtn').textContent = S.sound ? '🔊' : '🔇';
}

/* ============================== lukisan ruangan (SVG) ============================== */

function propArt(room) {
  const a = room.accent;
  const books = Array.from({ length: 26 }, (_, i) => {
    const x = 46 + (i % 13) * 17, y = i < 13 ? 118 : 196, h = 52 + ((i * 37) % 22);
    const hues = ['#b5524a', '#3e7cb1', '#46a758', '#f2b544', '#9b7bff', '#e58bb1'];
    return `<rect x="${x}" y="${y + 74 - h}" width="13" height="${h}" rx="2" fill="${hues[i % 6]}" opacity=".92"/>`;
  }).join('');
  const stars = Array.from({ length: 46 }, (_, i) => {
    const x = (i * 173) % 800, y = (i * 97) % 300, r = 1 + (i % 3) * 0.7;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${0.35 + (i % 5) * 0.13}"/>`;
  }).join('');
  const gears = [[150, 150, 62], [268, 108, 42], [228, 226, 52], [96, 268, 38]].map(([cx, cy, r], gi) => {
    const teeth = Array.from({ length: 8 }, (_, i) => {
      const ang = (i * Math.PI) / 4 + gi * 0.4;
      return `<rect x="${cx + Math.cos(ang) * r - 7}" y="${cy + Math.sin(ang) * r - 7}" width="14" height="14" rx="3" fill="#8a6a3b" transform="rotate(${ang * 57.3} ${cx + Math.cos(ang) * r} ${cy + Math.sin(ang) * r})"/>`;
    }).join('');
    return `${teeth}<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#c9973f" stroke-width="13"/><circle cx="${cx}" cy="${cy}" r="13" fill="#8a6a3b"/>`;
  }).join('');
  const plants = Array.from({ length: 9 }, (_, i) => {
    const x = 60 + i * 62, h = 90 + ((i * 53) % 90);
    return `<path d="M${x} 430 Q ${x - 26} ${430 - h * 0.6} ${x - 8} ${430 - h}" stroke="#2f7d4f" stroke-width="7" fill="none" stroke-linecap="round"/>
            <path d="M${x} 430 Q ${x + 30} ${430 - h * 0.55} ${x + 14} ${430 - h * 0.82}" stroke="#46a758" stroke-width="6" fill="none" stroke-linecap="round"/>
            <ellipse cx="${x - 10}" cy="${430 - h}" rx="15" ry="8" fill="#5ee08a" opacity=".85" transform="rotate(-32 ${x - 10} ${430 - h})"/>`;
  }).join('');
  const pans = [110, 190, 270, 350].map((x, i) =>
    `<line x1="${x}" y1="66" x2="${x}" y2="${104 + (i % 2) * 16}" stroke="#c9b896" stroke-width="3"/>
     <circle cx="${x}" cy="${132 + (i % 2) * 16}" r="27" fill="#5b6670" stroke="#39424a" stroke-width="5"/>
     <circle cx="${x}" cy="${132 + (i % 2) * 16}" r="16" fill="#79858f"/>`).join('');
  const bars = Array.from({ length: 7 }, (_, i) =>
    `<rect x="${70 + i * 56}" y="70" width="10" height="300" rx="5" fill="#4c3a2a"/>`).join('');
  const byProp = {
    books: `<rect x="36" y="96" width="238" height="196" rx="8" fill="#2c1d12"/><rect x="36" y="186" width="238" height="9" fill="#4a3220"/>${books}`,
    kitchen: `${pans}<rect x="56" y="330" width="430" height="16" rx="5" fill="#5a4630"/><rect x="76" y="346" width="18" height="84" fill="#42321f"/><rect x="446" y="346" width="18" height="84" fill="#42321f"/>
      <circle cx="180" cy="316" r="24" fill="#39424a"/><rect x="158" y="292" width="44" height="12" rx="5" fill="#79858f"/>
      <rect x="330" y="286" width="58" height="46" rx="7" fill="#7a4a2b"/><rect x="330" y="286" width="58" height="13" rx="6" fill="#96603a"/>`,
    stars: `${stars}<path d="M120 420 L300 210 L330 232 L190 420 Z" fill="#39406e"/><circle cx="318" cy="216" r="30" fill="none" stroke="${a}" stroke-width="11"/>
      <circle cx="470" cy="128" r="44" fill="#2c3568" stroke="${a}" stroke-width="3"/><ellipse cx="470" cy="128" rx="76" ry="19" fill="none" stroke="${a}" stroke-width="4" opacity=".8"/>`,
    gears: `${gears}<rect x="330" y="330" width="170" height="18" rx="5" fill="#5a3d1c"/><rect x="352" y="348" width="16" height="82" fill="#42300f"/><rect x="462" y="348" width="16" height="82" fill="#42300f"/>`,
    plants: `${plants}<path d="M0 120 Q 400 30 800 120" stroke="#bfe9d2" stroke-width="4" fill="none" opacity=".5"/>
      <path d="M0 210 Q 400 120 800 210" stroke="#bfe9d2" stroke-width="3" fill="none" opacity=".35"/>`,
    vault: `${bars}<circle cx="300" cy="150" r="72" fill="#241423" stroke="${a}" stroke-width="7"/>
      <path d="M262 150 a38 42 0 0 1 76 0 l7 34 h-90 Z" fill="#c9973f"/><circle cx="300" cy="196" r="11" fill="#8a5a12"/>
      <rect x="292" y="66" width="16" height="26" rx="6" fill="#8a5a12"/>`,
  };
  return byProp[room.prop] || '';
}

function sceneSVG(room, locks) {
  const lockPlate = (i, x, y) => {
    const done = locks[i];
    return `<g>
      <rect x="${x - 21}" y="${y - 21}" width="42" height="42" rx="11"
        fill="${done ? '#1d4d2e' : '#241a38'}" stroke="${done ? '#5ee08a' : room.accent}" stroke-width="3"/>
      <text x="${x}" y="${y + 9}" text-anchor="middle" font-size="24">${done ? '🔓' : '🔒'}</text>
    </g>`;
  };
  return `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ruangan ${esc(room.name)}">
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${room.wall[0]}"/><stop offset="1" stop-color="${room.wall[1]}"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="door" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5a3a22"/><stop offset=".5" stop-color="#77512f"/><stop offset="1" stop-color="#4c2f1a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="520" fill="url(#wall)"/>
  <rect y="428" width="800" height="92" fill="${room.floor}"/>
  ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 100}" y1="428" x2="${i * 100 - 46}" y2="520" stroke="rgba(0,0,0,.35)" stroke-width="4"/>`).join('')}
  <line x1="0" y1="428" x2="800" y2="428" stroke="rgba(0,0,0,.5)" stroke-width="5"/>
  <ellipse cx="330" cy="472" rx="240" ry="34" fill="${room.accent}" opacity=".16"/>
  <ellipse cx="330" cy="472" rx="180" ry="24" fill="none" stroke="${room.accent}" stroke-width="3" opacity=".35"/>
  <!-- jendela + bulan -->
  <g>
    <rect x="556" y="52" width="118" height="158" rx="52" fill="#0e1430" stroke="#0a0714" stroke-width="9"/>
    <circle cx="632" cy="102" r="23" fill="#ffeeb8"/>
    <circle cx="622" cy="94" r="20" fill="#0e1430" opacity=".55"/>
    ${[[584, 80], [600, 140], [648, 168], [578, 182], [656, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff" opacity=".9"/>`).join('')}
    <line x1="615" y1="52" x2="615" y2="210" stroke="#0a0714" stroke-width="7"/>
    <line x1="556" y1="132" x2="674" y2="132" stroke="#0a0714" stroke-width="7"/>
  </g>
  ${propArt(room)}
  <!-- lentera gantung -->
  <line x1="430" y1="0" x2="430" y2="66" stroke="#0a0714" stroke-width="5"/>
  <circle cx="430" cy="112" r="104" fill="url(#glow)"/>
  <rect x="408" y="66" width="44" height="58" rx="10" fill="#2c1d12" stroke="${room.accent}" stroke-width="3"/>
  <ellipse cx="430" cy="96" rx="12" ry="19" fill="#ffdf8e"/>
  <ellipse cx="430" cy="101" rx="6" ry="11" fill="#ff9d5c"/>
  <!-- pintu keluar -->
  <g>
    <rect x="694" y="150" width="96" height="282" rx="10" fill="url(#door)" stroke="#241408" stroke-width="7"/>
    <rect x="708" y="168" width="68" height="104" rx="7" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="5"/>
    <rect x="708" y="292" width="68" height="104" rx="7" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="5"/>
    <circle cx="712" cy="292" r="8" fill="#f2b544"/>
    ${lockPlate(0, 742, 196)}${lockPlate(1, 742, 282)}${lockPlate(2, 742, 368)}
    <rect x="700" y="122" width="84" height="24" rx="12" fill="#140e22" stroke="${room.accent}" stroke-width="2"/>
    <text x="742" y="139" text-anchor="middle" font-size="13" fill="#ffdf8e" letter-spacing="3">KELUAR</text>
  </g>
  <rect width="800" height="520" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="3"/>
  </svg>`;
}

/* ============================== sesi ruangan ============================== */

function startRoom(idx, mode = 'campaign') {
  const room = ROOMS[idx];
  const code = room.symbols.map(() => rand(1, 6));
  const seq = Array.from({ length: room.seqLen }, () => LEVER_COLORS[rand(0, LEVER_COLORS.length - 1)].id);
  const total = mode === 'rush' ? 100 : room.baseTime + S.upgrades.jam * 30;
  run = {
    idx, room, mode, code, seq, total, left: total,
    searched: new Set(), inventory: [], journal: [
      `Pintu <b>${esc(room.name)}</b> terkunci tiga lapis: kunci benda, kunci kode, kunci tuas.`,
      'Geledah benda-benda di ruangan untuk menemukan alat dan petunjuknya.',
    ],
    locks: [false, false, false], hints: 0, coinsFound: 0, done: false,
    foundCode: false, foundSeq: false,
  };
  renderRoom();
  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  if (shot) return; // mode screenshot: waktu membeku
  timerId = setInterval(() => {
    if (!run || run.done) return;
    if (modalOpen && S.upgrades.teh > 0) return;
    run.left -= 0.25;
    paintTimer();
    if (run.left <= 10.2 && run.left > 9.9) beep(980, 0.12, 'square', 0.03);
    if (run.left <= 0) { run.left = 0; paintTimer(); timeOut(); }
  }, 250);
}
function paintTimer() {
  if (!run) return;
  const pct = Math.max(0, (run.left / run.total) * 100);
  const fill = $('#timerfill');
  fill.style.width = pct + '%';
  fill.classList.toggle('low', pct < 22);
  $('#timernum').textContent = fmtTime(run.left);
}
function stopTimer() { clearInterval(timerId); timerId = null; $('#timerwrap').classList.remove('on'); }

function hintCost() { return [15, 10, 6, 3][S.upgrades.senter]; }
function lockReady(i) {
  if (!run || run.locks[i]) return false;
  if (i === 0) return hasItem(run.room.item.name) && (!run.room.prep || hasItem(run.room.prep.name));
  if (i === 1) return run.foundCode;
  return run.foundSeq;
}
const hasItem = (name) => run && run.inventory.some((it) => it.name === name);

function renderRoom() {
  const { room } = run;
  hud();
  $('#timerwrap').classList.add('on'); paintTimer();
  const lockNames = [
    { ic: room.item.icon, nm: 'Kunci Benda' },
    { ic: '🔢', nm: 'Kunci Kode' },
    { ic: '🎚️', nm: 'Kunci Tuas' },
  ];
  const lockState = (i) => run.locks[i] ? 'Terbuka ✓'
    : lockReady(i) ? 'Siap dibuka!'
    : i === 0 ? (run.room.prep && hasItem(run.room.item.name) ? `Butuh ${run.room.prep.name}` : `Cari ${run.room.item.name}`)
    : i === 1 ? 'Cari petunjuk kode' : 'Cari urutan tuas';
  main.innerHTML = `
  <div id="stage">
    <section class="card" id="sceneCard">
      <div id="sceneHead">
        <span class="night">${run.mode === 'rush' ? 'Mode Rush' : `Ruangan ${run.idx + 1} dari ${ROOMS.length}`}</span>
        <h2>${room.icon} ${esc(room.name)}</h2>
        <span class="goal">${esc(room.goal)}</span>
      </div>
      <div id="scene" class="${run.locks.every(Boolean) ? 'open' : ''}">
        ${sceneSVG(room, run.locks)}
        <div id="doorGlow"></div>
        ${room.spots.map((sp, i) => `
          <button class="hotspot ${run.searched.has(i) ? 'searched' : ''} ${S.upgrades.peta && !run.searched.has(i) ? 'mapped' : ''}"
            data-spot="${i}" style="left:${sp.x}%;top:${sp.y}%" aria-label="Geledah ${esc(sp.label)}">
            ${sp.icon}<span class="tag">${esc(sp.label)}</span>
          </button>`).join('')}
        <div id="toast"></div>
      </div>
      <div id="locks">
        ${lockNames.map((l, i) => `
          <button class="lock ${run.locks[i] ? 'done' : lockReady(i) ? 'ready' : ''}" data-lock="${i}">
            <div class="ic">${run.locks[i] ? '🔓' : l.ic}</div>
            <div class="nm">${l.nm}</div>
            <div class="st">${lockState(i)}</div>
          </button>`).join('')}
      </div>
    </section>
    <aside id="side">
      <div class="card sideCard">
        <h3>🎒 Tas Kamu</h3>
        <div id="inv">${run.inventory.length
          ? run.inventory.map((it) => `<span class="item"><span class="ic">${it.icon}</span>${esc(it.name)}</span>`).join('')
          : '<span class="empty">Masih kosong. Geledah ruangan!</span>'}</div>
      </div>
      <div class="card sideCard">
        <h3>📓 Jurnal Petunjuk</h3>
        <ul id="journal">${run.journal.slice(-5).map((j) => `<li>${j}</li>`).join('')}</ul>
        ${run.foundCode ? `<div class="clueStrip">${room.symbols.map((sym, i) =>
          `<div class="clueCell"><div class="sym">${sym}</div><div class="dots">${'●'.repeat(run.code[i])}</div></div>`).join('')}</div>` : ''}
        ${run.foundSeq ? `<div class="swatches">${run.seq.map((id) =>
          `<div class="sw" title="${leverById(id).name}" style="background:${leverById(id).hex}"></div>`).join('')}</div>` : ''}
      </div>
      <div class="card sideCard">
        <h3>🏮 Bantuan</h3>
        <div class="rowbtns">
          <button class="bigbtn ghost" id="hintBtn">💡 Petunjuk<br><small>${hintCost()} koin</small></button>
          <button class="bigbtn ghost" id="quitBtn">🗺️ Menyerah<br><small>ke peta</small></button>
        </div>
        <p style="color:var(--muted);font-size:13px;line-height:1.55;margin:11px 0 0">
          Salah kode: −10 detik. Salah urutan tuas: −5 detik.
          ${S.upgrades.teh ? '🍵 Teh Hangat aktif: waktu berhenti saat membuka kunci.' : 'Beli Teh Hangat di toko agar waktu berhenti saat membuka kunci.'}
          ${S.spares ? `<br>🗝️ Kunci cadangan di tas: <b style="color:var(--gold2)">${S.spares}</b>` : ''}
        </p>
      </div>
    </aside>
  </div>`;
  main.querySelectorAll('[data-spot]').forEach((b) => b.addEventListener('click', () => searchSpot(+b.dataset.spot)));
  main.querySelectorAll('[data-lock]').forEach((b) => b.addEventListener('click', () => openLock(+b.dataset.lock)));
  $('#hintBtn').addEventListener('click', useHint);
  $('#quitBtn').addEventListener('click', () => { sfx.click(); run = null; stopTimer(); renderMap(); });
}

function searchSpot(i) {
  if (!run || run.done) return;
  const sp = run.room.spots[i];
  if (run.searched.has(i)) { toast(`Sudah digeledah: <b>${esc(sp.label)}</b>. Tidak ada apa-apa lagi.`); return; }
  run.searched.add(i);
  let msg = esc(sp.text);
  if (sp.find === 'coins') {
    const got = Math.round(sp.coins * (1 + 0.5 * S.upgrades.magnet));
    S.coins += got; run.coinsFound += got;
    msg += ` <b>+${got} koin 🪙</b>`; sfx.coin();
  } else if (sp.find === 'item' || sp.find === 'prep') {
    const it = sp.find === 'item' ? run.room.item : run.room.prep;
    run.inventory.push(it);
    run.journal.push(`Dapat <b>${it.icon} ${esc(it.name)}</b>. ${esc(it.use)}`);
    msg += ` <b>Dapat ${it.icon} ${esc(it.name)}!</b>`; sfx.find();
  } else if (sp.find === 'code') {
    run.foundCode = true;
    run.journal.push(`Petunjuk kode: hitung <b>titik</b> di bawah tiap lambang, kiri ke kanan. Itu 4 digit kodenya.`);
    sfx.find();
  } else if (sp.find === 'seq') {
    run.foundSeq = true;
    run.journal.push(`Urutan tuas: <b>${run.seq.map((id) => leverById(id).name).join(' → ')}</b>.`);
    sfx.find();
  } else sfx.click();
  save();
  renderRoom();
  toast(msg, 4200);
}

/* ============================== modal kunci ============================== */

function openModal(html) {
  modalOpen = true;
  $('#modal').innerHTML = html;
  $('#veil').classList.add('on');
}
function closeModal() {
  modalOpen = false;
  $('#veil').classList.remove('on');
  $('#modal').innerHTML = '';
}
$('#veil').addEventListener('click', (e) => { if (e.target === $('#veil')) closeModal(); });

function openLock(i) {
  if (!run || run.done) return;
  sfx.click();
  if (run.locks[i]) { toast('Kunci itu sudah terbuka. Dua lagi… atau satu lagi!'); return; }
  if (i === 0) return itemLock();
  if (i === 1) return codeLock();
  return leverLock();
}

function solveLock(i, msg) {
  run.locks[i] = true;
  sfx.unlock();
  closeModal();
  renderRoom();
  const left = run.locks.filter((x) => !x).length;
  toast(left ? `${msg} <b>${left} kunci lagi!</b>` : `${msg} <b>Pintu terbuka! 🎉</b>`, 3600);
  if (!left) setTimeout(escapeRoom, shot ? 0 : 1100);
}

function itemLock() {
  const { room } = run;
  const needPrep = room.prep && !hasItem(room.prep.name);
  const haveItem = hasItem(room.item.name);
  openModal(`
    <h3>${room.item.icon} Kunci Benda</h3>
    <p class="hintline">Mekanisme pintu ini hanya bergerak dengan
      <b style="color:var(--gold2)">${esc(room.item.name)}</b>${room.prep ? ` dan <b style="color:var(--gold2)">${esc(room.prep.name)}</b>` : ''}.</p>
    <div style="font-size:54px;margin:8px 0">${haveItem && !needPrep ? '🔓' : '🔒'}</div>
    <p class="hintline">${haveItem && !needPrep ? esc(room.item.use)
      : haveItem ? `Kamu punya ${esc(room.item.name)}, tapi ${esc(room.prep.use)}`
      : `${esc(room.item.name)} belum ketemu. Geledah benda-benda di ruangan.`}</p>
    <div class="modalBtns">
      <button class="btnGhost" id="mClose">Tutup</button>
      ${haveItem && !needPrep ? '<button class="btnGold" id="mUse">Pakai Sekarang</button>' : ''}
      ${S.spares > 0 && !(haveItem && !needPrep) ? `<button class="btnGold" id="mSpare">🗝️ Kunci Cadangan (${S.spares})</button>` : ''}
    </div>`);
  $('#mClose').onclick = closeModal;
  const use = $('#mUse'); if (use) use.onclick = () => solveLock(0, `${room.item.icon} Kunci benda terbuka!`);
  const spare = $('#mSpare');
  if (spare) spare.onclick = () => {
    S.spares -= 1; save();
    solveLock(0, '🗝️ Kunci cadangan dipakai. Kunci benda terbuka!');
  };
}

function codeLock() {
  const { room } = run;
  let entry = '';
  const paint = () => {
    $('#codeDisp').innerHTML = [0, 1, 2, 3].map((i) =>
      `<div class="digit ${entry[i] ? 'filled' : ''}">${entry[i] || '·'}</div>`).join('');
  };
  openModal(`
    <h3>🔢 Kunci Kode</h3>
    <p class="hintline">${run.foundCode
      ? 'Hitung titik di bawah tiap lambang, kiri ke kanan. Empat digit, masing-masing 1–6.'
      : 'Kamu belum menemukan petunjuk kodenya. Menggeledah ruangan dulu lebih bijak…'}</p>
    ${run.foundCode ? `<div class="clueStrip" style="justify-content:center">${room.symbols.map((sym, i) =>
      `<div class="clueCell"><div class="sym">${sym}</div><div class="dots">${'●'.repeat(run.code[i])}</div></div>`).join('')}</div>` : ''}
    <div id="codeDisp"></div>
    <div id="keypad">
      ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button class="key" data-k="${n}">${n}</button>`).join('')}
      <button class="key" data-k="C">⌫</button>
      <button class="key" data-k="0">0</button>
      <button class="key" data-k="OK" style="color:var(--good)">✓</button>
    </div>
    <div id="modalMsg"></div>
    <div class="modalBtns"><button class="btnGhost" id="mClose">Tutup</button></div>`);
  paint();
  $('#mClose').onclick = closeModal;
  $('#keypad').querySelectorAll('[data-k]').forEach((b) => b.onclick = () => {
    const k = b.dataset.k; sfx.click();
    if (k === 'C') entry = entry.slice(0, -1);
    else if (k === 'OK') return checkCode(entry, () => { entry = ''; paint(); });
    else if (entry.length < 4) entry += k;
    paint();
    if (entry.length === 4) checkCode(entry, () => { entry = ''; paint(); });
  });
}
function checkCode(entry, reset) {
  if (entry.length < 4) return;
  if (entry === run.code.join('')) return solveLock(1, '🔢 Kode benar! Kunci kode terbuka!');
  run.left = Math.max(0, run.left - 10); paintTimer();
  sfx.bad();
  const m = $('#modalMsg');
  if (m) { m.className = 'bad'; m.textContent = '✗ Kode salah. Alarm kecil berbunyi: −10 detik!'; }
  reset();
}

function leverLock() {
  let progress = 0;
  const paint = () => {
    $('#seqDots').innerHTML = run.seq.map((_, i) =>
      `<div class="sdot ${i < progress ? 'on' : ''}"></div>`).join('');
  };
  openModal(`
    <h3>🎚️ Kunci Tuas</h3>
    <p class="hintline">${run.foundSeq
      ? `Tekan tuas sesuai urutan: <b style="color:var(--gold2)">${run.seq.map((id) => leverById(id).name).join(' → ')}</b>.`
      : 'Kamu belum menemukan urutan tuasnya. Menebak-nebak itu mahal: salah = −5 detik.'}</p>
    ${run.foundSeq ? `<div class="swatches" style="justify-content:center">${run.seq.map((id) =>
      `<div class="sw" style="background:${leverById(id).hex}"></div>`).join('')}</div>` : ''}
    <div id="seqDots"></div>
    <div id="levers">
      ${LEVER_COLORS.map((c) => `
        <button class="lever" data-lever="${c.id}" style="background:linear-gradient(180deg,${c.hex}cc,${c.hex}66);color:${c.hex}">
          <span class="knob"></span><span style="color:#fff">${c.name.toUpperCase()}</span>
        </button>`).join('')}
    </div>
    <div id="modalMsg"></div>
    <div class="modalBtns"><button class="btnGhost" id="mClose">Tutup</button></div>`);
  paint();
  $('#mClose').onclick = closeModal;
  $('#levers').querySelectorAll('[data-lever]').forEach((b) => b.onclick = () => {
    const id = b.dataset.lever;
    if (id === run.seq[progress]) {
      progress += 1; beep(520 + progress * 110, 0.1); paint();
      if (progress === run.seq.length) solveLock(2, '🎚️ Urutan tuas benar! Kunci tuas terbuka!');
    } else {
      progress = 0; paint(); sfx.bad();
      run.left = Math.max(0, run.left - 5); paintTimer();
      const m = $('#modalMsg');
      if (m) { m.className = 'bad'; m.textContent = '✗ Salah tuas! Urutan mengulang: −5 detik.'; }
    }
  });
}

function useHint() {
  if (!run || run.done) return;
  const cost = hintCost();
  if (S.coins < cost) { toast(`Koin kurang: petunjuk butuh <b>${cost} koin</b>, kamu punya ${S.coins}.`); sfx.bad(); return; }
  // utamakan benda penting yang belum digeledah
  const important = run.room.spots
    .map((sp, i) => ({ sp, i }))
    .filter(({ sp, i }) => !run.searched.has(i) && ['item', 'prep', 'code', 'seq'].includes(sp.find));
  S.coins -= cost; run.hints += 1; save(); hud(); sfx.find();
  if (important.length) {
    const { sp, i } = important[0];
    const btn = main.querySelector(`[data-spot="${i}"]`);
    if (btn) btn.classList.add('hinted');
    toast(`💡 Lentera berkedip ke arah <b>${esc(sp.label)}</b> ${sp.icon}. Geledah di sana! (−${cost} koin)`, 4600);
    return;
  }
  if (!run.locks[1]) toast(`💡 Digit pertama kode: <b>${run.code[0]}</b>. Hitung titik lambang pertama. (−${cost} koin)`, 4600);
  else if (!run.locks[2]) toast(`💡 Tuas berikutnya dalam urutan: <b>${leverById(run.seq[0]).name}</b> dulu. (−${cost} koin)`, 4600);
  else toast('💡 Semua kunci sudah siap. Tinggal buka pintunya!', 3600);
}

/* ============================== selesai ruangan ============================== */

function gradeOf(ratio, hints) {
  if (ratio >= 0.52 && hints <= 1) return 'S';
  if (ratio >= 0.42) return 'A';
  if (ratio >= 0.30) return 'B';
  if (ratio >= 0.18) return 'C';
  if (ratio >= 0.08) return 'D';
  return 'E';
}
const GRADE_BONUS = { S: 60, A: 45, B: 32, C: 22, D: 14, E: 8 };
const GRADE_STARS = { S: 3, A: 3, B: 2, C: 2, D: 1, E: 1 };

function escapeRoom() {
  if (!run || run.done) return;
  run.done = true;
  stopTimer(); closeModal();
  const ratio = run.left / run.total;
  const grade = gradeOf(ratio, run.hints);
  const timeUsed = Math.round(run.total - run.left);
  const coinReward = 55 + GRADE_BONUS[grade] + Math.round(run.left / 4);
  const scoreGain = 500 + Math.round(run.left) * 3 + GRADE_BONUS[grade] * 4 - run.hints * 40;
  S.coins += coinReward;
  S.score += Math.max(120, scoreGain);
  S.escapes += 1;
  const isLast = run.mode === 'campaign' && run.idx === ROOMS.length - 1;
  if (run.mode === 'campaign') {
    const prev = S.stars[run.room.id] || 0;
    S.stars[run.room.id] = Math.max(prev, GRADE_STARS[grade]);
    const order = 'SABCDE';
    if (!S.grades[run.room.id] || order.indexOf(grade) < order.indexOf(S.grades[run.room.id])) {
      S.grades[run.room.id] = grade;
    }
    S.unlocked = Math.min(ROOMS.length, Math.max(S.unlocked, run.idx + 2));
  }
  save(); hud(); sfx.win();
  const finished = run; run = null;
  if (isLast) return renderWin(finished, grade, coinReward, timeUsed);
  renderDebrief(finished, grade, coinReward, timeUsed);
}

function renderDebrief(fin, grade, coinReward, timeUsed) {
  const next = fin.mode === 'campaign' && fin.idx + 1 < ROOMS.length ? fin.idx + 1 : null;
  main.innerHTML = `
  <section class="card screen">
    <span class="night" style="color:var(--gold);letter-spacing:2px;text-transform:uppercase;font-size:12px">Berhasil kabur!</span>
    <h2>${fin.room.icon} ${esc(fin.room.name)} — Lolos 🎉</h2>
    <p class="sub">Pintu berderit terbuka dan udara malam menyambutmu. Lentera masih menyala
      dengan sisa <b style="color:var(--gold2)">${fmtTime(fin.left)}</b>.</p>
    <div class="gradeWrap">
      <div class="grade" aria-label="Grade ${grade}">${grade}</div>
      <div class="statGrid">
        <div class="stat"><div class="v">${fmtTime(timeUsed)}</div><div class="k">Waktu kabur</div></div>
        <div class="stat"><div class="v">${'★'.repeat(GRADE_STARS[grade])}${'☆'.repeat(3 - GRADE_STARS[grade])}</div><div class="k">Bintang ruangan</div></div>
        <div class="stat"><div class="v">+${coinReward} 🪙</div><div class="k">Hadiah koin</div></div>
        <div class="stat"><div class="v">${fin.hints}×</div><div class="k">Petunjuk dipakai</div></div>
      </div>
    </div>
    <div class="rowbtns">
      <button class="bigbtn ghost" id="dMap">🗺️ Peta Kampanye</button>
      <button class="bigbtn ghost" id="dShop">🛒 Toko Upgrade</button>
      ${next !== null
        ? `<button class="bigbtn gold" id="dNext">Ruangan Berikutnya: ${esc(ROOMS[next].name)} →</button>`
        : `<button class="bigbtn gold" id="dRush">⚡ Rush Lagi</button>`}
    </div>
  </section>`;
  $('#dMap').onclick = () => { sfx.click(); renderMap(); };
  $('#dShop').onclick = () => { sfx.click(); renderShop(next); };
  const nx = $('#dNext'); if (nx) nx.onclick = () => { sfx.click(); startRoom(next); };
  const ru = $('#dRush'); if (ru) ru.onclick = () => { sfx.click(); startRoom(rand(0, ROOMS.length - 1), 'rush'); };
}

function timeOut() {
  if (!run || run.done) return;
  run.done = true;
  stopTimer(); closeModal(); sfx.bad();
  const fin = run; run = null;
  const penalty = Math.min(20, S.coins);
  S.coins -= penalty; save(); hud();
  main.innerHTML = `
  <section class="card screen" style="text-align:center">
    <div style="font-size:64px">🕯️💨</div>
    <h2>Lentera Padam…</h2>
    <p class="sub" style="margin:0 auto">Gelap total di <b>${esc(fin.room.name)}</b>. Penjaga ruangan
      menemukanmu dan mengantar pulang — sambil memungut <b style="color:var(--gold2)">${penalty} koin</b>
      sebagai “biaya antar”. Upgrade dan koin temuanmu tetap aman. Coba lagi, kodenya berganti!</p>
    <div class="rowbtns" style="max-width:560px;margin:22px auto 0">
      <button class="bigbtn ghost" id="tMap">🗺️ Peta</button>
      <button class="bigbtn ghost" id="tShop">🛒 Toko</button>
      <button class="bigbtn gold" id="tRetry">🏮 Nyalakan Lagi</button>
    </div>
  </section>`;
  $('#tMap').onclick = () => renderMap();
  $('#tShop').onclick = () => renderShop(fin.idx);
  $('#tRetry').onclick = () => startRoom(fin.idx, fin.mode);
}

/* ============================== peta kampanye ============================== */

function totalStars() {
  return ROOMS.reduce((sum, r) => sum + (S.stars[r.id] || 0), 0);
}

function renderMap() {
  run = null; stopTimer(); closeModal(); hud();
  const nextIdx = ROOMS.findIndex((r) => !S.grades[r.id]);
  main.innerHTML = `
  <section class="card screen">
    <span style="color:var(--gold);letter-spacing:2px;text-transform:uppercase;font-size:12px">Kampanye 6 ruangan · ${totalStars()}/18 ★ · ${S.escapes}× kabur</span>
    <h2>🏮 Kabur Sebelum Lentera Padam</h2>
    <p class="sub">Kamu terbangun terkunci di rumah besar penuh ruangan aneh. Tiap ruangan punya
      <b style="color:var(--gold2)">3 kunci</b>: temukan alatnya, pecahkan kode lambang bertitik,
      dan tekan tuas berwarna sesuai urutan — semuanya sebelum lentera padam.
      Kumpulkan koin, beli upgrade, kejar grade <b style="color:var(--gold2)">S</b> di semua ruangan.</p>
    <div class="howto">
      <div class="how"><span class="ic">🔍</span><b>1. Geledah ruangan</b>
        <p>Klik benda-benda di ruangan. Alat, petunjuk kode, urutan tuas, dan koin tersembunyi di sana.</p></div>
      <div class="how"><span class="ic">🔢</span><b>2. Baca petunjuknya</b>
        <p>Kode = hitungan titik di bawah lambang. Tuas = urutan warna. Semua tercatat di jurnal.</p></div>
      <div class="how"><span class="ic">🛒</span><b>3. Belanja &amp; naik grade</b>
        <p>Toko upgrade di antara ruangan: waktu lebih lama, petunjuk murah, magnet koin, kunci cadangan.</p></div>
    </div>
    <div id="map">
      ${ROOMS.map((r, i) => {
        const locked = i >= S.unlocked;
        const stars = S.stars[r.id] || 0;
        return `<button class="node ${locked ? 'locked' : ''} ${i === nextIdx ? 'next' : ''}"
            data-room="${i}" ${locked ? 'disabled' : ''}>
          ${i === nextIdx ? '<span class="badge">BERIKUTNYA</span>' : ''}
          <div class="ic">${locked ? '🔒' : r.icon}</div>
          <div class="nm">${i + 1}. ${esc(r.name)}</div>
          <div class="meta">${locked ? 'Kabur dari ruangan sebelumnya untuk membuka.'
            : `⏱ ${fmtTime(r.baseTime + S.upgrades.jam * 30)} · tuas ${r.seqLen} langkah${r.prep ? ' · butuh 2 alat' : ''}`}</div>
          <div class="stars">${stars ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : ''}${S.grades[r.id] ? ` <span style="color:var(--teal)">Grade ${S.grades[r.id]}</span>` : ''}</div>
        </button>`;
      }).join('')}
    </div>
    <div class="rowbtns">
      <button class="bigbtn gold" id="playNext">${nextIdx >= 0 ? `▶ Main: ${esc(ROOMS[nextIdx].name)}` : '▶ Main Lagi dari Awal'}</button>
      <button class="bigbtn ghost" id="playRush">⚡ Mode Rush — ruangan acak, 100 detik</button>
      <button class="bigbtn ghost" id="openShop">🛒 Toko Upgrade</button>
    </div>
    <p style="color:var(--muted);font-size:13px;margin:16px 0 0">
      Upgrade terpasang: ${WARES.filter((w) => w.id !== 'cadangan' && S.upgrades[w.id] > 0)
        .map((w) => `${w.icon} ${w.name} lv.${S.upgrades[w.id]}`).join(' · ') || 'belum ada — mampir ke toko!'}
      ${S.spares ? ` · 🗝️ kunci cadangan ×${S.spares}` : ''}
      · <a href="#" id="resetSave" style="color:var(--muted)">ulang kampanye dari nol</a>
    </p>
  </section>`;
  main.querySelectorAll('[data-room]').forEach((b) => b.onclick = () => { sfx.click(); startRoom(+b.dataset.room); });
  $('#playNext').onclick = () => { sfx.click(); startRoom(nextIdx >= 0 ? nextIdx : 0); };
  $('#playRush').onclick = () => { sfx.click(); startRoom(rand(0, Math.min(S.unlocked, ROOMS.length) - 1), 'rush'); };
  $('#openShop').onclick = () => { sfx.click(); renderShop(nextIdx >= 0 ? nextIdx : 0); };
  $('#resetSave').onclick = (e) => {
    e.preventDefault();
    if (confirm('Ulang kampanye dari nol? Koin, upgrade, dan bintang akan hilang.')) {
      S = freshSave(); save(); renderMap();
    }
  };
}

/* ============================== toko upgrade ============================== */

function wareLevel(w) { return w.id === 'cadangan' ? S.spares : S.upgrades[w.id]; }

function renderShop(nextIdx = 0) {
  run = null; stopTimer(); closeModal(); hud();
  main.innerHTML = `
  <section class="card screen">
    <span style="color:var(--gold);letter-spacing:2px;text-transform:uppercase;font-size:12px">Di antara ruangan</span>
    <h2>🛒 Toko Penjaga Lentera</h2>
    <p class="sub">“Koinmu <b style="color:var(--gold2)">🪙 ${S.coins}</b>, nak. Belanjakan yang bijak —
      ruangan berikutnya tidak makin ramah.” Upgrade berlaku permanen di semua ruangan.</p>
    <div id="shopGrid">
      ${WARES.map((w) => {
        const lv = wareLevel(w);
        const maxed = lv >= w.max;
        const cost = maxed ? null : w.costs[lv];
        return `<div class="ware">
          <div class="ic">${w.icon}</div>
          <b>${w.name}</b>
          <span class="lv">${w.id === 'cadangan' ? `Stok: ${lv}/${w.max}` : `Level ${lv}/${w.max}`}</span>
          <p>${w.desc}</p>
          <button class="buy" data-buy="${w.id}" ${maxed || S.coins < cost ? 'disabled' : ''}>
            ${maxed ? '✓ Maksimal' : `Beli · 🪙 ${cost}`}</button>
        </div>`;
      }).join('')}
    </div>
    <div class="rowbtns">
      <button class="bigbtn ghost" id="sMap">🗺️ Peta Kampanye</button>
      <button class="bigbtn gold" id="sNext">▶ Lanjut: ${esc(ROOMS[Math.min(nextIdx, ROOMS.length - 1)].name)}</button>
    </div>
  </section>`;
  main.querySelectorAll('[data-buy]').forEach((b) => b.onclick = () => {
    const w = WARES.find((x) => x.id === b.dataset.buy);
    const lv = wareLevel(w);
    if (lv >= w.max || S.coins < w.costs[lv]) return;
    S.coins -= w.costs[lv];
    if (w.id === 'cadangan') S.spares += 1; else S.upgrades[w.id] += 1;
    save(); sfx.coin();
    renderShop(nextIdx);
  });
  $('#sMap').onclick = () => { sfx.click(); renderMap(); };
  $('#sNext').onclick = () => { sfx.click(); startRoom(Math.min(nextIdx, ROOMS.length - 1)); };
}

/* ============================== layar kemenangan ============================== */

function renderWin(fin, grade, coinReward, timeUsed) {
  const stars = totalStars();
  const overall = stars >= 17 ? 'S' : stars >= 14 ? 'A' : stars >= 11 ? 'B' : stars >= 8 ? 'C' : stars >= 5 ? 'D' : 'E';
  main.innerHTML = `
  <section class="card screen" style="text-align:center">
    <div style="font-size:72px">🏆🏮🌅</div>
    <h2>Fajar! Kamu Bebas!</h2>
    <p class="sub" style="margin:0 auto">Lonceng menara berdentang tepat saat kamu melangkah keluar.
      Enam ruangan, delapan belas kunci, satu lentera yang tidak pernah padam.
      Ruangan terakhir selesai dengan grade <b style="color:var(--gold2)">${grade}</b>
      dalam ${fmtTime(timeUsed)} (+${coinReward} 🪙).</p>
    <div class="gradeWrap" style="justify-content:center">
      <div class="grade" aria-label="Grade kampanye ${overall}">${overall}</div>
      <div class="statGrid" style="text-align:left">
        <div class="stat"><div class="v">${stars}/18 ★</div><div class="k">Bintang kampanye</div></div>
        <div class="stat"><div class="v">${S.score.toLocaleString('id-ID')}</div><div class="k">Skor total</div></div>
        <div class="stat"><div class="v">🪙 ${S.coins}</div><div class="k">Koin tersisa</div></div>
        <div class="stat"><div class="v">${S.escapes}×</div><div class="k">Total kabur</div></div>
      </div>
    </div>
    <p class="sub" style="margin:0 auto 18px">${overall === 'S'
      ? 'Sempurna. Penjaga lentera sendiri tidak pernah secepat ini.'
      : 'Masih ada bintang yang belum diraih — mainkan lagi ruangan mana pun untuk menaikkan grade-nya.'}</p>
    <div class="rowbtns" style="max-width:640px;margin:0 auto">
      <button class="bigbtn ghost" id="wMap">🗺️ Peta Kampanye</button>
      <button class="bigbtn gold" id="wRush">⚡ Mode Rush</button>
    </div>
  </section>`;
  $('#wMap').onclick = () => renderMap();
  $('#wRush').onclick = () => startRoom(rand(0, ROOMS.length - 1), 'rush');
}

/* ============================== boot + adegan screenshot ============================== */

$('#soundBtn').addEventListener('click', () => { S.sound = !S.sound; save(); hud(); if (S.sound) sfx.click(); });
$('#homeBtn').addEventListener('click', () => { if (!shot) { run = null; stopTimer(); renderMap(); } });

function shotScene(name) {
  // Keadaan pameran yang deterministik untuk screenshot dossier; tidak disimpan.
  S = Object.assign(freshSave(), {
    coins: 186, score: 7420, unlocked: 4, escapes: 3, spares: 1,
    stars: { pustaka: 3, kereta: 3, bintang: 2 },
    grades: { pustaka: 'S', kereta: 'A', bintang: 'B' },
    upgrades: { senter: 1, jam: 1, magnet: 1, peta: 1, teh: 1 },
  });
  if (name === 'cover') { renderMap(); return; }
  if (name === 'shop') { renderShop(3); return; }
  if (name === 'win') {
    S.stars = { pustaka: 3, kereta: 3, bintang: 3, jam: 2, kaca: 3, menara: 3 };
    S.grades = { pustaka: 'S', kereta: 'A', bintang: 'S', jam: 'B', kaca: 'S', menara: 'S' };
    S.unlocked = 6; S.escapes = 6; S.score = 18940; S.coins = 264;
    renderWin({ left: 74, hints: 0 }, 'S', 112, 106);
    return;
  }
  // 'room': ruangan kedua, di tengah permainan — satu kunci terbuka, petunjuk terkumpul.
  startRoom(1);
  run.left = 118;
  run.code = [3, 1, 4, 2];
  run.seq = ['biru', 'kuning', 'merah', 'hijau'];
  run.foundCode = true; run.foundSeq = true;
  run.locks = [false, true, false];
  run.inventory = [{ name: 'Engkol Besi', icon: '⚙️' }, { name: 'Minyak Pelumas', icon: '🛢️' }];
  run.searched = new Set([1, 3, 4, 5]);
  run.journal = [
    'Dapat <b>⚙️ Engkol Besi</b> dan <b>🛢️ Minyak Pelumas</b> — kunci benda siap dibuka!',
    'Petunjuk kode: hitung <b>titik</b> di bawah tiap lambang, kiri ke kanan.',
    'Urutan tuas: <b>Biru → Kuning → Merah → Hijau</b>.',
    'Kunci kode sudah terbuka. Dua kunci lagi!',
  ];
  renderRoom();
  toast('🔢 Kode benar! <b>2 kunci lagi!</b>', 60000);
}

if (shot) shotScene(shot);
else renderMap();
hud();
