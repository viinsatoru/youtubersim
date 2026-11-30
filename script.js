/**
 * ============================================================================
 * STREAMER OS WINDOWS SIMULATOR — COMPLETE ENGINE
 * ============================================================================
 */

// --------------------------------------------------------------------------
// 1. PROCEDURAL WEB AUDIO ENGINE (SFX)
// --------------------------------------------------------------------------
const sfx = {
  ctx: null,
  enabled: true,

  init() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    } catch (err) {
      // Abaikan jika browser memblokir audio sebelum interaksi penuh
    }
  },

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  },

  playTone(freq, type = 'sine', duration = 0.12, gainVal = 0.12, delay = 0) {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    } catch (err) {}
  },

  playClick(freq = 560) {
    this.playTone(freq, 'triangle', 0.08, 0.1);
  },

  playCashRegister() {
    this.playTone(880, 'sine', 0.12, 0.14, 0);
    this.playTone(1318.5, 'sine', 0.25, 0.16, 0.08);
  },

  playDonationChime() {
    this.playTone(587.33, 'triangle', 0.14, 0.15, 0);
    this.playTone(880, 'triangle', 0.16, 0.16, 0.09);
    this.playTone(1174.66, 'sine', 0.3, 0.18, 0.18);
  },

  playBanHammer() {
    this.playTone(180, 'sawtooth', 0.14, 0.15, 0);
    this.playTone(95, 'square', 0.18, 0.14, 0.06);
  },

  playFanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((note, idx) => {
      this.playTone(note, 'triangle', 0.24, 0.14, idx * 0.07);
    });
  },

  playAlertBeep() {
    this.playTone(320, 'sawtooth', 0.15, 0.14, 0);
    this.playTone(240, 'sawtooth', 0.2, 0.14, 0.16);
  }
};

// --------------------------------------------------------------------------
// 2. CATALOG DATA: STEAM GAMES, PC HARDWARE, SHOPEE ITEMS, MILESTONES & CHAT
// --------------------------------------------------------------------------
const CPU_CATALOG = [
  { id: 'cpu_i3_4130', brand: 'Intel', name: 'Intel Core i3-4130', specs: '2 Core / 4 Thread • 3.4GHz', tier: 1, score: 20, price: 0 },
  { id: 'cpu_r3_3200g', brand: 'AMD', name: 'AMD Ryzen 3 3200G', specs: '4 Core / 4 Thread • 4.0GHz', tier: 2, score: 42, price: 950000 },
  { id: 'cpu_i5_10400f', brand: 'Intel', name: 'Intel Core i5-10400F', specs: '6 Core / 12 Thread • 4.3GHz', tier: 2, score: 48, price: 1450000 },
  { id: 'cpu_r5_5600x', brand: 'AMD', name: 'AMD Ryzen 5 5600X', specs: '6 Core / 12 Thread • 4.6GHz', tier: 3, score: 75, price: 2150000 },
  { id: 'cpu_i5_13600k', brand: 'Intel', name: 'Intel Core i5-13600K', specs: '14 Core / 20 Thread • 5.1GHz', tier: 4, score: 108, price: 4650000 },
  { id: 'cpu_r7_7800x3d', brand: 'AMD', name: 'AMD Ryzen 7 7800X3D', specs: '8 Core / 16 Thread • 3D V-Cache', tier: 4, score: 122, price: 6850000 },
  { id: 'cpu_r9_9950x3d', brand: 'AMD', name: 'AMD Ryzen 9 9950X3D', specs: '16 Core / 32 Thread • 5.7GHz', tier: 5, score: 150, price: 11500000 }
];

const GPU_CATALOG = [
  { id: 'gpu_gt730', brand: 'NVIDIA', name: 'NVIDIA GT 730 2GB', specs: 'Entry Display • DDR3', tier: 1, score: 15, price: 0 },
  { id: 'gpu_rx580', brand: 'AMD', name: 'AMD Radeon RX 580 8GB', specs: '256-bit GDDR5 • 1080p', tier: 2, score: 42, price: 1350000 },
  { id: 'gpu_gtx1060', brand: 'NVIDIA', name: 'NVIDIA GTX 1060 6GB', specs: 'GDDR5 • Esports Ready', tier: 2, score: 48, price: 1750000 },
  { id: 'gpu_rx6600', brand: 'AMD', name: 'AMD Radeon RX 6600 8GB', specs: 'RDNA 2 • 1080p High', tier: 3, score: 76, price: 3150000 },
  { id: 'gpu_rtx3060', brand: 'NVIDIA', name: 'NVIDIA RTX 3060 12GB', specs: 'Ray Tracing + DLSS', tier: 3, score: 84, price: 4350000 },
  { id: 'gpu_rx7800xt', brand: 'AMD', name: 'AMD Radeon RX 7800 XT 16GB', specs: '1440p Ultra Gaming', tier: 4, score: 112, price: 8400000 },
  { id: 'gpu_rtx4070tis', brand: 'NVIDIA', name: 'NVIDIA RTX 4070 Ti Super', specs: '16GB • DLSS 3 FrameGen', tier: 4, score: 122, price: 13800000 },
  { id: 'gpu_rtx5090', brand: 'NVIDIA', name: 'NVIDIA RTX 5090 32GB', specs: 'GDDR7 • Flagship 4K', tier: 5, score: 155, price: 33800000 }
];

const RAM_TIERS = [
  { tier: 1, name: '4 GB DDR3 1600MHz', score: 15, price: 0 },
  { tier: 2, name: '8 GB DDR4 3200MHz', score: 35, price: 350000 },
  { tier: 3, name: '16 GB DDR4 Dual Channel', score: 65, price: 680000 },
  { tier: 4, name: '32 GB DDR5 6000MHz', score: 95, price: 1650000 },
  { tier: 5, name: '64 GB DDR5 RGB Extreme', score: 120, price: 3450000 }
];

const GAMES_CATALOG = [
  {
    id: 'chatting',
    name: '☕ Just Chatting & React',
    genre: 'IRL / Talkshow',
    price: 0,
    targetHours: 12,
    playtimeSource: 'Podcast & Talkshow Season (12 Jam)',
    minCpu: 1,
    minGpu: 1,
    minRam: 1,
    minSpecLabel: 'Core i3 / GT 730 / 4GB RAM',
    titlePreset: 'NGOBROL SANTAI + REACT VIDEO LUCU SUBSCRIBER 💬',
    viewerMult: 1.0,
    donationMult: 1.1,
    trollChance: 0.12,
    desc: 'Aplikasi ringan bawaan PC. Tamat 1 Season Marathon setelah 12 jam siaran!'
  },
  {
    id: 'minecraft',
    name: '⛏️ Minecraft Hardcore',
    genre: 'Sandbox Survival',
    price: 0,
    targetHours: 90,
    playtimeSource: 'Rata-rata Main Story / Full Hardcore (HLTB: ~90 Jam)',
    minCpu: 1,
    minGpu: 1,
    minRam: 1,
    minSpecLabel: 'Core i3 / GT 730 / 4GB RAM',
    titlePreset: 'HARI KE-100 HARDCORE! Bikin Kastil Diamond & Lawan Creeper 🧱',
    viewerMult: 1.15,
    donationMult: 1.15,
    trollChance: 0.13,
    desc: 'Game survival populer bawaan PC. Rata-rata tamat penuh ~90 jam.'
  },
  {
    id: 'horror',
    name: '👻 Pamali: Horor Jam 3 Pagi',
    genre: 'Survival Horror',
    price: 95000,
    targetHours: 6,
    playtimeSource: 'Rata-rata Tamat 4 Cerita Horor (HLTB: ~6 Jam)',
    minCpu: 2,
    minGpu: 2,
    minRam: 2,
    minSpecLabel: 'Ryzen 3 / RX 580 / 8GB RAM',
    titlePreset: 'JANGAN NONTON SENDIRIAN! Eksplorasi Rumah Angker Terseram 😱',
    viewerMult: 1.32,
    donationMult: 1.25,
    trollChance: 0.16,
    desc: 'Game horor lokal dengan pencahayaan realistis. Rata-rata tamat ~6 jam.'
  },
  {
    id: 'racing',
    name: '🏎️ Cyber Drift: Midnight GP',
    genre: 'Arcade Racing',
    price: 185000,
    targetHours: 18,
    playtimeSource: 'Rata-rata Career Street Racing (HLTB: ~18 Jam)',
    minCpu: 2,
    minGpu: 2,
    minRam: 3,
    minSpecLabel: 'Core i5 / GTX 1060 / 16GB RAM',
    titlePreset: 'TOP SPEED 380 KM/H! Balapan Liar Neon Tanpa Rem 🏁',
    viewerMult: 1.4,
    donationMult: 1.35,
    trollChance: 0.15,
    desc: 'Balapan kota neon berkecepatan tinggi. Rata-rata tamat career ~18 jam.'
  },
  {
    id: 'fps',
    name: '🎯 Valorant: Road to Radiant',
    genre: 'Tactical FPS',
    price: 250000,
    targetHours: 45,
    playtimeSource: 'Rata-rata Push Rank ke Radiant (HLTB: ~45 Jam)',
    minCpu: 3,
    minGpu: 3,
    minRam: 3,
    minSpecLabel: 'Ryzen 5 / RX 6600 / 16GB RAM',
    titlePreset: 'CLUTCH 1v5 SNIPER ONLY! Push Rank Radiant Indonesia 🎯',
    viewerMult: 1.52,
    donationMult: 1.45,
    trollChance: 0.22,
    desc: 'Game kompetitif FPS tinggi! Rata-rata grind tembus Radiant ~45 jam.'
  },
  {
    id: 'rdr2',
    name: '🤠 Red Dead Redemption 2',
    genre: 'Open World Western',
    price: 640000,
    targetHours: 50,
    playtimeSource: 'Rata-rata Main Story (HLTB: ~50 Jam)',
    minCpu: 3,
    minGpu: 3,
    minRam: 3,
    minSpecLabel: 'Ryzen 5 / RTX 3060 / 16GB RAM',
    titlePreset: 'PETUALANGAN ARTHUR MORGAN! Berburu & Duel Koboi Wild West 🐎',
    viewerMult: 1.72,
    donationMult: 1.65,
    trollChance: 0.14,
    desc: 'Mahakarya koboi Rockstar. Rata-rata Main Story di HowLongToBeat: 50 jam!'
  },
  {
    id: 'wukong',
    name: '🐒 Black Myth: Wukong',
    genre: 'Action RPG',
    price: 699000,
    targetHours: 36,
    playtimeSource: 'Rata-rata Main Story (HLTB: ~36 Jam)',
    minCpu: 4,
    minGpu: 4,
    minRam: 4,
    minSpecLabel: 'Core i5-13600K / RX 7800 XT / 32GB RAM',
    titlePreset: 'NO DAMAGE BOSS FIGHT! Lawan Jenderal Angin Hitam 🔥',
    viewerMult: 1.88,
    donationMult: 1.8,
    trollChance: 0.15,
    desc: 'Game AAA Unreal Engine 5. Rata-rata Main Story di HowLongToBeat: 36 jam!'
  },
  {
    id: 'eldenring',
    name: '⚔️ Elden Ring: Shadow of the Erdtree',
    genre: 'Soulslike Action RPG',
    price: 799000,
    targetHours: 85,
    playtimeSource: 'Rata-rata Base Game + DLC Erdtree (HLTB: ~85 Jam)',
    minCpu: 4,
    minGpu: 4,
    minRam: 4,
    minSpecLabel: 'Ryzen 7 7800X3D / RTX 4070 Ti / 32GB RAM',
    titlePreset: 'BOSS TERAKHIR TANPA SUMMON! Taklukkan Lands Between 🗡️🔥',
    viewerMult: 2.05,
    donationMult: 1.95,
    trollChance: 0.16,
    desc: 'Soulslike legendaris + ekspansi Shadow of the Erdtree. Rata-rata tamat: 85 jam!'
  },
  {
    id: 'gta6',
    name: '🌴 Grand Theft Auto VI (GTA VI)',
    genre: 'Next-Gen Open World',
    price: 1099000,
    targetHours: 65,
    playtimeSource: 'Rata-rata Story Campaign Leonida (Estimasi: ~65 Jam)',
    minCpu: 5,
    minGpu: 5,
    minRam: 4,
    minSpecLabel: 'Ryzen 9 9950X3D / RTX 5090 / 32GB RAM',
    titlePreset: 'EKSPLORASI VICE CITY & MISI HEIST GILA DI GTA VI!! 🚁🌴🔥',
    viewerMult: 2.45,
    donationMult: 2.35,
    trollChance: 0.18,
    desc: 'Game next-gen open-world paling ditunggu! Rata-rata cerita utama: 65 jam!'
  }
];

const FINALE_CLIMAX_CHAT = [
  'BENTAR LAGI TAMAT WOI!! JANGAN KEDIP 🔥🔥',
  'FINAL BOSS LAST HIT BANG!! GAS TERUS!!',
  'DETIK-DETIK ENDING BERSEJARAH DI LIVE INI 😱👏',
  'GILA PENONTON LANGSUNG MEMBLUDAK MAU LIHAT ENDING!!',
  'SEMANGAT BANG SISA BEBERAPA MENIT LAGI TAMAT!! ❤️🔥'
];

const FINALE_DONATION_MESSAGES = [
  'SAWERAN DETIK-DETIK TAMAT!! GAS TERUS BANG 🔥🏆',
  'NIH SAWERAN BUAT MERAYAKAN FINAL BOSS ENDING!!',
  'SULTAN IKUT NYAKSIIN GAME TAMAT!! MANTAP BANG 👑',
  'PENUTUPAN TERBAIK!! ABIS TAMAT GAS NEW GAME+ LAGI!'
];

const SHOPEE_CONSUMABLES = [
  {
    id: 'kopi',
    name: '☕ Kopi Susu Gula Aren Literan',
    price: 22000,
    energyRestore: 45,
    desc: 'Menambah +1 Stok Kopi di meja studio. Memulihkan +45% Energi saat Live!'
  },
  {
    id: 'nasipadang',
    name: '🍛 Paket Nasi Padang Rendang Sultan',
    price: 45000,
    energyRestore: 85,
    desc: 'Menambah +1 Stok Makanan Berat. Memulihkan +85% Energi Streamer sekaligus!'
  }
];

const SHOPEE_GEAR = [
  {
    id: 'mic',
    name: '🎙️ Mic Kondensor Studio Pro',
    desc: 'Suara jernih meningkatkan jumlah Subscriber baru & nominal Saweria.',
    baseCost: 450000,
    costMult: 1.85,
    level: 1,
    maxLevel: 6
  },
  {
    id: 'cam',
    name: '📷 Kamera Sony 4K & Ring Light',
    desc: 'Visual tajam menarik lebih banyak penonton baru setiap detik.',
    baseCost: 1250000,
    costMult: 1.9,
    level: 1,
    maxLevel: 6
  },
  {
    id: 'pc',
    name: '🌐 Modem Fiber Optic 1Gbps & Capture Card',
    desc: 'Meningkatkan batas maksimal penonton & mencegah gangguan internet.',
    baseCost: 950000,
    costMult: 1.95,
    level: 1,
    maxLevel: 6
  },
  {
    id: 'chair',
    name: '🪑 Kursi Gaming Secretlab Ergonomis',
    desc: 'Mengurangi kelelahan energi saat marathon live stream.',
    baseCost: 1850000,
    costMult: 1.8,
    level: 1,
    maxLevel: 6
  },
  {
    id: 'modbot',
    name: '🤖 NightBot Auto-Moderator',
    desc: 'Otomatis membersihkan komentar Hater & spam di Live Chat.',
    baseCost: 350000,
    costMult: 2.0,
    level: 0,
    maxLevel: 5
  }
];

const MILESTONES = [
  { subs: 100, title: 'FIRST 100 SUBSCRIBERS!', icon: '🌱', reward: 100000, badge: 'Newcomer Creator' },
  { subs: 1000, title: 'RISING CREATOR!', icon: '🌟', reward: 500000, badge: 'Rising Creator' },
  { subs: 10000, title: 'PARTNER YOUTUBE!', icon: '🎖️', reward: 2500000, badge: 'YouTube Partner' },
  { subs: 100000, title: 'SILVER PLAY BUTTON!', icon: '🥈', reward: 15000000, badge: 'Silver Creator' },
  { subs: 1000000, title: 'GOLD PLAY BUTTON!', icon: '🥇', reward: 75000000, badge: 'Gold Creator' },
  { subs: 10000000, title: 'DIAMOND PLAY BUTTON!', icon: '💎', reward: 350000000, badge: 'Diamond Legend' }
];

const GAME_CHAT_MESSAGES = {
  wukong: [
    'GILA KOMBO TONGKAT EMASNYA MULUS BANGET 🔥',
    'Hati-hati bos Jenderal Angin Hitam fase 2 bang!',
    'PERFECT DODGE-NYA RAPI PARAH!!',
    'Pake sihir Immobilize sekarang bang biar beku!'
  ],
  eldenring: [
    'GILA PARRY-NYA TEPAT WAKTU BANGET ⚔️🔥',
    'Awas serangan kombo pedang bosnya bang, roll ke samping!',
    'NO HIT BOSS ELDEN RING?! GOKIL SKILL DEWA!!'
  ],
  rdr2: [
    'PEMANDANGAN GUNUNG RDR2 GILA REALISTIS BANGET 🤠🐎',
    'DEAD EYE HEADSHOT 5 MUSUH SEKALIGUS!!',
    'Hati-hati disergap geng O’Driscoll di hutan bang!'
  ],
  gta6: [
    'GRAFIK VICE CITY GTA VI GILA KAYAK DUNIA NYATA 🌴🔥',
    'KEJAR-KEJARAN SAMA HELIKOPTER POLISI BINTANG 5 🚁🚓',
    'SULTAN VICE CITY LEWAT NIH SAWER TERUS BANG!!'
  ],
  fps: [
    'NICE AIM BANG!! AUTO HEADSHOT TERUS 🎯',
    '1v5 CLUTCH?! GOKIL REFLEKSNYA CEPET BANGET',
    'Crosshair-nya bagi kode dong banggg'
  ],
  minecraft: [
    'AWAS BELAKANG ADA CREEPER HIJAU BANG!! 💥',
    'Kastil diamond-nya megah banget gila 🧱',
    'Jangan sampe mati bang ini Hardcore hari ke-100!'
  ],
  horror: [
    'ITU DI POJOK LORONG ADA MATA MERAH WOI 😱',
    'Senternya kedip-kedip pertanda setannya deket!!',
    'KAGET PARAH WKWKWK MUKA ABANG PUCET 😂'
  ],
  racing: [
    'DRIFT DI TIKUNGAN NEON-NYA RAPI PARAH 🏎️💨',
    'PENCET NITRO SEKARANG BANG SALIP DEPAN!',
    '380 KM/H gak nabrak sama sekali gokil!!'
  ],
  chatting: [
    'Salfok sama setup RGB di belakang abang keren!',
    'React video kucing oren tadi ngakak banget 😂',
    'Baca komenku bang udah subscribe dari lama ❤️'
  ]
};

const VIEWER_NAMES = [
  'Rizky_Ganteng', 'SitiNurbaya99', 'BangJago_ID', 'WibuElit', 'DikaPratama',
  'NadiaCantik', 'GamerKentang', 'Sultan_BSD', 'AnakSenja', 'BocilEpep',
  'KucingOren', 'MasBayu', 'TehKotak', 'RajaMabar', 'IndoPride_01'
];

const NORMAL_MESSAGES = [
  'Halo bang! Absen dari Bandung hadir!',
  'Gokil skill-nya makin jago aja 🔥',
  'Baru subscribe nih bang, kontennya seru!',
  'Salam dari Surabaya bang, semangat live-nya!',
  'Gas teruss jangan kasih kendor!!'
];

const TROLL_MESSAGES = [
  'Huuu noob banget main gitu doang 👎',
  'Stream membosankan, pindah channel ah!',
  'SPAM BOT PROMO LINK >>>',
  'Lag parah burik 144p wkwk 🤮'
];

const DONATION_MESSAGES = [
  'Semangat bang! Buat jajan di Shopee!',
  'Gokil momen tadi! Nih saweran buat beli game Steam baru!',
  'Titip salam buat semua penonton live!',
  'SULTAN LEWAT! Terus berkarya bang!'
];

const AVATAR_CATALOG = [
  {
    id: 'pp_default',
    name: 'Starter Creator Red',
    tag: 'Bawaan Gratis',
    price: 0,
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><defs><linearGradient id="g_def" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f43f5e"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><rect width="100" height="100" fill="url(#g_def)"/><circle cx="50" cy="38" r="16" fill="#fff" opacity="0.92"/><path d="M22 86 C22 65 78 65 78 86" fill="#fff" opacity="0.92"/></svg>`
  },
  {
    id: 'pp_creeper',
    name: 'Pixel Miner Emerald',
    tag: 'Gaming Vibes',
    price: 65000,
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><rect width="100" height="100" fill="#15803d"/><rect x="18" y="22" width="22" height="22" fill="#052e16"/><rect x="60" y="22" width="22" height="22" fill="#052e16"/><rect x="40" y="44" width="20" height="26" fill="#052e16"/><rect x="28" y="54" width="12" height="26" fill="#052e16"/><rect x="60" y="54" width="12" height="26" fill="#052e16"/></svg>`
  },
  {
    id: 'pp_gojo',
    name: 'Six Eyes White Hair',
    tag: 'Anime Populer',
    price: 185000,
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><defs><radialGradient id="g_gojo" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#090d16"/></radialGradient></defs><rect width="100" height="100" fill="url(#g_gojo)"/><ellipse cx="50" cy="56" rx="24" ry="28" fill="#fde6d8"/><path d="M22 50 Q26 16 50 18 Q74 16 78 50 Q66 32 50 36 Q34 32 22 50 Z" fill="#f8fafc"/><path d="M20 42 L36 22 L46 34 L54 18 L64 34 L78 24 L80 46 Z" fill="#e2e8f0"/><ellipse cx="40" cy="53" rx="6" ry="4" fill="#38bdf8"/><ellipse cx="60" cy="53" rx="6" ry="4" fill="#38bdf8"/><circle cx="40" cy="53" r="2" fill="#e0f2fe"/><circle cx="60" cy="53" r="2" fill="#e0f2fe"/><path d="M43 69 Q50 74 57 69" stroke="#9f1239" stroke-width="2.5" fill="none"/></svg>`
  },
  {
    id: 'pp_cyber',
    name: 'Cyber Neon Samurai',
    tag: 'Esports Pro',
    price: 450000,
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><rect width="100" height="100" fill="#09090b"/><polygon points="50,12 82,36 74,84 26,84 18,36" fill="#18181b" stroke="#22d3ee" stroke-width="3"/><rect x="28" y="42" width="44" height="12" rx="4" fill="#f43f5e"/><line x1="20" y1="26" x2="80" y2="26" stroke="#a855f7" stroke-width="3"/></svg>`
  },
  {
    id: 'pp_wukong',
    name: 'Sun Wukong Golden Sage',
    tag: 'Mythic Edition',
    price: 1200000,
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><defs><radialGradient id="g_wuk" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#78350f"/><stop offset="100%" stop-color="#1c1917"/></radialGradient></defs><rect width="100" height="100" fill="url(#g_wuk)"/><circle cx="50" cy="54" r="24" fill="#7c2d12"/><ellipse cx="50" cy="58" rx="17" ry="18" fill="#fdba74"/><path d="M28 42 Q50 34 72 42" stroke="#fbbf24" stroke-width="5" fill="none"/><path d="M36 36 Q22 14 14 10" stroke="#ef4444" stroke-width="4" fill="none"/><path d="M64 36 Q78 14 86 10" stroke="#ef4444" stroke-width="4" fill="none"/><circle cx="43" cy="54" r="3" fill="#fef08a"/><circle cx="57" cy="54" r="3" fill="#fef08a"/></svg>`
  },
  {
    id: 'pp_sultan',
    name: 'Diamond Sultan Crown',
    tag: 'Sultan Eksklusif',
    price: 3500000,
    svg: `<svg viewBox="0 0 100 100" class="w-full h-full"><defs><linearGradient id="g_sul" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="50%" stop-color="#6366f1"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs><rect width="100" height="100" fill="url(#g_sul)"/><polygon points="20,70 26,34 42,50 50,24 58,50 74,34 80,70" fill="#fde047" stroke="#fff" stroke-width="2.5"/><rect x="20" y="72" width="60" height="10" rx="4" fill="#f59e0b"/></svg>`
  }
];

const BANNER_CATALOG = [
  {
    id: 'bn_default',
    name: 'Dark Studio Minimal',
    tag: 'Bawaan Gratis',
    price: 0,
    svg: `<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="w-full h-full"><defs><linearGradient id="b_def" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="50%" stop-color="#31102f"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="600" height="160" fill="url(#b_def)"/><circle cx="500" cy="80" r="110" fill="#f43f5e" opacity="0.14"/></svg>`
  },
  {
    id: 'bn_sixeyes',
    name: 'Infinite Blue Eyes Gaze',
    tag: 'Anime Style',
    price: 220000,
    svg: `<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="w-full h-full"><defs><linearGradient id="b_gojo" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94a3b8"/><stop offset="50%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#64748b"/></linearGradient></defs><rect width="600" height="160" fill="url(#b_gojo)"/><path d="M0 0 L600 0 L600 58 Q450 92 300 48 Q150 92 0 58 Z" fill="#f8fafc"/><ellipse cx="220" cy="76" rx="46" ry="22" fill="#0f172a"/><ellipse cx="380" cy="76" rx="46" ry="22" fill="#0f172a"/><circle cx="220" cy="76" r="17" fill="#38bdf8"/><circle cx="380" cy="76" r="17" fill="#38bdf8"/><circle cx="220" cy="76" r="7" fill="#e0f2fe"/><circle cx="380" cy="76" r="7" fill="#e0f2fe"/><rect x="155" y="92" width="125" height="44" rx="20" fill="#1d4ed8" opacity="0.88" stroke="#93c5fd" stroke-width="3"/><rect x="320" y="92" width="125" height="44" rx="20" fill="#1d4ed8" opacity="0.88" stroke="#93c5fd" stroke-width="3"/></svg>`
  },
  {
    id: 'bn_cybercity',
    name: 'Neon Cyber Drift Horizon',
    tag: 'Gaming RGB',
    price: 550000,
    svg: `<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="w-full h-full"><defs><linearGradient id="b_cyb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090d16"/><stop offset="50%" stop-color="#3b0764"/><stop offset="100%" stop-color="#be185d"/></linearGradient></defs><rect width="600" height="160" fill="url(#b_cyb)"/><circle cx="300" cy="115" r="56" fill="#f97316" opacity="0.85"/><line x1="0" y1="120" x2="600" y2="120" stroke="#22d3ee" stroke-width="3"/><line x1="0" y1="138" x2="600" y2="138" stroke="#e879f9" stroke-width="2"/></svg>`
  },
  {
    id: 'bn_mythgold',
    name: 'Black Myth Golden Temple',
    tag: 'AAA Legend',
    price: 1450000,
    svg: `<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="w-full h-full"><defs><linearGradient id="b_myth" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#1c1917"/><stop offset="50%" stop-color="#78350f"/><stop offset="100%" stop-color="#1c1917"/></linearGradient></defs><rect width="600" height="160" fill="url(#b_myth)"/><circle cx="300" cy="80" r="64" fill="none" stroke="#fbbf24" stroke-width="4" opacity="0.75"/><line x1="80" y1="80" x2="520" y2="80" stroke="#fde047" stroke-width="6"/><rect x="70" y="74" width="36" height="12" fill="#f59e0b"/><rect x="494" y="74" width="36" height="12" fill="#f59e0b"/></svg>`
  },
  {
    id: 'bn_diamond',
    name: 'Diamond Creator VIP Banner',
    tag: 'Sultan VIP',
    price: 4200000,
    svg: `<svg viewBox="0 0 600 160" preserveAspectRatio="none" class="w-full h-full"><defs><linearGradient id="b_dia" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="50%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><rect width="600" height="160" fill="url(#b_dia)"/><polygon points="300,26 346,64 300,134 254,64" fill="#67e8f9" opacity="0.85" stroke="#fff" stroke-width="3"/></svg>`
  }
];

const WALLPAPER_CATALOG = [
  {
    id: 'wp_bloom',
    name: 'Windows 11 Dark Bloom',
    tag: 'Bawaan Gratis',
    price: 0,
    css: 'radial-gradient(circle at 22% 28%, rgba(56, 189, 248, 0.24) 0%, transparent 45%), radial-gradient(circle at 78% 70%, rgba(244, 63, 94, 0.20) 0%, transparent 48%), radial-gradient(circle at 52% 48%, rgba(99, 102, 241, 0.26) 0%, transparent 55%), linear-gradient(135deg, #060913 0%, #0d1528 50%, #080c17 100%)'
  },
  {
    id: 'wp_cyber',
    name: 'Cyberpunk Neon Tokyo',
    tag: 'RGB Setup',
    price: 120000,
    css: 'radial-gradient(circle at 20% 20%, rgba(236, 72, 153, 0.35) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.35) 0%, transparent 50%), linear-gradient(135deg, #090314 0%, #1e0936 50%, #051926 100%)'
  },
  {
    id: 'wp_wukong',
    name: 'Black Myth Golden Mist',
    tag: 'Mythic Gold',
    price: 380000,
    css: 'radial-gradient(circle at 50% 30%, rgba(245, 158, 11, 0.32) 0%, transparent 55%), radial-gradient(circle at 80% 75%, rgba(185, 28, 28, 0.28) 0%, transparent 50%), linear-gradient(135deg, #0c0a09 0%, #291808 50%, #09090b 100%)'
  },
  {
    id: 'wp_matrix',
    name: 'Emerald Hacker Grid',
    tag: 'Pro Coder',
    price: 650000,
    css: 'radial-gradient(circle at 30% 30%, rgba(16, 185, 129, 0.3) 0%, transparent 52%), radial-gradient(circle at 75% 70%, rgba(20, 184, 166, 0.25) 0%, transparent 50%), linear-gradient(135deg, #020d0a 0%, #06281e 50%, #030712 100%)'
  },
  {
    id: 'wp_vice',
    name: 'Vice City Sunset 80s',
    tag: 'Sultan Edition',
    price: 1250000,
    css: 'radial-gradient(circle at 50% 25%, rgba(251, 146, 60, 0.42) 0%, transparent 50%), radial-gradient(circle at 50% 80%, rgba(192, 38, 211, 0.35) 0%, transparent 55%), linear-gradient(180deg, #1e1b4b 0%, #701a75 50%, #9a3412 100%)'
  }
];

const COLLAB_PARTNERS = [
  {
    id: 'collab_bocil',
    name: 'BocilKematian_TV',
    tag: 'Mabar Kocak',
    avatar: '🤪',
    minSubs: 0,
    fee: 25000,
    viewerBoost: 1.35,
    lines: [
      'WKWKWK AWAS BELAKANG BANG JANGAN PANIK!!',
      'Chat ramein dong absen yang nonton dari awal 🔥',
      'Gila mabar hari ini seru parah sih!'
    ]
  },
  {
    id: 'collab_miaw',
    name: 'MiawKucing_ID',
    tag: 'Horor & Story',
    avatar: '🐱',
    minSubs: 500,
    fee: 85000,
    viewerBoost: 1.55,
    lines: [
      'Halo teman-teman! Seru banget hari ini mabar bareng!',
      'Tenang santai kita selesaikan pelan-pelan ya!',
      'Jangan lupa tombol like sama subscribe-nya guys!'
    ]
  },
  {
    id: 'collab_radiant',
    name: 'ProPlayer_Radiant',
    tag: 'Carry Ranked',
    avatar: '🎯',
    minSubs: 3000,
    fee: 240000,
    viewerBoost: 1.75,
    lines: [
      'Cover kiri bang, biar gue yang entry tengah!',
      'Nice clutch bro! Aim kita lagi on fire hari ini!',
      'Penontonnya tembus rekor baru nih gokil!'
    ]
  },
  {
    id: 'collab_sultan',
    name: 'RajaSultan_Gaming',
    tag: 'Sultan Collab',
    avatar: '👑',
    minSubs: 25000,
    fee: 750000,
    viewerBoost: 2.15,
    lines: [
      'Gaskeun mabar sampai pagi, penontonku udah pada merapat!',
      'Keren banget setup stream lu bro, makin sukses!',
      'Ayo chat kasih saweran buat tuan rumah kita!'
    ]
  }
];

const SPONSOR_TEMPLATES = [
  {
    brand: 'Warung Kopi Lokal',
    subject: 'Endorse Kopi Sachet & Cemilan Streamer',
    body: 'Halo Kak! Kami mencari kreator pemula untuk mempromosikan kopi sachet kami saat live streaming berlangsung.',
    minSubs: 50,
    taskType: 'live_seconds',
    taskTarget: 25,
    basePayout: 18000,
    scaleFactor: 0.16,
    subsBonus: 6,
    riskChance: 0,
    riskLabel: '✅ Aman & Resmi'
  },
  {
    brand: 'TopUpVoucher.id',
    subject: 'Partnership TopUp Diamond & Steam Wallet',
    body: 'Halo Kreator! Sebutkan kode promo TopUpVoucher.id selama sesi live kamu untuk mendapatkan komisi resmi.',
    minSubs: 250,
    taskType: 'live_seconds',
    taskTarget: 35,
    basePayout: 42000,
    scaleFactor: 0.28,
    subsBonus: 14,
    riskChance: 0,
    riskLabel: '✅ Aman & Resmi'
  },
  {
    brand: 'Rex Gaming Gear Indonesia',
    subject: 'Review & Endorse Mouse Mechanical RGB',
    body: 'Tim kami tertarik bekerja sama! Upload 1 video gameplay baru dengan mencantumkan gear Rex Gaming di deskripsi.',
    minSubs: 1000,
    taskType: 'upload_video',
    taskTarget: 1,
    basePayout: 95000,
    scaleFactor: 0.45,
    subsBonus: 30,
    riskChance: 0,
    riskLabel: '✅ Aman & Resmi'
  },
  {
    brand: 'ZEUS88_GACOR_PRO',
    subject: '[URGENT] Tawaran Sponsor Banner Bayaran Tinggi!!',
    body: 'Bosku! Pasang link situs kami selama 40 detik live stream kamu, bayaran cair setelah live beres!',
    minSubs: 600,
    taskType: 'live_seconds',
    taskTarget: 40,
    basePayout: 175000,
    scaleFactor: 0.85,
    subsBonus: 0,
    riskChance: 0.45,
    riskLabel: '⚠️ Berisiko Tinggi (45% Kena Teguran YouTube)'
  },
  {
    brand: 'KriptoCepatKaya_VIP',
    subject: 'Promosi Aplikasi Trading Auto-Profit 500%',
    body: 'Upload 1 video promosi aplikasi kami untuk bayaran besar. Hati-hati, beberapa kreator terkena teguran komunitas.',
    minSubs: 2500,
    taskType: 'upload_video',
    taskTarget: 1,
    basePayout: 320000,
    scaleFactor: 1.2,
    subsBonus: 0,
    riskChance: 0.50,
    riskLabel: '⚠️ Berisiko Tinggi (50% Kena Teguran Channel)'
  }
];

// --------------------------------------------------------------------------
// 3. CENTRAL OS & GAME STATE
// --------------------------------------------------------------------------
const os = {
  channelName: 'NusantaraGaming ID',
  channelBio: 'v Saweria Link Di Bawah • Live Gaming & Konten Seru',
  equippedAvatarId: 'pp_default',
  equippedBannerId: 'bn_default',
  ownedAvatars: ['pp_default'],
  ownedBanners: ['bn_default'],
  equippedWallpaperId: 'wp_bloom',
  ownedWallpapers: ['wp_bloom'],
  channelCustomizerOpen: false,
  channelCustomizerTab: 'avatar',
  subs: 0,
  danaBalance: 150000,
  saweriaPending: 0,
  saweriaTotal: 0,
  totalDonationCount: 0,
  ownedGames: ['chatting', 'minecraft'],
  selectedGameId: 'minecraft',
  gameProgress: {
    chatting: { minutesPlayed: 0, completions: 0 },
    minecraft: { minutesPlayed: 0, completions: 0 },
    horror: { minutesPlayed: 0, completions: 0 },
    racing: { minutesPlayed: 0, completions: 0 },
    fps: { minutesPlayed: 0, completions: 0 },
    rdr2: { minutesPlayed: 0, completions: 0 },
    wukong: { minutesPlayed: 0, completions: 0 },
    eldenring: { minutesPlayed: 0, completions: 0 },
    gta6: { minutesPlayed: 0, completions: 0 }
  },
  finaleClimaxAnnouncedFor: null,
  streamTitle: 'HARI KE-100 HARDCORE! Bikin Kastil Diamond & Lawan Creeper 🧱',
  energyDrinks: 2, // stok minuman/makanan energi di meja

  // Utility Bill (Listrik & WiFi)
  utilityBill: 0,
  billOverdueSeconds: 0,

  // Gmail Endorsements
  emails: [],
  sponsorCheckCooldown: 0,
  recentActivityTimer: 0,

  // Discord Collab & Trending Games
  trendingGames: ['minecraft', 'chatting'],
  activeCollabId: null,

  // YouTube Shorts
  availableClips: 1,
  shortsList: [],

  // PC Hardware Build (CPU & GPU bebas racik + RAM upgrade tier)
  pcSpecs: {
    equippedCpuId: 'cpu_i3_4130',
    equippedGpuId: 'gpu_gt730',
    ownedCpus: ['cpu_i3_4130'],
    ownedGpus: ['gpu_gt730'],
    ramTier: 1
  },
  shopeeFilters: {
    cpu: 'ALL',
    gpu: 'ALL'
  },

  saweriaHistory: [],
  danaTransactions: [
    {
      id: 1,
      title: 'Modal Awal Kreator DANA',
      type: 'in',
      amount: 150000,
      source: 'DANA Indonesia',
      time: 'Hari ini'
    }
  ],
  uploadedVideos: [],
  achievedMilestones: [],

  // In-Game Time (1 detik real life = 1 menit di game, mulai pukul 08:00 Hari 1)
  gameMinutes: 480,

  // Live Stream Session State
  isLive: false,
  streamSeconds: 0,
  viewers: 0,
  peakViewers: 0,
  hype: 55,
  energy: 100,
  sessionNewSubs: 0,
  sessionSaweria: 0,
  activeTrollCount: 0,
  donationCooldown: 0,

  // Streamer Avatar Animation
  avatarMood: 'idle',
  avatarMoodTimer: 0,

  // Crisis & QTE
  activeCrisis: null,
  qteActive: false,
  qteNeedlePos: 0,
  qteDir: 1,
  qteZoneStart: 42,
  qteZoneWidth: 18,

  // Window Manager State
  zCounter: 30,
  windows: {
    youtube: { open: true, minimized: false, maximized: false },
    steam: { open: false, minimized: true, maximized: false },
    saweria: { open: false, minimized: true, maximized: false },
    dana: { open: false, minimized: true, maximized: false },
    shopee: { open: false, minimized: true, maximized: false },
    pcspecs: { open: false, minimized: true, maximized: false },
    gmail: { open: false, minimized: true, maximized: false },
    discord: { open: false, minimized: true, maximized: false }
  }
};

// --------------------------------------------------------------------------
// 4. FORMATTING, PC SPEC EVALUATOR & WINDOWS NOTIFICATIONS
// --------------------------------------------------------------------------
function getInstalledHardware() {
  const cpu = CPU_CATALOG.find(c => c.id === os.pcSpecs.equippedCpuId) || CPU_CATALOG[0];
  const gpu = GPU_CATALOG.find(g => g.id === os.pcSpecs.equippedGpuId) || GPU_CATALOG[0];
  const ram = RAM_TIERS.find(r => r.tier === os.pcSpecs.ramTier) || RAM_TIERS[0];
  const totalScore = cpu.score + gpu.score + ram.score;
  return { cpu, gpu, ram, totalScore };
}

function evaluateGameSpecCompatibility(gameItem) {
  const hw = getInstalledHardware();
  const cpuOk = hw.cpu.tier >= gameItem.minCpu;
  const gpuOk = hw.gpu.tier >= gameItem.minGpu;
  const ramOk = hw.ram.tier >= gameItem.minRam;
  const isSmooth = cpuOk && gpuOk && ramOk;

  const bottlenecks = [];
  if (!cpuOk) bottlenecks.push('CPU');
  if (!gpuOk) bottlenecks.push('GPU');
  if (!ramOk) bottlenecks.push('RAM');

  const deficit =
    Math.max(0, gameItem.minCpu - hw.cpu.tier) +
    Math.max(0, gameItem.minGpu - hw.gpu.tier) +
    Math.max(0, gameItem.minRam - hw.ram.tier);

  const surplus =
    Math.max(0, hw.cpu.tier - gameItem.minCpu) +
    Math.max(0, hw.gpu.tier - gameItem.minGpu) +
    Math.max(0, hw.ram.tier - gameItem.minRam);

  const estimatedFps = isSmooth
    ? Math.min(144, 60 + surplus * 14)
    : Math.max(8, 26 - deficit * 5);

  return { isSmooth, cpuOk, gpuOk, ramOk, bottlenecks, estimatedFps };
}

function ensureGameProgressRecord(gameId) {
  if (!os.gameProgress || typeof os.gameProgress !== 'object') {
    os.gameProgress = {};
  }
  if (!os.gameProgress[gameId]) {
    os.gameProgress[gameId] = { minutesPlayed: 0, completions: 0 };
  }
  return os.gameProgress[gameId];
}

function formatHoursMinutes(totalMinutes) {
  const safeMins = Math.max(0, Math.floor(totalMinutes || 0));
  const h = Math.floor(safeMins / 60);
  const m = safeMins % 60;
  return `${h}j ${m.toString().padStart(2, '0')}m`;
}

function getGameCompletionStatus(gameId) {
  const g = GAMES_CATALOG.find(item => item.id === gameId) || GAMES_CATALOG[0];
  const rec = ensureGameProgressRecord(g.id);
  const targetMinutes = (g.targetHours || 10) * 60;
  const playedMinutes = Math.min(targetMinutes, Math.max(0, rec.minutesPlayed || 0));
  const remainingMinutes = Math.max(0, targetMinutes - playedMinutes);
  const pct = Math.min(100, (playedMinutes / targetMinutes) * 100);
  // Finale Climax triggers when <= 15 in-game minutes remain before completion
  const isFinaleClimax = remainingMinutes > 0 && remainingMinutes <= 15;
  return {
    game: g,
    playedMinutes,
    targetMinutes,
    remainingMinutes,
    pct,
    completions: rec.completions || 0,
    isFinaleClimax
  };
}

function closeGameCompleteModal() {
  const modal = document.getElementById('game-complete-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function handleGameCompleted(gameItem) {
  const rec = ensureGameProgressRecord(gameItem.id);
  rec.completions = (rec.completions || 0) + 1;
  // Reset progress back to 0 so the game can be replayed from 0% anytime!
  rec.minutesPlayed = 0;
  os.finaleClimaxAnnouncedFor = null;

  // Big rewards for completing the game on stream!
  const subBonus = Math.max(
    25,
    Math.round((gameItem.targetHours * 10 + Math.pow(os.subs, 0.52) * 2.2) * gameItem.viewerMult)
  );
  os.subs += subBonus;
  os.sessionNewSubs += subBonus;
  os.hype = 100;
  os.availableClips += 2;
  os.viewers += Math.max(15, Math.round(os.viewers * 0.25 + gameItem.targetHours * 1.5));
  if (os.viewers > os.peakViewers) os.peakViewers = os.viewers;

  sfx.playFanfare();
  setAvatarMood('hype', 3.5);
  addChatMessage({
    type: 'system',
    text: `🏆 GAME TAMAT!! ${gameItem.name} selesai (${gameItem.targetHours} Jam) — Tamat ke-${rec.completions}! +${subBonus} Subs & Progres kembali ke 0%!`
  });
  spawnFloatingPopup(`🏆 GAME TAMAT! +${subBonus} Subs!`, 'text-emerald-300 text-base', 0.5, 0.34);

  // Trigger celebratory Saweria donation
  triggerSaweriaDonation(true);

  // Populate and show Game Complete Modal
  const tagEl = document.getElementById('gc-modal-tag');
  const titleEl = document.getElementById('gc-modal-title');
  const descEl = document.getElementById('gc-modal-desc');
  const rewardsEl = document.getElementById('gc-modal-rewards');
  const modalEl = document.getElementById('game-complete-modal');

  if (tagEl) tagEl.textContent = `🏆 GAME TAMAT • TAMAT KE-${rec.completions}`;
  if (titleEl) titleEl.textContent = `${gameItem.name.toUpperCase()} TAMAT!`;
  if (descEl) {
    descEl.textContent = `Gokil! Kamu menamatkan ${gameItem.name} setelah total ${gameItem.targetHours} jam streaming! Penonton dan saweran meledak merayakan ending!`;
  }
  if (rewardsEl) {
    rewardsEl.innerHTML = `
      <div>🎉 +${formatCompact(subBonus)} Subscribers Baru</div>
      <div>📱 +2 Bahan Klip YouTube Shorts Viral</div>
      <div>🎁 Bonus Saweria Ending Perayaan!</div>
    `;
  }
  if (modalEl) {
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
  }

  checkMilestones();
  renderYouTubeOwnedGames();
  renderSteamCatalog();
  renderPcSpecsApp();
  syncAllBalancesUI();
  saveGameProgress(false);
}

function formatRupiah(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function formatCompact(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(2) + ' Jt';
  if (num >= 10000) return (num / 1000).toFixed(1) + ' Rb';
  return Math.round(num).toLocaleString('id-ID');
}

function getInGameClockParts() {
  const totalMins = Math.floor(os.gameMinutes || 0);
  const dayNumber = Math.floor(totalMins / 1440) + 1;
  const minsInDay = totalMins % 1440;
  const hours = Math.floor(minsInDay / 60).toString().padStart(2, '0');
  const mins = (minsInDay % 60).toString().padStart(2, '0');
  return { dayNumber, hours, mins, timeStr: `${hours}:${mins}` };
}

function getTimeStr() {
  const c = getInGameClockParts();
  return `H${c.dayNumber} • ${c.timeStr}`;
}

function showWinToast(icon, title, desc) {
  const toast = document.getElementById('win-toast');
  document.getElementById('toast-icon').textContent = icon;
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-desc').textContent = desc;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
  }, 2800);
}

function spawnFloatingPopup(text, colorClass = 'text-emerald-400', xRatio = 0.5, yRatio = 0.4) {
  const el = document.createElement('div');
  el.className = `float-popup text-xs sm:text-sm ${colorClass}`;
  el.style.left = `${(xRatio + (Math.random() - 0.5) * 0.1) * 100}vw`;
  el.style.top = `${(yRatio + (Math.random() - 0.5) * 0.06) * 100}vh`;
  el.textContent = text;
  document.getElementById('popup-layer').appendChild(el);
  setTimeout(() => el.remove(), 1060);
}

function setAvatarMood(mood, duration = 1.6) {
  os.avatarMood = mood;
  os.avatarMoodTimer = duration;
}

// --------------------------------------------------------------------------
// 5. WINDOWS OS WINDOW MANAGER (OPEN, CLOSE, MINIMIZE, MAXIMIZE, DRAG)
// --------------------------------------------------------------------------
function focusWindow(appId) {
  os.zCounter++;
  const win = document.getElementById(`win-${appId}`);
  if (win) win.style.zIndex = os.zCounter;
}

function openApp(appId) {
  sfx.init();
  sfx.playClick(580);
  const win = document.getElementById(`win-${appId}`);
  if (!win) return;

  os.windows[appId].open = true;
  os.windows[appId].minimized = false;
  win.classList.remove('minimized');
  focusWindow(appId);
  updateTaskbarUI();

  if (appId === 'youtube') {
    setTimeout(resizeStudioCanvas, 30);
    renderYouTubeOwnedGames();
  } else if (appId === 'steam') {
    renderSteamCatalog();
  } else if (appId === 'saweria') {
    renderSaweriaApp();
  } else if (appId === 'dana') {
    renderDanaApp();
  } else if (appId === 'shopee') {
    renderShopeeApp();
  } else if (appId === 'pcspecs') {
    renderPcSpecsApp();
  } else if (appId === 'gmail') {
    renderGmailApp();
  } else if (appId === 'discord') {
    renderDiscordApp();
  }
}

function minimizeApp(appId) {
  sfx.init();
  sfx.playClick(420);
  const win = document.getElementById(`win-${appId}`);
  if (!win) return;
  os.windows[appId].minimized = true;
  win.classList.add('minimized');
  updateTaskbarUI();
}

function closeApp(appId) {
  sfx.init();
  sfx.playClick(380);
  const win = document.getElementById(`win-${appId}`);
  if (!win) return;
  os.windows[appId].open = false;
  os.windows[appId].minimized = true;
  win.classList.add('minimized');
  updateTaskbarUI();
}

function toggleMaximizeApp(appId) {
  sfx.init();
  sfx.playClick(520);
  const win = document.getElementById(`win-${appId}`);
  if (!win) return;
  os.windows[appId].maximized = !os.windows[appId].maximized;
  win.classList.toggle('maximized', os.windows[appId].maximized);
  focusWindow(appId);
  if (appId === 'youtube') setTimeout(resizeStudioCanvas, 50);
}

function handleTaskbarClick(appId) {
  const st = os.windows[appId];
  if (!st.open || st.minimized) {
    openApp(appId);
  } else {
    minimizeApp(appId);
  }
}

function toggleStartMenu(forceState) {
  const menu = document.getElementById('start-menu');
  const show = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');
  menu.classList.toggle('hidden', !show);
}

function updateTaskbarUI() {
  ['youtube', 'steam', 'saweria', 'dana', 'shopee', 'pcspecs', 'gmail', 'discord'].forEach(id => {
    const btn = document.getElementById(`tb-${id}`);
    const dot = document.getElementById(`tb-dot-${id}`);
    const st = os.windows[id];
    if (!btn || !dot) return;

    if (st.open && !st.minimized) {
      btn.classList.add('bg-white/15');
      dot.classList.remove('hidden');
    } else if (st.open && st.minimized) {
      btn.classList.remove('bg-white/15');
      dot.classList.remove('hidden');
    } else {
      btn.classList.remove('bg-white/15');
      dot.classList.add('hidden');
    }
  });
}

// Draggable Windows Setup
function initDraggableWindows() {
  document.querySelectorAll('.os-window').forEach(win => {
    win.addEventListener('mousedown', () => {
      const id = win.id.replace('win-', '');
      focusWindow(id);
    });
  });

  document.querySelectorAll('.win-titlebar').forEach(bar => {
    bar.addEventListener('mousedown', (e) => {
      if (e.target.tagName === 'BUTTON') return;
      const appId = bar.dataset.win;
      const win = document.getElementById(`win-${appId}`);
      if (!win || os.windows[appId].maximized || window.innerWidth <= 768) return;

      focusWindow(appId);
      const startX = e.clientX;
      const startY = e.clientY;
      const origLeft = win.offsetLeft;
      const origTop = win.offsetTop;

      function onMove(ev) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const newLeft = Math.max(0, Math.min(window.innerWidth - 180, origLeft + dx));
        const newTop = Math.max(0, Math.min(window.innerHeight - 90, origTop + dy));
        win.style.left = `${newLeft}px`;
        win.style.top = `${newTop}px`;
      }

      function onUp() {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      }

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    });
  });
}

// --------------------------------------------------------------------------
// 6. DANA & SAWERIA FINANCIAL SYSTEM
// --------------------------------------------------------------------------
function addDanaTransaction(title, type, amount, source) {
  if (type === 'in') {
    os.danaBalance += amount;
  } else {
    os.danaBalance = Math.max(0, os.danaBalance - amount);
  }

  os.danaTransactions.unshift({
    id: Date.now() + Math.random(),
    title,
    type,
    amount,
    source,
    time: getTimeStr()
  });

  if (os.danaTransactions.length > 30) os.danaTransactions.pop();
  syncAllBalancesUI();
}

function withdrawSaweriaToDana() {
  sfx.init();
  if (os.saweriaPending <= 0) {
    showWinToast('🎁', 'Saweria Kosong', 'Belum ada saldo donasi yang bisa ditarik ke DANA.');
    return;
  }

  const amount = os.saweriaPending;
  os.saweriaPending = 0;
  addDanaTransaction('Pencairan Donasi Saweria', 'in', amount, 'Saweria.co');

  sfx.playCashRegister();
  showWinToast('💳', 'Pencairan DANA Berhasil!', `${formatRupiah(amount)} telah masuk ke saldo DANA kamu!`);
  spawnFloatingPopup(`+${formatRupiah(amount)} ke DANA!`, 'text-sky-300', 0.5, 0.4);

  renderSaweriaApp();
  renderDanaApp();
  syncAllBalancesUI();
}

function renderSaweriaApp() {
  document.getElementById('saweria-pending-display').textContent = formatRupiah(os.saweriaPending);
  document.getElementById('saweria-total-display').textContent = formatRupiah(os.saweriaTotal);

  const list = document.getElementById('saweria-history-list');
  if (os.saweriaHistory.length === 0) {
    list.innerHTML = `<div class="text-xs text-slate-400 bg-slate-900/70 border border-white/5 rounded-xl p-4 text-center">Belum ada saweran masuk. Mulai Live Streaming di YouTube untuk menerima donasi penonton!</div>`;
    return;
  }

  list.innerHTML = os.saweriaHistory.map(item => `
    <div class="rounded-xl bg-slate-900/90 border border-amber-400/25 p-3 flex items-start justify-between gap-3">
      <div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-extrabold text-amber-300">${item.sender}</span>
          <span class="text-[10px] text-slate-500 font-mono-code">${item.time}</span>
        </div>
        <div class="text-xs text-slate-200 mt-0.5">${item.message}</div>
      </div>
      <div class="font-mono-code text-xs font-extrabold text-emerald-400 shrink-0">+${formatRupiah(item.amount)}</div>
    </div>
  `).join('');
}

function renderDanaApp() {
  document.getElementById('dana-balance-display').textContent = formatRupiah(os.danaBalance);
  document.getElementById('dana-account-name').textContent = os.channelName;

  const list = document.getElementById('dana-tx-list');
  list.innerHTML = os.danaTransactions.map(tx => `
    <div class="rounded-xl bg-slate-900/90 border border-white/10 p-3 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0 ${
          tx.type === 'in' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
        }">
          ${tx.type === 'in' ? '⬇️' : '⬆️'}
        </div>
        <div class="min-w-0">
          <div class="text-xs font-bold text-white truncate">${tx.title}</div>
          <div class="text-[10px] text-slate-400">${tx.source} • ${tx.time}</div>
        </div>
      </div>
      <div class="font-mono-code text-xs font-extrabold shrink-0 ${tx.type === 'in' ? 'text-emerald-400' : 'text-rose-400'}">
        ${tx.type === 'in' ? '+' : '-'}${formatRupiah(tx.amount)}
      </div>
    </div>
  `).join('');
}

// --------------------------------------------------------------------------
// 7. STEAM STORE & LIBRARY SYSTEM
// --------------------------------------------------------------------------
function renderSteamCatalog() {
  document.getElementById('steam-dana-balance').textContent = formatRupiah(os.danaBalance);
  const grid = document.getElementById('steam-catalog-grid');
  grid.innerHTML = '';

  GAMES_CATALOG.forEach(gameItem => {
    const owned = os.ownedGames.includes(gameItem.id);
    const canAfford = os.danaBalance >= gameItem.price;
    const compat = evaluateGameSpecCompatibility(gameItem);

    const card = document.createElement('div');
    card.className = `rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 ${
      owned
        ? 'bg-[#16202d] border-emerald-400/40'
        : 'bg-[#171a21] border-sky-400/20'
    }`;

    card.innerHTML = `
      <div>
        <div class="flex items-start justify-between gap-2">
          <div class="text-xs sm:text-sm font-extrabold text-white">${gameItem.name}</div>
          <span class="px-2 py-0.5 rounded bg-sky-500/20 text-[9px] font-bold text-sky-300 shrink-0">${gameItem.genre}</span>
        </div>
        <p class="text-[11px] text-slate-300 mt-1.5 leading-relaxed">${gameItem.desc}</p>
        <div class="mt-2 px-2.5 py-1.5 rounded-lg text-[10px] font-mono-code flex items-center justify-between gap-2 bg-amber-500/10 border border-amber-400/25 text-amber-200">
          <span>⏱️ Tamat: <strong>${gameItem.targetHours} Jam</strong> (${formatHoursMinutes(getGameCompletionStatus(gameItem.id).playedMinutes)})</span>
          <span class="font-extrabold text-emerald-300 shrink-0">${getGameCompletionStatus(gameItem.id).completions > 0 ? `🏆 Tamat ${getGameCompletionStatus(gameItem.id).completions}x` : `${getGameCompletionStatus(gameItem.id).pct.toFixed(0)}%`}</span>
        </div>
        <div class="mt-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-mono-code flex items-center justify-between gap-2 ${
          compat.isSmooth
            ? 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-300'
            : 'bg-rose-500/15 border border-rose-400/35 text-rose-300'
        }">
          <span>Min: ${gameItem.minSpecLabel}</span>
          <span class="font-extrabold shrink-0">${compat.isSmooth ? `✅ ${compat.estimatedFps} FPS` : `⚠️ NGELAG (${compat.estimatedFps} FPS)`}</span>
        </div>
      </div>
      <div class="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
        <div class="text-[10px] font-mono-code text-slate-300">
          👁️ x${gameItem.viewerMult} • 🎁 x${gameItem.donationMult}
        </div>
        ${
          owned
            ? `<span class="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold">✓ Di Koleksi</span>`
            : `<button class="px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                canAfford
                  ? 'bg-[#5c7e10] hover:bg-[#75a114] text-white shadow'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }" ${!canAfford ? 'disabled' : ''}>
                Beli • ${formatRupiah(gameItem.price)}
              </button>`
        }
      </div>
    `;

    if (!owned && canAfford) {
      card.querySelector('button').onclick = () => buySteamGame(gameItem);
    }
    grid.appendChild(card);
  });
}

function buySteamGame(gameItem) {
  sfx.init();
  if (os.ownedGames.includes(gameItem.id) || os.danaBalance < gameItem.price) return;

  os.ownedGames.push(gameItem.id);
  addDanaTransaction(`Beli Game: ${gameItem.name}`, 'out', gameItem.price, 'Steam Store');
  selectYouTubeGame(gameItem.id, true);

  const compat = evaluateGameSpecCompatibility(gameItem);
  sfx.playCashRegister();
  if (!compat.isSmooth) {
    showWinToast('⚠️', 'Game Dibeli — Spek PC Kurang!', `Kurang ${compat.bottlenecks.join(' & ')}! Upgrade di Shopee agar live tidak ngelag!`);
  } else {
    showWinToast('🎮', 'Game Dibeli di Steam!', `${gameItem.name} siap dimainkan lancar (${compat.estimatedFps} FPS)!`);
  }
  renderSteamCatalog();
  renderYouTubeOwnedGames();
}

// --------------------------------------------------------------------------
// 8. SHOPEE STORE & CEK SPEK PC SYSTEM
// --------------------------------------------------------------------------
function getGearCost(gear) {
  return Math.round(gear.baseCost * Math.pow(gear.costMult, gear.level));
}

function setShopeeHardwareFilter(partType, brand) {
  sfx.init();
  sfx.playClick(520);
  os.shopeeFilters[partType] = brand;
  renderShopeeApp();
}

function buyOrEquipCpu(cpuId) {
  sfx.init();
  const item = CPU_CATALOG.find(c => c.id === cpuId);
  if (!item) return;

  const alreadyOwned = os.pcSpecs.ownedCpus.includes(cpuId);
  if (alreadyOwned) {
    os.pcSpecs.equippedCpuId = cpuId;
    sfx.playClick(620);
    showWinToast('🧠', 'Processor Diganti!', `${item.name} sekarang terpasang di PC kamu!`);
  } else {
    if (os.danaBalance < item.price) return;
    os.pcSpecs.ownedCpus.push(cpuId);
    os.pcSpecs.equippedCpuId = cpuId;
    addDanaTransaction(`Beli CPU: ${item.name}`, 'out', item.price, 'Shopee Komputer');
    sfx.playCashRegister();
    showWinToast('🧠', 'CPU Baru Terpasang!', `${item.name} berhasil dibeli & dipasang ke PC!`);
  }

  renderShopeeApp();
  renderPcSpecsApp();
  renderYouTubeOwnedGames();
  renderSteamCatalog();
  syncAllBalancesUI();
}

function buyOrEquipGpu(gpuId) {
  sfx.init();
  const item = GPU_CATALOG.find(g => g.id === gpuId);
  if (!item) return;

  const alreadyOwned = os.pcSpecs.ownedGpus.includes(gpuId);
  if (alreadyOwned) {
    os.pcSpecs.equippedGpuId = gpuId;
    sfx.playClick(620);
    showWinToast('🎞️', 'Kartu Grafis Diganti!', `${item.name} sekarang terpasang di PC kamu!`);
  } else {
    if (os.danaBalance < item.price) return;
    os.pcSpecs.ownedGpus.push(gpuId);
    os.pcSpecs.equippedGpuId = gpuId;
    addDanaTransaction(`Beli GPU: ${item.name}`, 'out', item.price, 'Shopee Komputer');
    sfx.playCashRegister();
    showWinToast('🎞️', 'GPU Baru Terpasang!', `${item.name} berhasil dibeli & dipasang ke PC!`);
  }

  renderShopeeApp();
  renderPcSpecsApp();
  renderYouTubeOwnedGames();
  renderSteamCatalog();
  syncAllBalancesUI();
}

function upgradeRamTier() {
  sfx.init();
  const nextRam = RAM_TIERS.find(r => r.tier === os.pcSpecs.ramTier + 1);
  if (!nextRam || os.danaBalance < nextRam.price) return;

  os.pcSpecs.ramTier = nextRam.tier;
  addDanaTransaction(`Upgrade RAM: ${nextRam.name}`, 'out', nextRam.price, 'Shopee Komputer');
  sfx.playCashRegister();
  showWinToast('⚡', 'Upgrade RAM Terpasang!', `${nextRam.name} berhasil dipasang ke PC!`);

  renderShopeeApp();
  renderPcSpecsApp();
  renderYouTubeOwnedGames();
  renderSteamCatalog();
  syncAllBalancesUI();
}

function renderShopeeApp() {
  document.getElementById('shopee-dana-balance').textContent = formatRupiah(os.danaBalance);
  const hw = getInstalledHardware();

  // 1. Render Active PC Build Summary (Left 7 cols) + RAM Upgrade Card (Right 5 cols)
  const summaryAndRam = document.getElementById('shopee-pc-summary-and-ram');
  if (summaryAndRam) {
    const nextRam = RAM_TIERS.find(r => r.tier === os.pcSpecs.ramTier + 1);
    const canAffordRam = nextRam && os.danaBalance >= nextRam.price;

    summaryAndRam.innerHTML = `
      <div class="lg:col-span-7 rounded-xl bg-slate-900/95 border border-white/10 p-3.5 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">🛠️ Rakitan PC Terpasang Saat Ini</span>
          <span class="font-mono-code text-[11px] font-bold text-emerald-300">Skor PC: ${hw.totalScore} pts</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
          <div class="rounded-lg bg-slate-950/90 border border-sky-400/25 p-2">
            <div class="text-[9px] font-bold text-sky-300 uppercase">CPU (Lv.${hw.cpu.tier})</div>
            <div class="font-extrabold text-white truncate mt-0.5">${hw.cpu.name}</div>
          </div>
          <div class="rounded-lg bg-slate-950/90 border border-emerald-400/25 p-2">
            <div class="text-[9px] font-bold text-emerald-300 uppercase">GPU (Lv.${hw.gpu.tier})</div>
            <div class="font-extrabold text-white truncate mt-0.5">${hw.gpu.name}</div>
          </div>
          <div class="rounded-lg bg-slate-950/90 border border-amber-400/25 p-2">
            <div class="text-[9px] font-bold text-amber-300 uppercase">RAM (Tier ${hw.ram.tier}/5)</div>
            <div class="font-extrabold text-white truncate mt-0.5">${hw.ram.name}</div>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 rounded-xl bg-slate-900/95 border border-amber-400/30 p-3.5 flex flex-col justify-between gap-2">
        <div>
          <div class="flex items-center justify-between gap-1">
            <span class="text-[11px] font-extrabold text-orange-300">⚡ Upgrade Memori (RAM)</span>
            <span class="px-2 py-0.5 rounded bg-amber-500/20 text-[10px] font-mono-code font-bold text-amber-300">Tier ${os.pcSpecs.ramTier}/5</span>
          </div>
          <div class="text-[11px] text-slate-300 mt-1">
            ${nextRam ? `Berikutnya: <strong class="text-white">${nextRam.name}</strong>` : '<span class="text-emerald-400 font-bold">✓ Kapasitas RAM Maksimal!</span>'}
          </div>
        </div>
        ${
          nextRam
            ? `<button onclick="upgradeRamTier()" class="w-full py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                canAffordRam ? 'bg-[#ee4d2d] hover:bg-[#ff6040] text-white shadow' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }" ${!canAffordRam ? 'disabled' : ''}>
                Upgrade RAM • ${formatRupiah(nextRam.price)}
              </button>`
            : `<button class="w-full py-2 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-500" disabled>MAX RAM TIER</button>`
        }
      </div>
    `;
  }

  // Update Filter Tab Buttons Styling
  ['ALL', 'Intel', 'AMD'].forEach(b => {
    const el = document.getElementById(`filter-cpu-${b}`);
    if (el) {
      el.className = os.shopeeFilters.cpu === b
        ? 'px-2 py-0.5 rounded bg-sky-500 text-slate-950 cursor-pointer'
        : 'px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer';
    }
  });
  ['ALL', 'NVIDIA', 'AMD'].forEach(b => {
    const el = document.getElementById(`filter-gpu-${b}`);
    if (el) {
      el.className = os.shopeeFilters.gpu === b
        ? 'px-2 py-0.5 rounded bg-emerald-500 text-slate-950 cursor-pointer'
        : 'px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer';
    }
  });

  // 2. Render Free-Choice CPU Catalog
  const cpuGrid = document.getElementById('shopee-cpu-catalog');
  if (cpuGrid) {
    const filteredCpus = CPU_CATALOG.filter(c => os.shopeeFilters.cpu === 'ALL' || c.brand === os.shopeeFilters.cpu);
    cpuGrid.innerHTML = filteredCpus.map(cpu => {
      const isEquipped = os.pcSpecs.equippedCpuId === cpu.id;
      const isOwned = os.pcSpecs.ownedCpus.includes(cpu.id);
      const canAfford = os.danaBalance >= cpu.price;
      const brandColor = cpu.brand === 'Intel' ? 'bg-sky-500/20 text-sky-300' : 'bg-rose-500/20 text-rose-300';

      let actionBtn = '';
      if (isEquipped) {
        actionBtn = `<button class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-emerald-500/25 border border-emerald-400/40 text-emerald-300" disabled>✅ Terpasang di PC</button>`;
      } else if (isOwned) {
        actionBtn = `<button onclick="buyOrEquipCpu('${cpu.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-sky-600 hover:bg-sky-500 text-white cursor-pointer">🔧 Pasang ke PC</button>`;
      } else {
        actionBtn = `<button onclick="buyOrEquipCpu('${cpu.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
          canAfford ? 'bg-[#ee4d2d] hover:bg-[#ff6040] text-white shadow' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }" ${!canAfford ? 'disabled' : ''}>Beli • ${formatRupiah(cpu.price)}</button>`;
      }

      return `
        <div class="rounded-xl bg-slate-900/95 border ${isEquipped ? 'border-emerald-400/50' : 'border-white/10'} p-3 flex flex-col justify-between gap-2">
          <div>
            <div class="flex items-center justify-between gap-1">
              <span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold ${brandColor}">${cpu.brand}</span>
              <span class="text-[10px] font-mono-code font-bold text-amber-300">Power Lv.${cpu.tier}</span>
            </div>
            <div class="text-xs font-extrabold text-white mt-1">${cpu.name}</div>
            <div class="text-[10px] text-slate-400 mt-0.5">${cpu.specs}</div>
          </div>
          ${actionBtn}
        </div>
      `;
    }).join('');
  }

  // 3. Render Free-Choice GPU Catalog
  const gpuGrid = document.getElementById('shopee-gpu-catalog');
  if (gpuGrid) {
    const filteredGpus = GPU_CATALOG.filter(g => os.shopeeFilters.gpu === 'ALL' || g.brand === os.shopeeFilters.gpu);
    gpuGrid.innerHTML = filteredGpus.map(gpu => {
      const isEquipped = os.pcSpecs.equippedGpuId === gpu.id;
      const isOwned = os.pcSpecs.ownedGpus.includes(gpu.id);
      const canAfford = os.danaBalance >= gpu.price;
      const brandColor = gpu.brand === 'NVIDIA' ? 'bg-lime-500/20 text-lime-300' : 'bg-rose-500/20 text-rose-300';

      let actionBtn = '';
      if (isEquipped) {
        actionBtn = `<button class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-emerald-500/25 border border-emerald-400/40 text-emerald-300" disabled>✅ Terpasang di PC</button>`;
      } else if (isOwned) {
        actionBtn = `<button onclick="buyOrEquipGpu('${gpu.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer">🔧 Pasang ke PC</button>`;
      } else {
        actionBtn = `<button onclick="buyOrEquipGpu('${gpu.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
          canAfford ? 'bg-[#ee4d2d] hover:bg-[#ff6040] text-white shadow' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }" ${!canAfford ? 'disabled' : ''}>Beli • ${formatRupiah(gpu.price)}</button>`;
      }

      return `
        <div class="rounded-xl bg-slate-900/95 border ${isEquipped ? 'border-emerald-400/50' : 'border-white/10'} p-3 flex flex-col justify-between gap-2">
          <div>
            <div class="flex items-center justify-between gap-1">
              <span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold ${brandColor}">${gpu.brand}</span>
              <span class="text-[10px] font-mono-code font-bold text-amber-300">Power Lv.${gpu.tier}</span>
            </div>
            <div class="text-xs font-extrabold text-white mt-1">${gpu.name}</div>
            <div class="text-[10px] text-slate-400 mt-0.5">${gpu.specs}</div>
          </div>
          ${actionBtn}
        </div>
      `;
    }).join('');
  }

  // Render Consumables
  const consGrid = document.getElementById('shopee-consumables-grid');
  consGrid.innerHTML = '';
  SHOPEE_CONSUMABLES.forEach(item => {
    const canAfford = os.danaBalance >= item.price;
    const card = document.createElement('div');
    card.className = 'rounded-xl bg-slate-900/90 border border-orange-400/25 p-3.5 flex flex-col justify-between gap-2';
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-white">${item.name}</span>
          <span class="px-2 py-0.5 rounded bg-orange-500/20 text-[10px] font-bold text-orange-300">Stok Meja: ${os.energyDrinks}</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1">${item.desc}</p>
      </div>
      <button class="w-full py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
        canAfford ? 'bg-[#ee4d2d] hover:bg-[#ff6040] text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
      }" ${!canAfford ? 'disabled' : ''}>
        Beli via DANA • ${formatRupiah(item.price)}
      </button>
    `;
    if (canAfford) {
      card.querySelector('button').onclick = () => {
        sfx.init();
        sfx.playCashRegister();
        os.energyDrinks += 1;
        addDanaTransaction(`Shopee: ${item.name}`, 'out', item.price, 'Shopee Indonesia');
        showWinToast('🛍️', 'Paket Shopee Tiba!', `Stok minuman/makanan energi di meja bertambah (+1)!`);
        renderShopeeApp();
        syncAllBalancesUI();
      };
    }
    consGrid.appendChild(card);
  });

  // Render Studio Gear Upgrades
  const gearGrid = document.getElementById('shopee-gear-grid');
  gearGrid.innerHTML = '';
  SHOPEE_GEAR.forEach(gear => {
    const isMax = gear.level >= gear.maxLevel;
    const cost = getGearCost(gear);
    const canAfford = os.danaBalance >= cost && !isMax;

    const card = document.createElement('div');
    card.className = 'rounded-xl bg-slate-900/90 border border-white/10 p-3.5 flex flex-col justify-between gap-2';
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-extrabold text-white">${gear.name}</span>
          <span class="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono-code font-bold text-orange-300">Lv.${gear.level}/${gear.maxLevel}</span>
        </div>
        <p class="text-[11px] text-slate-400 mt-1">${gear.desc}</p>
      </div>
      <button class="w-full py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
        isMax
          ? 'bg-slate-800 text-slate-500'
          : canAfford
            ? 'bg-[#ee4d2d] hover:bg-[#ff6040] text-white'
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
      }" ${!canAfford ? 'disabled' : ''}>
        ${isMax ? 'LEVEL MAKSIMAL' : `Checkout DANA • ${formatRupiah(cost)}`}
      </button>
    `;
    if (canAfford) {
      card.querySelector('button').onclick = () => {
        sfx.init();
        sfx.playCashRegister();
        gear.level++;
        addDanaTransaction(`Upgrade Studio: ${gear.name}`, 'out', cost, 'Shopee Mall');
        showWinToast('📦', 'Upgrade Studio Terpasang!', `${gear.name} naik ke Level ${gear.level}!`);
        renderShopeeApp();
        syncAllBalancesUI();
      };
    }
    gearGrid.appendChild(card);
  });

  // Render Windows Desktop Wallpapers
  const wpGrid = document.getElementById('shopee-wallpapers-grid');
  if (wpGrid) {
    wpGrid.innerHTML = WALLPAPER_CATALOG.map(wp => {
      const isEquipped = os.equippedWallpaperId === wp.id;
      const isOwned = os.ownedWallpapers.includes(wp.id);
      const canAfford = os.danaBalance >= wp.price;

      let btnHtml = '';
      if (isEquipped) {
        btnHtml = `<button class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300" disabled>✅ Terpasang</button>`;
      } else if (isOwned) {
        btnHtml = `<button onclick="buyOrEquipWallpaper('${wp.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-sky-600 hover:bg-sky-500 text-white cursor-pointer">🖼️ Pakai Wallpaper</button>`;
      } else {
        btnHtml = `<button onclick="buyOrEquipWallpaper('${wp.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
          canAfford ? 'bg-[#ee4d2d] hover:bg-[#ff6040] text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }" ${!canAfford ? 'disabled' : ''}>Beli • ${formatRupiah(wp.price)}</button>`;
      }

      return `
        <div class="rounded-xl bg-slate-900/90 border ${isEquipped ? 'border-emerald-400/50' : 'border-white/10'} p-3 flex flex-col justify-between gap-2">
          <div>
            <div class="w-full h-14 rounded-lg border border-white/15 mb-2" style="background: ${wp.css};"></div>
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-extrabold text-white truncate">${wp.name}</span>
              <span class="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold text-orange-300 shrink-0">${wp.tag}</span>
            </div>
            <div class="text-[11px] font-mono-code text-slate-300 mt-0.5">${wp.price === 0 ? 'Gratis' : formatRupiah(wp.price)}</div>
          </div>
          ${btnHtml}
        </div>
      `;
    }).join('');
  }
}

function renderPcSpecsApp() {
  const hw = getInstalledHardware();
  const maxScore = 425; // Ryzen 9 9950X3D (150) + RTX 5090 (155) + 64GB DDR5 (120)

  let tierLabel = 'PC Kentang Pemula (Entry Level)';
  if (hw.totalScore >= 360) tierLabel = 'PC Sultan Rata Kanan (Extreme 4K Ultra)';
  else if (hw.totalScore >= 260) tierLabel = 'PC Pro Streamer (High-End AAA)';
  else if (hw.totalScore >= 165) tierLabel = 'PC Gaming Mid-Range (1080p Smooth)';
  else if (hw.totalScore >= 95) tierLabel = 'PC Rakitan Pemula+ (Esports Ready)';

  const tierTitleEl = document.getElementById('pcspec-tier-title');
  const scoreSubEl = document.getElementById('pcspec-score-subtitle');
  if (tierTitleEl) tierTitleEl.textContent = tierLabel;
  if (scoreSubEl) scoreSubEl.textContent = `Skor Performa PC: ${hw.totalScore} / ${maxScore} pts`;

  // Render 3 Hardware Cards (CPU, GPU, RAM)
  const cardsEl = document.getElementById('pcspec-hardware-cards');
  if (cardsEl) {
    const parts = [
      {
        icon: '🧠',
        label: 'PROCESSOR (CPU)',
        badge: `Power Lv.${hw.cpu.tier}/5`,
        name: hw.cpu.name,
        detail: hw.cpu.specs,
        score: hw.cpu.score,
        accent: 'border-sky-400/35 text-sky-300'
      },
      {
        icon: '🎞️',
        label: 'KARTU GRAFIS (GPU)',
        badge: `Power Lv.${hw.gpu.tier}/5`,
        name: hw.gpu.name,
        detail: hw.gpu.specs,
        score: hw.gpu.score,
        accent: 'border-emerald-400/35 text-emerald-300'
      },
      {
        icon: '⚡',
        label: 'MEMORI (RAM)',
        badge: `Tier ${hw.ram.tier}/5`,
        name: hw.ram.name,
        detail: 'Dual-Channel Streaming Buffer',
        score: hw.ram.score,
        accent: 'border-amber-400/35 text-amber-300'
      }
    ];

    cardsEl.innerHTML = parts.map(part => `
      <div class="rounded-xl bg-slate-900/95 border ${part.accent.split(' ')[0]} p-3.5 flex flex-col justify-between gap-2">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-extrabold uppercase tracking-wider ${part.accent.split(' ')[1]}">${part.icon} ${part.label}</span>
            <span class="px-2 py-0.5 rounded bg-white/10 font-mono-code text-[10px] font-bold text-white">${part.badge}</span>
          </div>
          <div class="text-xs sm:text-sm font-extrabold text-white mt-1.5">${part.name}</div>
          <div class="text-[11px] text-slate-400 mt-0.5">${part.detail}</div>
        </div>
        <div class="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono-code">
          <span class="text-slate-400">Benchmark:</span>
          <span class="font-bold text-emerald-300">+${part.score} pts</span>
        </div>
      </div>
    `).join('');
  }

  // Render Game Compatibility Table
  const gamesTableEl = document.getElementById('pcspec-games-table');
  if (gamesTableEl) {
    gamesTableEl.innerHTML = GAMES_CATALOG.map(g => {
      const compat = evaluateGameSpecCompatibility(g);
      const owned = os.ownedGames.includes(g.id);

      return `
        <div class="rounded-xl bg-slate-900/90 border ${compat.isSmooth ? 'border-emerald-400/25' : 'border-rose-400/35'} p-3 flex flex-wrap items-center justify-between gap-2.5">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="text-xs font-extrabold text-white">${g.name}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono-code font-bold ${
                compat.isSmooth ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
              }">
                ${compat.isSmooth ? `✅ Lancar (${compat.estimatedFps} FPS)` : `⚠️ Ngelag (${compat.estimatedFps} FPS) • Kurang ${compat.bottlenecks.join(', ')}`}
              </span>
            </div>
            <div class="text-[11px] text-slate-400 mt-1">
              Minimum: <span class="text-slate-300 font-mono-code">${g.minSpecLabel}</span> •
              <span class="text-amber-300 font-mono-code">Tamat: ${g.targetHours} Jam (${getGameCompletionStatus(g.id).pct.toFixed(1)}%${getGameCompletionStatus(g.id).completions > 0 ? ` • 🏆 ${getGameCompletionStatus(g.id).completions}x` : ''})</span>
            </div>
          </div>
          <div class="shrink-0">
            ${
              owned
                ? `<button onclick="selectYouTubeGame('${g.id}', true); openApp('youtube');" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-extrabold cursor-pointer">▶️ Pilih Game</button>`
                : `<button onclick="openApp('steam')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-bold cursor-pointer">🎮 Cek di Steam</button>`
            }
          </div>
        </div>
      `;
    }).join('');
  }
}

function applyDesktopWallpaper() {
  const wp = WALLPAPER_CATALOG.find(w => w.id === os.equippedWallpaperId) || WALLPAPER_CATALOG[0];
  const bgEl = document.getElementById('desktop-wallpaper');
  if (bgEl) bgEl.style.background = wp.css;
}

function buyOrEquipWallpaper(wpId) {
  sfx.init();
  const wp = WALLPAPER_CATALOG.find(w => w.id === wpId);
  if (!wp) return;

  if (os.ownedWallpapers.includes(wpId)) {
    os.equippedWallpaperId = wpId;
    sfx.playClick(600);
    showWinToast('🎨', 'Wallpaper Diganti!', `Tema desktop "${wp.name}" diterapkan!`);
  } else {
    if (os.danaBalance < wp.price) return;
    os.ownedWallpapers.push(wpId);
    os.equippedWallpaperId = wpId;
    addDanaTransaction(`Shopee Wallpaper: ${wp.name}`, 'out', wp.price, 'Shopee Digital');
    sfx.playCashRegister();
    showWinToast('🎨', 'Wallpaper Terpasang!', `Tema "${wp.name}" berhasil dibeli & diterapkan!`);
  }

  applyDesktopWallpaper();
  renderShopeeApp();
  saveGameProgress(false);
}

// --------------------------------------------------------------------------
// 8B. GMAIL ENDORSEMENT, DISCORD COLLAB, YOUTUBE SHORTS & UTILITY BILLS
// --------------------------------------------------------------------------
function seedInitialEmails() {
  if (os.emails.length > 0) return;
  os.emails.push(
    {
      id: 'mail_welcome',
      brand: 'YouTube Creator Team',
      subject: 'Selamat Datang di StreamerOS Studio!',
      body: 'Bangun channel kamu dari 0 Subscribers dengan rajin Live Streaming & Upload Video! Brand sponsor akan mulai mengirim tawaran endorse setelah kamu memiliki minimal 50 Subscribers.',
      minSubs: 0,
      taskType: 'none',
      taskTarget: 0,
      taskProgress: 0,
      payout: 0,
      subsBonus: 0,
      riskChance: 0,
      riskLabel: 'ℹ️ Info Resmi',
      status: 'info',
      time: getTimeStr()
    }
  );
}

function generateSponsorEmail(manualTrigger = false) {
  if (manualTrigger) {
    sfx.init();
    if (os.sponsorCheckCooldown > 0) {
      showWinToast('⏳', 'Belum Ada Email Baru', `Cek lagi dalam ${os.sponsorCheckCooldown} menit (in-game) sambil bikin konten!`);
      return;
    }
    os.sponsorCheckCooldown = 35;
  }

  if (os.subs < 50) {
    if (manualTrigger) {
      sfx.playClick(420);
      showWinToast('📧', 'Kotak Masuk Sepi', `Belum ada brand yang melirik. Kumpulkan minimal 50 Subscribers dulu (saat ini: ${os.subs} Subs).`);
    }
    return;
  }

  const pendingCount = os.emails.filter(m => m.status === 'pending').length;
  if (pendingCount >= 2) {
    if (manualTrigger) {
      showWinToast('📧', 'Tawaran Masih Menunggu', 'Selesaikan atau respon tawaran endorse yang sudah ada di Gmail dulu.');
    }
    return;
  }

  const eligibleTemplates = SPONSOR_TEMPLATES.filter(t => os.subs >= t.minSubs);
  if (eligibleTemplates.length === 0) return;

  const tpl = eligibleTemplates[Math.floor(Math.random() * eligibleTemplates.length)];
  const scaleAmount = Math.round(Math.pow(Math.max(0, os.subs - tpl.minSubs), 0.65) * 85 * tpl.scaleFactor);
  const payout = Math.round((tpl.basePayout + scaleAmount) / 1000) * 1000;
  const subsBonus = tpl.subsBonus > 0 ? Math.round(tpl.subsBonus + Math.pow(os.subs, 0.35)) : 0;

  os.emails.unshift({
    id: 'mail_' + Date.now() + '_' + Math.floor(Math.random() * 999),
    brand: tpl.brand,
    subject: tpl.subject,
    body: tpl.body,
    minSubs: tpl.minSubs,
    taskType: tpl.taskType,
    taskTarget: tpl.taskTarget,
    taskProgress: 0,
    payout,
    subsBonus,
    riskChance: tpl.riskChance,
    riskLabel: tpl.riskLabel,
    status: 'pending',
    time: getTimeStr()
  });

  if (os.emails.length > 18) os.emails.pop();
  syncAllBalancesUI();
  if (os.windows.gmail.open && !os.windows.gmail.minimized) renderGmailApp();

  if (manualTrigger) {
    sfx.playClick(640);
  }
  showWinToast('📧', 'Tawaran Endorse Masuk!', `${tpl.brand} menawarkan kontrak ${formatRupiah(payout)} di Gmail.`);
}

function respondSponsorEmail(emailId, accept) {
  sfx.init();
  const mail = os.emails.find(m => m.id === emailId);
  if (!mail || mail.status !== 'pending') return;

  if (!accept) {
    mail.status = 'declined';
    sfx.playClick(420);
    showWinToast('📧', 'Tawaran Ditolak', `Email dari ${mail.brand} telah ditolak.`);
    renderGmailApp();
    syncAllBalancesUI();
    return;
  }

  const activeContracts = os.emails.filter(m => m.status === 'active').length;
  if (activeContracts >= 2) {
    showWinToast('⚠️', 'Kontrak Penuh', 'Selesaikan maksimal 2 kontrak sponsor yang sedang berjalan terlebih dahulu!');
    return;
  }

  mail.status = 'active';
  mail.taskProgress = 0;
  sfx.playClick(620);
  const taskDesc = mail.taskType === 'live_seconds'
    ? `Live Streaming selama ${mail.taskTarget} menit`
    : `Upload ${mail.taskTarget} Video baru`;
  showWinToast('🤝', 'Kontrak Endorse Diambil!', `Tugas: ${taskDesc} agar bayaran ${formatRupiah(mail.payout)} cair!`);

  renderGmailApp();
  syncAllBalancesUI();
  saveGameProgress(false);
}

function advanceSponsorContracts(taskType, amount = 1) {
  const activeList = os.emails.filter(m => m.status === 'active' && m.taskType === taskType);
  if (activeList.length === 0) return;

  let updated = false;
  activeList.forEach(mail => {
    mail.taskProgress = Math.min(mail.taskTarget, (mail.taskProgress || 0) + amount);
    updated = true;

    if (mail.taskProgress >= mail.taskTarget) {
      if (mail.riskChance > 0 && Math.random() < mail.riskChance) {
        mail.status = 'busted';
        const subLoss = Math.min(os.subs, Math.max(15, Math.round(os.subs * 0.08)));
        os.subs = Math.max(0, os.subs - subLoss);
        os.hype = Math.max(10, os.hype - 25);
        sfx.playAlertBeep();
        showWinToast('⚠️', 'KENA TEGURAN YOUTUBE!', `Kontrak ${mail.brand} terdeteksi melanggar aturan! -${subLoss} Subs & bayaran hangus!`);
      } else {
        mail.status = 'accepted';
        addDanaTransaction(`Endorse Selesai: ${mail.brand}`, 'in', mail.payout, 'Sponsor DANA');
        if (mail.subsBonus > 0) {
          os.subs += mail.subsBonus;
          checkMilestones();
        }
        sfx.playCashRegister();
        showWinToast('💰', 'Kontrak Sponsor Selesai!', `+${formatRupiah(mail.payout)} dari ${mail.brand} telah cair ke DANA!`);
      }
      saveGameProgress(false);
    }
  });

  if (updated && os.windows.gmail.open && !os.windows.gmail.minimized) {
    renderGmailApp();
  }
}

function renderGmailApp() {
  const list = document.getElementById('gmail-inbox-list');
  if (!list) return;

  list.innerHTML = os.emails.map(mail => {
    const isPending = mail.status === 'pending';
    const isActive = mail.status === 'active';
    const isRisky = mail.riskChance > 0;
    const taskLabel = mail.taskType === 'live_seconds'
      ? `📺 Syarat: Live Streaming ${mail.taskProgress || 0}/${mail.taskTarget} menit`
      : mail.taskType === 'upload_video'
        ? `🎬 Syarat: Upload ${mail.taskProgress || 0}/${mail.taskTarget} Video`
        : '';

    let statusBadge = '';
    if (mail.status === 'accepted') statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[11px] font-extrabold">✅ Kontrak Selesai &amp; Cair</span>';
    else if (mail.status === 'active') statusBadge = `<span class="px-2.5 py-1 rounded-lg bg-amber-500/25 border border-amber-400/40 text-amber-200 text-[11px] font-extrabold animate-pulse">⏳ Berjalan (${mail.taskProgress}/${mail.taskTarget})</span>`;
    else if (mail.status === 'declined') statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-400 text-[11px] font-bold">✕ Ditolak</span>';
    else if (mail.status === 'busted') statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-rose-500/25 text-rose-300 text-[11px] font-extrabold">⚠️ Kena Teguran</span>';
    else if (mail.status === 'info') statusBadge = '<span class="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-300 text-[11px] font-bold">📌 Resmi</span>';

    return `
      <div class="rounded-xl bg-slate-900/95 border ${isActive ? 'border-amber-400/60' : isPending ? (isRisky ? 'border-amber-500/40' : 'border-rose-400/35') : 'border-white/10'} p-4 space-y-2.5">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-extrabold text-white">${mail.brand}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isRisky ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/15 text-emerald-300'}">${mail.riskLabel}</span>
            </div>
            <div class="text-xs sm:text-sm font-bold text-rose-200 mt-1">${mail.subject}</div>
          </div>
          <span class="text-[10px] font-mono-code text-slate-400">${mail.time}</span>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">${mail.body}</p>
        ${taskLabel ? `<div class="text-[11px] font-mono-code font-bold text-cyan-300 bg-slate-950/70 px-2.5 py-1 rounded-lg border border-white/10">${taskLabel}</div>` : ''}
        ${
          mail.payout > 0
            ? `<div class="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-mono-code">
                  Bayaran: <strong class="text-emerald-400">${formatRupiah(mail.payout)}</strong>
                  ${mail.subsBonus > 0 ? `<span class="text-rose-300 ml-2">+${mail.subsBonus} Subs</span>` : ''}
                </div>
                ${
                  isPending
                    ? `<div class="flex items-center gap-2">
                        <button onclick="respondSponsorEmail('${mail.id}', false)" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer">Tolak</button>
                        <button onclick="respondSponsorEmail('${mail.id}', true)" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow cursor-pointer">🤝 Ambil Kontrak</button>
                      </div>`
                    : statusBadge
                }
              </div>`
            : `<div class="pt-2 border-t border-white/10 flex justify-end">${statusBadge}</div>`
        }
      </div>
    `;
  }).join('');
}

function rotateTrendingGames(notify = false) {
  const shuffled = [...GAMES_CATALOG].sort(() => Math.random() - 0.5);
  os.trendingGames = [shuffled[0].id, shuffled[1].id];
  if (notify) {
    sfx.init();
    sfx.playClick(580);
    showWinToast('🔥', 'Tren Game Diperbarui', 'Cek 2 game trending hari ini di Discord!');
  }
  renderDiscordApp();
}

function toggleCollabPartner(partnerId) {
  sfx.init();
  const partner = COLLAB_PARTNERS.find(p => p.id === partnerId);
  if (!partner) return;

  if (os.activeCollabId === partnerId) {
    os.activeCollabId = null;
    sfx.playClick(420);
    showWinToast('💬', 'Collab Selesai', `Berhenti mabar dengan ${partner.name}.`);
  } else {
    if (os.subs < partner.minSubs) {
      showWinToast('🔒', 'Subscribers Kurang', `Butuh minimal ${formatCompact(partner.minSubs)} Subs untuk collab dengan ${partner.name}.`);
      return;
    }
    if (os.danaBalance < partner.fee) {
      showWinToast('💳', 'Saldo DANA Kurang', `Butuh ${formatRupiah(partner.fee)} untuk biaya mabar & patungan room.`);
      return;
    }
    addDanaTransaction(`Collab Mabar: ${partner.name}`, 'out', partner.fee, 'Discord Collab');
    os.activeCollabId = partnerId;
    sfx.playFanfare();
    showWinToast('🎙️', 'Mabar Collab Aktif!', `${partner.name} bergabung di Voice Channel! Penonton live naik x${partner.viewerBoost}!`);
    if (os.isLive) {
      addChatMessage({ type: 'system', text: `🎙️ ${partner.name} bergabung ke Voice Chat Mabar! Penonton melonjak!` });
    }
  }

  renderDiscordApp();
  syncAllBalancesUI();
  saveGameProgress(false);
}

function renderDiscordApp() {
  const trendGrid = document.getElementById('discord-trending-grid');
  if (trendGrid) {
    trendGrid.innerHTML = os.trendingGames.map(gid => {
      const g = GAMES_CATALOG.find(x => x.id === gid) || GAMES_CATALOG[0];
      const owned = os.ownedGames.includes(g.id);
      return `
        <div class="rounded-xl bg-[#2b2d31] border border-indigo-400/30 p-3 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-xs font-extrabold text-white truncate">${g.name}</div>
            <div class="text-[10px] text-amber-300 font-bold mt-0.5">🔥 Bonus Trending: 1.45x Views • 1.35x Sawer</div>
          </div>
          ${
            owned
              ? `<button onclick="selectYouTubeGame('${g.id}', true); openApp('youtube');" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-extrabold shrink-0 cursor-pointer">Mainkan ↗</button>`
              : `<button onclick="openApp('steam')" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-bold shrink-0 cursor-pointer">Beli di Steam</button>`
          }
        </div>
      `;
    }).join('');
  }

  const activeBadge = document.getElementById('discord-active-collab-badge');
  const activePartner = COLLAB_PARTNERS.find(p => p.id === os.activeCollabId);
  if (activeBadge) {
    if (activePartner) {
      activeBadge.className = 'px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-extrabold text-emerald-300';
      activeBadge.textContent = `🎙️ Collab: ${activePartner.name} (x${activePartner.viewerBoost})`;
    } else {
      activeBadge.className = 'px-2.5 py-1 rounded-lg bg-slate-800 text-[11px] font-bold text-slate-300';
      activeBadge.textContent = 'Solo Stream (Belum Collab)';
    }
  }

  const collabGrid = document.getElementById('discord-collab-grid');
  if (collabGrid) {
    collabGrid.innerHTML = COLLAB_PARTNERS.map(p => {
      const isJoined = os.activeCollabId === p.id;
      const unlocked = os.subs >= p.minSubs;
      const canAfford = os.danaBalance >= p.fee;

      let btn = '';
      if (isJoined) {
        btn = `<button onclick="toggleCollabPartner('${p.id}')" class="w-full py-1.5 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-extrabold cursor-pointer">🔇 Keluar Voice Mabar</button>`;
      } else if (!unlocked) {
        btn = `<button class="w-full py-1.5 rounded-lg bg-slate-800 text-slate-500 text-xs font-bold cursor-not-allowed" disabled>🔒 Butuh ${formatCompact(p.minSubs)} Subs</button>`;
      } else {
        btn = `<button onclick="toggleCollabPartner('${p.id}')" class="w-full py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
          canAfford ? 'bg-[#5865F2] hover:bg-[#4752c4] text-white' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }" ${!canAfford ? 'disabled' : ''}>🎙️ Undang Mabar • ${formatRupiah(p.fee)}</button>`;
      }

      return `
        <div class="rounded-xl bg-[#2b2d31] border ${isJoined ? 'border-emerald-400/50' : 'border-white/10'} p-3.5 flex flex-col justify-between gap-2.5">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-full bg-indigo-500/25 border border-indigo-400/40 flex items-center justify-center text-2xl shrink-0">${p.avatar}</div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-extrabold text-white truncate">${p.name}</span>
                <span class="px-1.5 py-0.5 rounded bg-indigo-500/20 text-[9px] font-bold text-indigo-300 shrink-0">${p.tag}</span>
              </div>
              <div class="text-[11px] text-emerald-300 font-bold mt-0.5">👁️ Penonton Live x${p.viewerBoost}</div>
            </div>
          </div>
          ${btn}
        </div>
      `;
    }).join('');
  }
}

function renderShortsTab() {
  const sel = document.getElementById('shorts-game-select');
  if (sel) {
    sel.innerHTML = os.ownedGames.map(gid => {
      const g = GAMES_CATALOG.find(x => x.id === gid);
      return `<option value="${g.id}" ${g.id === os.selectedGameId ? 'selected' : ''}>${g.name}</option>`;
    }).join('');
  }

  document.getElementById('shorts-clips-count').textContent = `${os.availableClips} Klip`;
  const feed = document.getElementById('shorts-feed-grid');
  if (!feed) return;

  if (os.shortsList.length === 0) {
    feed.innerHTML = `<div class="col-span-full text-xs text-slate-400 bg-slate-900/60 border border-white/10 rounded-xl p-5 text-center">Belum ada YouTube Shorts. Potong klip momen live pertamamu di atas!</div>`;
    return;
  }

  feed.innerHTML = os.shortsList.map(sh => `
    <div class="rounded-xl overflow-hidden bg-slate-900 border border-white/15 flex flex-col">
      <div class="relative aspect-[9/14] w-full bg-slate-950 overflow-hidden">
        ${getGameThumbnailSvg(sh.gameId)}
        <span class="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-rose-600 text-[9px] font-extrabold text-white">📱 SHORTS</span>
        <div class="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black via-black/80 to-transparent">
          <div class="text-[11px] font-extrabold text-white line-clamp-2 leading-tight">${sh.title}</div>
          <div class="text-[10px] font-mono-code text-cyan-300 mt-1">👁️ ${formatCompact(sh.views)} • +${formatCompact(sh.subsGained)} Subs</div>
        </div>
      </div>
    </div>
  `).join('');
}

function createAndPublishShort() {
  sfx.init();
  if (os.availableClips <= 0) {
    showWinToast('✂️', 'Bahan Klip Kosong', 'Mulai Live Streaming atau lakukan Clutch QTE untuk mendapat bahan klip baru!');
    return;
  }
  if (os.energy < 10) {
    showWinToast('⚡', 'Energi Kurang', 'Butuh minimal 10% energi untuk mengedit Shorts.');
    return;
  }

  const gameId = document.getElementById('shorts-game-select').value;
  const g = GAMES_CATALOG.find(x => x.id === gameId) || GAMES_CATALOG[0];
  const titleInput = document.getElementById('shorts-title-input').value.trim();
  const title = titleInput || `MOMEN GOKIL ${g.name.toUpperCase()}! #shorts`;

  os.availableClips--;
  os.energy = Math.max(0, os.energy - 10);

  const initialViews = Math.round((85 + Math.pow(os.subs, 0.78) * 1.9) * g.viewerMult);
  const initialSubs = Math.max(3, Math.round(initialViews * 0.032));
  os.subs += initialSubs;

  os.shortsList.unshift({
    id: Date.now(),
    gameId: g.id,
    title,
    views: initialViews,
    subsGained: initialSubs
  });

  sfx.playFanfare();
  showWinToast('📱', 'YouTube Short Viral!', `+${formatCompact(initialViews)} Views & +${initialSubs} Subscribers baru!`);
  renderShortsTab();
  checkMilestones();
  syncAllBalancesUI();
  saveGameProgress(false);
}

function payUtilityBill() {
  sfx.init();
  if (os.utilityBill <= 0) {
    showWinToast('⚡', 'Tagihan Lunas', 'Tidak ada tagihan Listrik PLN & WiFi yang perlu dibayar.');
    return;
  }
  if (os.danaBalance < os.utilityBill) {
    showWinToast('💳', 'Saldo DANA Kurang', `Butuh ${formatRupiah(os.utilityBill)} untuk membayar Listrik & WiFi!`);
    openApp('dana');
    return;
  }

  const paid = os.utilityBill;
  os.utilityBill = 0;
  os.billOverdueSeconds = 0;
  addDanaTransaction('Bayar Tagihan Listrik PLN & WiFi', 'out', paid, 'PLN & FiberNet');
  sfx.playCashRegister();
  showWinToast('⚡', 'Listrik & WiFi Lunas!', `Tagihan sebesar ${formatRupiah(paid)} berhasil dibayar via DANA!`);
  syncAllBalancesUI();
  renderDanaApp();
  saveGameProgress(false);
}

// --------------------------------------------------------------------------
// 8C. LOCALSTORAGE & CLOUD PERSISTENCE (SAVE & LOAD PROGRESS)
// --------------------------------------------------------------------------
const LOCAL_SAVE_KEY = 'streamerOS_windows_save_v1';
let cloudDb = null;
let cloudUser = null;
let cloudAppId = 'default-app-id';

function buildSavePayload() {
  return {
    version: 1,
    channelName: os.channelName,
    channelBio: os.channelBio,
    equippedAvatarId: os.equippedAvatarId,
    equippedBannerId: os.equippedBannerId,
    ownedAvatars: os.ownedAvatars,
    ownedBanners: os.ownedBanners,
    equippedWallpaperId: os.equippedWallpaperId,
    ownedWallpapers: os.ownedWallpapers,
    subs: os.subs,
    danaBalance: os.danaBalance,
    saweriaPending: os.saweriaPending,
    saweriaTotal: os.saweriaTotal,
    totalDonationCount: os.totalDonationCount,
    ownedGames: os.ownedGames,
    selectedGameId: os.selectedGameId,
    gameProgress: os.gameProgress,
    streamTitle: os.streamTitle,
    energy: os.energy,
    energyDrinks: os.energyDrinks,
    utilityBill: os.utilityBill,
    billOverdueSeconds: os.billOverdueSeconds,
    availableClips: os.availableClips,
    activeCollabId: os.activeCollabId,
    trendingGames: os.trendingGames,
    gameMinutes: os.gameMinutes,
    pcSpecs: os.pcSpecs,
    gearLevels: SHOPEE_GEAR.map(g => ({ id: g.id, level: g.level })),
    uploadedVideos: os.uploadedVideos.slice(0, 25),
    shortsList: os.shortsList.slice(0, 25),
    saweriaHistory: os.saweriaHistory.slice(0, 25),
    danaTransactions: os.danaTransactions.slice(0, 30),
    emails: os.emails.slice(0, 18),
    achievedMilestones: os.achievedMilestones,
    updatedAt: Date.now()
  };
}

function applySavedData(d) {
  if (!d || typeof d !== 'object') return;
  if (d.channelName) {
    os.channelName = d.channelName;
    const nameInput = document.getElementById('channel-name-input');
    if (nameInput) nameInput.value = d.channelName;
  }
  if (d.channelBio) os.channelBio = d.channelBio;
  if (d.equippedAvatarId) os.equippedAvatarId = d.equippedAvatarId;
  if (d.equippedBannerId) os.equippedBannerId = d.equippedBannerId;
  if (Array.isArray(d.ownedAvatars)) os.ownedAvatars = d.ownedAvatars;
  if (Array.isArray(d.ownedBanners)) os.ownedBanners = d.ownedBanners;
  if (d.equippedWallpaperId) os.equippedWallpaperId = d.equippedWallpaperId;
  if (Array.isArray(d.ownedWallpapers)) os.ownedWallpapers = d.ownedWallpapers;
  if (typeof d.subs === 'number') os.subs = d.subs;
  if (typeof d.danaBalance === 'number') os.danaBalance = d.danaBalance;
  if (typeof d.saweriaPending === 'number') os.saweriaPending = d.saweriaPending;
  if (typeof d.saweriaTotal === 'number') os.saweriaTotal = d.saweriaTotal;
  if (typeof d.totalDonationCount === 'number') os.totalDonationCount = d.totalDonationCount;
  if (Array.isArray(d.ownedGames)) os.ownedGames = d.ownedGames;
  if (d.selectedGameId) os.selectedGameId = d.selectedGameId;
  if (d.gameProgress && typeof d.gameProgress === 'object') {
    os.gameProgress = { ...os.gameProgress, ...d.gameProgress };
  }
  GAMES_CATALOG.forEach(g => ensureGameProgressRecord(g.id));
  if (d.streamTitle) {
    os.streamTitle = d.streamTitle;
    const titleInput = document.getElementById('stream-title-input');
    if (titleInput) titleInput.value = d.streamTitle;
  }
  if (typeof d.energy === 'number') os.energy = Math.max(0, Math.min(100, d.energy));
  if (typeof d.energyDrinks === 'number') os.energyDrinks = d.energyDrinks;
  if (typeof d.utilityBill === 'number') os.utilityBill = d.utilityBill;
  if (typeof d.billOverdueSeconds === 'number') os.billOverdueSeconds = d.billOverdueSeconds;
  if (typeof d.availableClips === 'number') os.availableClips = d.availableClips;
  if (d.activeCollabId !== undefined) os.activeCollabId = d.activeCollabId;
  if (Array.isArray(d.trendingGames) && d.trendingGames.length > 0) os.trendingGames = d.trendingGames;
  if (typeof d.gameMinutes === 'number') os.gameMinutes = d.gameMinutes;
  if (d.pcSpecs) os.pcSpecs = { ...os.pcSpecs, ...d.pcSpecs };
  if (Array.isArray(d.gearLevels)) {
    d.gearLevels.forEach(gl => {
      const target = SHOPEE_GEAR.find(x => x.id === gl.id);
      if (target) target.level = gl.level;
    });
  }
  if (Array.isArray(d.uploadedVideos)) os.uploadedVideos = d.uploadedVideos;
  if (Array.isArray(d.shortsList)) os.shortsList = d.shortsList;
  if (Array.isArray(d.saweriaHistory)) os.saweriaHistory = d.saweriaHistory;
  if (Array.isArray(d.danaTransactions)) os.danaTransactions = d.danaTransactions;
  if (Array.isArray(d.emails) && d.emails.length > 0) os.emails = d.emails;
  if (Array.isArray(d.achievedMilestones)) os.achievedMilestones = d.achievedMilestones;

  const currentTier = [...MILESTONES].reverse().find(m => os.subs >= m.subs);
  const tierEl = document.getElementById('widget-tier-badge');
  if (tierEl) tierEl.textContent = currentTier ? currentTier.badge : 'Rookie Streamer';

  applyDesktopWallpaper();
  renderYouTubeOwnedGames();
  renderYourChannelView();
  renderUploadedVideos();
  renderShortsTab();
  renderSteamCatalog();
  renderSaweriaApp();
  renderDanaApp();
  renderShopeeApp();
  renderPcSpecsApp();
  renderGmailApp();
  renderDiscordApp();
  updateSystemClock();
  syncAllBalancesUI();
}

async function initCloudPersistence() {
  try {
    if (typeof __firebase_config === 'undefined') return;
    const firebaseConfig = JSON.parse(__firebase_config);
    cloudAppId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

    const appMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js');
    const authMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js');
    const fsMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js');

    const fbApp = appMod.initializeApp(firebaseConfig);
    const fbAuth = authMod.getAuth(fbApp);
    cloudDb = { db: fsMod.getFirestore(fbApp), doc: fsMod.doc, getDoc: fsMod.getDoc, setDoc: fsMod.setDoc };

    if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
      const cred = await authMod.signInWithCustomToken(fbAuth, __initial_auth_token);
      cloudUser = cred.user;
    } else {
      const cred = await authMod.signInAnonymously(fbAuth);
      cloudUser = cred.user;
    }

    await loadGameProgress(true);
  } catch (err) {
    // Fallback otomatis memakai localStorage
  }
}

async function saveGameProgress(notify = false) {
  const badge = document.getElementById('cloud-save-badge');
  if (badge) badge.textContent = '💾 Saving...';

  const payload = buildSavePayload();
  let savedLocal = false;

  // 1. Selalu simpan otomatis ke localStorage browser
  try {
    localStorage.setItem(LOCAL_SAVE_KEY, JSON.stringify(payload));
    savedLocal = true;
  } catch (err) {
    console.warn('Gagal menyimpan ke localStorage:', err);
  }

  // 2. Sinkronisasi tambahan ke Cloud jika tersedia
  if (cloudDb && cloudUser) {
    try {
      const saveRef = cloudDb.doc(cloudDb.db, 'artifacts', cloudAppId, 'users', cloudUser.uid, 'streamerSave', 'main');
      await cloudDb.setDoc(saveRef, payload);
    } catch (err) {}
  }

  if (badge) badge.textContent = savedLocal ? '💾 Saved' : '⚠️ Error';
  if (notify) {
    sfx.init();
    sfx.playClick(640);
    toggleStartMenu(false);
    if (savedLocal) {
      showWinToast('💾', 'Tersimpan ke LocalStorage!', 'Semua progres channel, saldo DANA, PC & game Steam berhasil disimpan!');
    } else {
      showWinToast('⚠️', 'Gagal Menyimpan', 'Browser memblokir penyimpanan LocalStorage.');
    }
  }
}

async function loadGameProgress(cloudOnly = false) {
  let localData = null;
  if (!cloudOnly) {
    try {
      const raw = localStorage.getItem(LOCAL_SAVE_KEY);
      if (raw) {
        localData = JSON.parse(raw);
        applySavedData(localData);
        showWinToast('💾', 'Save LocalStorage Dimuat!', `Selamat datang kembali, ${os.channelName}!`);
      }
    } catch (err) {
      console.warn('Gagal membaca save dari localStorage:', err);
    }
  }

  if (!cloudDb || !cloudUser) return;
  try {
    const saveRef = cloudDb.doc(cloudDb.db, 'artifacts', cloudAppId, 'users', cloudUser.uid, 'streamerSave', 'main');
    const snap = await cloudDb.getDoc(saveRef);
    if (!snap.exists()) return;

    const cloudData = snap.data();
    if (!localData || (cloudData.updatedAt || 0) > (localData.updatedAt || 0)) {
      applySavedData(cloudData);
      localStorage.setItem(LOCAL_SAVE_KEY, JSON.stringify(cloudData));
      showWinToast('☁️', 'Progres Dimuat!', `Selamat datang kembali, ${os.channelName}!`);
    }
  } catch (err) {}
}

let resetConfirmArmed = false;
function handleResetProgressClick() {
  const btn = document.getElementById('btn-reset-progress');
  if (!resetConfirmArmed) {
    resetConfirmArmed = true;
    btn.textContent = '⚠️ Yakin? Klik Lagi';
    setTimeout(() => {
      resetConfirmArmed = false;
      if (btn) btn.textContent = '🔄 Reset';
    }, 3500);
    return;
  }
  resetConfirmArmed = false;
  btn.textContent = '🔄 Reset';
  try {
    localStorage.removeItem(LOCAL_SAVE_KEY);
  } catch (err) {}

  os.subs = 0;
  os.danaBalance = 150000;
  os.saweriaPending = 0;
  os.saweriaTotal = 0;
  os.totalDonationCount = 0;
  os.ownedGames = ['chatting', 'minecraft'];
  os.selectedGameId = 'minecraft';
  os.finaleClimaxAnnouncedFor = null;
  GAMES_CATALOG.forEach(g => {
    os.gameProgress[g.id] = { minutesPlayed: 0, completions: 0 };
  });
  os.energy = 100;
  os.energyDrinks = 2;
  os.utilityBill = 0;
  os.billOverdueSeconds = 0;
  os.availableClips = 1;
  os.shortsList = [];
  os.uploadedVideos = [];
  os.saweriaHistory = [];
  os.danaTransactions = [
    {
      id: 1,
      title: 'Modal Awal Kreator DANA',
      type: 'in',
      amount: 150000,
      source: 'DANA Indonesia',
      time: 'H1 • 08:00'
    }
  ];
  os.achievedMilestones = [];
  os.activeCollabId = null;
  os.gameMinutes = 480;
  os.pcSpecs = {
    equippedCpuId: 'cpu_i3_4130',
    equippedGpuId: 'gpu_gt730',
    ownedCpus: ['cpu_i3_4130'],
    ownedGpus: ['gpu_gt730'],
    ramTier: 1
  };
  SHOPEE_GEAR.forEach(g => { g.level = g.id === 'modbot' ? 0 : 1; });
  saveGameProgress(false);
  renderYouTubeOwnedGames();
  renderYourChannelView();
  renderUploadedVideos();
  renderShortsTab();
  renderSteamCatalog();
  renderSaweriaApp();
  renderDanaApp();
  renderShopeeApp();
  renderPcSpecsApp();
  updateSystemClock();
  syncAllBalancesUI();
  showWinToast('🔄', 'Progres Direset', 'Channel dimulai ulang dari 0 Subscribers & LocalStorage diperbarui.');
}

// --------------------------------------------------------------------------
// 9. YOUTUBE STUDIO: GAME SELECTION, UPLOAD VIDEO & LIVE STREAMING
// --------------------------------------------------------------------------
function switchYouTubeTab(tab) {
  sfx.init();
  sfx.playClick(540);
  const isLiveTab = tab === 'live';
  const isUploadTab = tab === 'upload';
  const isChannelTab = tab === 'channel';
  const isShortsTab = tab === 'shorts';

  document.getElementById('yt-view-live').classList.toggle('hidden', !isLiveTab);
  document.getElementById('yt-view-upload').classList.toggle('hidden', !isUploadTab);
  document.getElementById('yt-view-channel').classList.toggle('hidden', !isChannelTab);
  document.getElementById('yt-view-shorts').classList.toggle('hidden', !isShortsTab);

  document.getElementById('yt-tab-live-btn').className = isLiveTab
    ? 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-rose-600 text-white shadow cursor-pointer'
    : 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer';

  document.getElementById('yt-tab-upload-btn').className = isUploadTab
    ? 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-rose-600 text-white shadow cursor-pointer'
    : 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer';

  document.getElementById('yt-tab-channel-btn').className = isChannelTab
    ? 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-rose-600 text-white shadow cursor-pointer flex items-center gap-1.5'
    : 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer flex items-center gap-1.5';

  document.getElementById('yt-tab-shorts-btn').className = isShortsTab
    ? 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-rose-600 text-white shadow cursor-pointer flex items-center gap-1.5'
    : 'px-3.5 py-1.5 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer flex items-center gap-1.5';

  if (isLiveTab) {
    setTimeout(resizeStudioCanvas, 20);
  } else if (isUploadTab) {
    renderUploadGameOptions();
  } else if (isChannelTab) {
    renderYourChannelView();
  } else if (isShortsTab) {
    renderShortsTab();
  }
}

function getChannelHandle() {
  const clean = os.channelName.toLowerCase().replace(/[^a-z0-9]/g, '');
  return '@' + (clean || 'creatorid');
}

function getGameThumbnailSvg(gameId) {
  const map = {
    minecraft: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="125" fill="#38bdf8"/><rect y="125" width="320" height="55" fill="#16a34a"/><rect x="195" y="65" width="75" height="60" fill="#22d3ee" stroke="#0891b2" stroke-width="3"/><rect x="70" y="88" width="24" height="37" fill="#15803d"/><text x="16" y="34" fill="#fff" font-size="14" font-weight="900">100 HARI HARDCORE!</text></svg>`,
    wukong: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#1c1917"/><circle cx="215" cy="90" r="46" fill="none" stroke="#fbbf24" stroke-width="5"/><line x1="55" y1="125" x2="255" y2="55" stroke="#fde047" stroke-width="7"/><text x="16" y="34" fill="#fde047" font-size="14" font-weight="900">NO DAMAGE BOSS FIGHT</text></svg>`,
    fps: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#0f172a"/><circle cx="160" cy="95" r="28" fill="none" stroke="#22d3ee" stroke-width="3"/><line x1="120" y1="95" x2="200" y2="95" stroke="#22d3ee" stroke-width="2"/><line x1="160" y1="55" x2="160" y2="135" stroke="#22d3ee" stroke-width="2"/><text x="16" y="34" fill="#f43f5e" font-size="14" font-weight="900">1v5 CLUTCH RADIANT!</text></svg>`,
    horror: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#030712"/><circle cx="145" cy="95" r="7" fill="#ef4444"/><circle cx="175" cy="95" r="7" fill="#ef4444"/><text x="16" y="34" fill="#fca5a5" font-size="14" font-weight="900">JANGAN NONTON SENDIRI</text></svg>`,
    racing: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#3b0764"/><polygon points="110,180 150,90 170,90 210,180" fill="#1e293b"/><rect x="132" y="128" width="56" height="22" rx="6" fill="#e11d48"/><text x="16" y="34" fill="#38bdf8" font-size="14" font-weight="900">TOP SPEED 380 KM/H!</text></svg>`,
    gta6: `<svg viewBox="0 0 320 180" class="w-full h-full"><defs><linearGradient id="th_gta" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#be185d"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs><rect width="320" height="180" fill="url(#th_gta)"/><circle cx="160" cy="115" r="42" fill="#fde047"/><rect y="120" width="320" height="60" fill="#0f172a"/><text x="16" y="34" fill="#fff" font-size="14" font-weight="900">VICE CITY HEIST GTA VI!</text></svg>`,
    rdr2: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#9a3412"/><rect y="120" width="320" height="60" fill="#451a03"/><circle cx="240" cy="65" r="24" fill="#fed7aa"/><text x="16" y="34" fill="#fef08a" font-size="14" font-weight="900">WILD WEST OUTLAW RDR2</text></svg>`,
    eldenring: `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#090d16"/><circle cx="220" cy="80" r="48" fill="#facc15" opacity="0.45"/><text x="16" y="34" fill="#fde047" font-size="14" font-weight="900">ELDEN RING FINAL BOSS</text></svg>`
  };
  return map[gameId] || `<svg viewBox="0 0 320 180" class="w-full h-full"><rect width="320" height="180" fill="#1e3a8a"/><polygon points="140,65 195,95 140,125" fill="#fff"/><text x="16" y="34" fill="#93c5fd" font-size="14" font-weight="900">REACT &amp; CHATTING SERU</text></svg>`;
}

function toggleChannelCustomizer(forceOpen) {
  sfx.init();
  sfx.playClick(540);
  os.channelCustomizerOpen = typeof forceOpen === 'boolean' ? forceOpen : !os.channelCustomizerOpen;
  renderYourChannelView();
}

function openChannelCustomizer(tab) {
  sfx.init();
  sfx.playClick(560);
  os.channelCustomizerOpen = true;
  os.channelCustomizerTab = tab;
  renderYourChannelView();
}

function switchCustomizerTab(tab) {
  sfx.init();
  sfx.playClick(520);
  os.channelCustomizerTab = tab;
  renderYourChannelView();
}

function toggleBioEditor() {
  const box = document.getElementById('yc-bio-editor');
  box.classList.toggle('hidden');
  if (!box.classList.contains('hidden')) {
    document.getElementById('yc-bio-input').value = os.channelBio;
    document.getElementById('yc-bio-input').focus();
  }
}

function saveChannelBio() {
  sfx.init();
  sfx.playClick(600);
  const val = document.getElementById('yc-bio-input').value.trim();
  if (val) {
    os.channelBio = val;
  }
  document.getElementById('yc-bio-editor').classList.add('hidden');
  renderYourChannelView();
  showWinToast('✅', 'Bio Channel Diperbarui', 'Deskripsi channel berhasil disimpan!');
}

function buyOrEquipAvatar(avatarId) {
  sfx.init();
  const item = AVATAR_CATALOG.find(a => a.id === avatarId);
  if (!item) return;

  if (os.ownedAvatars.includes(avatarId)) {
    os.equippedAvatarId = avatarId;
    sfx.playClick(620);
    showWinToast('👤', 'Foto Profil Diganti!', `Sekarang menggunakan PP "${item.name}".`);
  } else {
    if (os.danaBalance < item.price) {
      showWinToast('💳', 'Saldo DANA Kurang', `Butuh ${formatRupiah(item.price)} untuk membeli PP ini.`);
      return;
    }
    os.ownedAvatars.push(avatarId);
    os.equippedAvatarId = avatarId;
    addDanaTransaction(`Beli PP YouTube: ${item.name}`, 'out', item.price, 'YouTube Store');
    sfx.playCashRegister();
    showWinToast('👤', 'PP Baru Terpasang!', `PP "${item.name}" berhasil dibeli & dipasang!`);
  }

  renderYourChannelView();
  syncAllBalancesUI();
}

function buyOrEquipBanner(bannerId) {
  sfx.init();
  const item = BANNER_CATALOG.find(b => b.id === bannerId);
  if (!item) return;

  if (os.ownedBanners.includes(bannerId)) {
    os.equippedBannerId = bannerId;
    sfx.playClick(620);
    showWinToast('🖼️', 'Banner Diganti!', `Sekarang menggunakan Banner "${item.name}".`);
  } else {
    if (os.danaBalance < item.price) {
      showWinToast('💳', 'Saldo DANA Kurang', `Butuh ${formatRupiah(item.price)} untuk membeli Banner ini.`);
      return;
    }
    os.ownedBanners.push(bannerId);
    os.equippedBannerId = bannerId;
    addDanaTransaction(`Beli Banner YouTube: ${item.name}`, 'out', item.price, 'YouTube Store');
    sfx.playCashRegister();
    showWinToast('🖼️', 'Banner Baru Terpasang!', `Banner "${item.name}" berhasil dibeli & dipasang!`);
  }

  renderYourChannelView();
  syncAllBalancesUI();
}

function renderYourChannelView() {
  const avatarObj = AVATAR_CATALOG.find(a => a.id === os.equippedAvatarId) || AVATAR_CATALOG[0];
  const bannerObj = BANNER_CATALOG.find(b => b.id === os.equippedBannerId) || BANNER_CATALOG[0];

  const bannerEl = document.getElementById('yc-banner-display');
  const avatarEl = document.getElementById('yc-avatar-display');
  if (bannerEl) bannerEl.innerHTML = bannerObj.svg;
  if (avatarEl) avatarEl.innerHTML = avatarObj.svg;

  document.getElementById('yc-channel-name').textContent = os.channelName;
  document.getElementById('yc-channel-handle').textContent = getChannelHandle();
  document.getElementById('yc-channel-subs').textContent = `${formatCompact(os.subs)} subscriber`;
  document.getElementById('yc-channel-videocount').textContent = `${os.uploadedVideos.length} video`;
  document.getElementById('yc-channel-bio').textContent = os.channelBio;

  // Customizer Panel
  const custPanel = document.getElementById('yc-customizer-panel');
  custPanel.classList.toggle('hidden', !os.channelCustomizerOpen);

  if (os.channelCustomizerOpen) {
    document.getElementById('yc-cust-dana').textContent = formatRupiah(os.danaBalance);
    const isAvTab = os.channelCustomizerTab === 'avatar';

    document.getElementById('yc-cust-tab-avatar').className = isAvTab
      ? 'px-3 py-1.5 rounded-lg text-xs font-extrabold bg-rose-600 text-white cursor-pointer'
      : 'px-3 py-1.5 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer';
    document.getElementById('yc-cust-tab-banner').className = !isAvTab
      ? 'px-3 py-1.5 rounded-lg text-xs font-extrabold bg-rose-600 text-white cursor-pointer'
      : 'px-3 py-1.5 rounded-lg text-xs font-extrabold bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer';

    const custGrid = document.getElementById('yc-customizer-grid');
    if (isAvTab) {
      custGrid.innerHTML = AVATAR_CATALOG.map(av => {
        const isEquipped = os.equippedAvatarId === av.id;
        const isOwned = os.ownedAvatars.includes(av.id);
        const canAfford = os.danaBalance >= av.price;

        let btnHtml = '';
        if (isEquipped) {
          btnHtml = `<button class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300" disabled>✅ Sedang Dipakai</button>`;
        } else if (isOwned) {
          btnHtml = `<button onclick="buyOrEquipAvatar('${av.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-sky-600 hover:bg-sky-500 text-white cursor-pointer">🔄 Pakai PP Ini</button>`;
        } else {
          btnHtml = `<button onclick="buyOrEquipAvatar('${av.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
            canAfford ? 'bg-rose-600 hover:bg-rose-500 text-white shadow' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }" ${!canAfford ? 'disabled' : ''}>💳 Beli PP • ${formatRupiah(av.price)}</button>`;
        }

        return `
          <div class="rounded-xl bg-slate-900/95 border ${isEquipped ? 'border-emerald-400/50' : 'border-white/10'} p-3 flex flex-col justify-between gap-2.5">
            <div class="flex items-center gap-3">
              <div class="w-14 h-14 rounded-full overflow-hidden border border-white/20 shrink-0">${av.svg}</div>
              <div class="min-w-0">
                <span class="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold text-amber-300">${av.tag}</span>
                <div class="text-xs font-extrabold text-white truncate mt-1">${av.name}</div>
                <div class="text-[11px] font-mono-code font-bold text-slate-300 mt-0.5">${av.price === 0 ? 'Gratis' : formatRupiah(av.price)}</div>
              </div>
            </div>
            ${btnHtml}
          </div>
        `;
      }).join('');
    } else {
      custGrid.innerHTML = BANNER_CATALOG.map(bn => {
        const isEquipped = os.equippedBannerId === bn.id;
        const isOwned = os.ownedBanners.includes(bn.id);
        const canAfford = os.danaBalance >= bn.price;

        let btnHtml = '';
        if (isEquipped) {
          btnHtml = `<button class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300" disabled>✅ Sedang Dipakai</button>`;
        } else if (isOwned) {
          btnHtml = `<button onclick="buyOrEquipBanner('${bn.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold bg-sky-600 hover:bg-sky-500 text-white cursor-pointer">🔄 Pakai Banner Ini</button>`;
        } else {
          btnHtml = `<button onclick="buyOrEquipBanner('${bn.id}')" class="w-full py-1.5 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
            canAfford ? 'bg-rose-600 hover:bg-rose-500 text-white shadow' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }" ${!canAfford ? 'disabled' : ''}>💳 Beli Banner • ${formatRupiah(bn.price)}</button>`;
        }

        return `
          <div class="rounded-xl bg-slate-900/95 border ${isEquipped ? 'border-emerald-400/50' : 'border-white/10'} p-3 flex flex-col justify-between gap-2">
            <div>
              <div class="w-full h-16 rounded-lg overflow-hidden border border-white/15 mb-2">${bn.svg}</div>
              <div class="flex items-center justify-between gap-1">
                <span class="text-xs font-extrabold text-white truncate">${bn.name}</span>
                <span class="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-bold text-amber-300 shrink-0">${bn.tag}</span>
              </div>
              <div class="text-[11px] font-mono-code font-bold text-slate-300 mt-0.5">${bn.price === 0 ? 'Gratis' : formatRupiah(bn.price)}</div>
            </div>
            ${btnHtml}
          </div>
        `;
      }).join('');
    }
  }

  // Uploaded Videos Grid (YouTube Channel Video Tab style)
  const vidGrid = document.getElementById('yc-videos-grid');
  if (os.uploadedVideos.length === 0) {
    vidGrid.innerHTML = `
      <div class="col-span-full rounded-2xl bg-white/5 border border-white/10 p-6 text-center space-y-2.5">
        <div class="text-2xl">🎬</div>
        <div class="text-xs font-extrabold text-white">Channel ini belum memiliki video yang di-upload</div>
        <p class="text-[11px] text-slate-400">Rekam dan upload video pertamamu agar muncul di halaman Your Channel!</p>
        <button onclick="switchYouTubeTab('upload')" class="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs cursor-pointer">
          + Upload Video Pertama
        </button>
      </div>
    `;
  } else {
    vidGrid.innerHTML = os.uploadedVideos.map(v => `
      <div class="group rounded-xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-white/25 transition flex flex-col">
        <div class="relative aspect-video w-full bg-slate-900 overflow-hidden">
          ${getGameThumbnailSvg(v.gameId)}
          <span class="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 font-mono-code text-[10px] font-bold text-white">
            ${v.duration || '10:24'}
          </span>
        </div>
        <div class="p-3 flex items-start gap-2.5">
          <div class="w-8 h-8 rounded-full overflow-hidden border border-white/15 shrink-0 mt-0.5">
            ${avatarObj.svg}
          </div>
          <div class="min-w-0 flex-1">
            <div class="text-xs font-extrabold text-white line-clamp-2 leading-snug">${v.title}</div>
            <div class="text-[10px] text-slate-400 mt-1">${v.gameName}</div>
            <div class="text-[10px] text-slate-400 font-mono-code">
              ${formatCompact(v.views)} x ditonton • ${v.time}
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function selectYouTubeGame(gameId, autoTitle = true) {
  if (!os.ownedGames.includes(gameId)) return;
  const g = GAMES_CATALOG.find(item => item.id === gameId) || GAMES_CATALOG[0];
  os.selectedGameId = g.id;

  if (autoTitle) {
    os.streamTitle = g.titlePreset;
    document.getElementById('stream-title-input').value = g.titlePreset;
  }

  document.getElementById('active-game-pill').textContent = g.name;
  const switcher = document.getElementById('live-game-switcher');
  if (switcher) switcher.value = g.id;

  os.finaleClimaxAnnouncedFor = null;
  if (os.isLive) {
    document.getElementById('stream-topic-badge').textContent = os.streamTitle;
    const compat = evaluateGameSpecCompatibility(g);
    const st = getGameCompletionStatus(g.id);
    if (!compat.isSmooth) {
      addChatMessage({ type: 'system', text: `⚠️ PERINGATAN: Spek PC di bawah minimum ${g.name} (${compat.estimatedFps} FPS)! Progres tamat melambat & live ngelag!` });
      showWinToast('⚠️', 'Spek PC Kurang!', `Kurang ${compat.bottlenecks.join(' & ')} — Live akan patah-patah!`);
    } else {
      addChatMessage({ type: 'system', text: `🎮 Streamer mengganti game ke ${g.name} • Progres Tamat: ${formatHoursMinutes(st.playedMinutes)} / ${g.targetHours} Jam (${st.pct.toFixed(1)}%)` });
      showWinToast('🎮', 'Ganti Game Live', `${g.name} (${st.pct.toFixed(1)}% menuju tamat ${g.targetHours} jam)`);
    }
  }
  renderYouTubeOwnedGames();
  syncAllBalancesUI();
}

function renderYouTubeOwnedGames() {
  const grid = document.getElementById('yt-owned-games-grid');
  const switcher = document.getElementById('live-game-switcher');
  const specBanner = document.getElementById('yt-selected-spec-banner');
  if (!grid) return;

  grid.innerHTML = '';
  if (switcher) switcher.innerHTML = '';

  const activeGame = GAMES_CATALOG.find(item => item.id === os.selectedGameId) || GAMES_CATALOG[0];
  const activeCompat = evaluateGameSpecCompatibility(activeGame);
  if (specBanner) {
    if (activeCompat.isSmooth) {
      specBanner.className = 'rounded-xl px-3 py-2 text-[11px] flex flex-wrap items-center justify-between gap-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-200';
      specBanner.innerHTML = `
        <span>✅ Spek PC memenuhi minimum <strong>${activeGame.name}</strong> (Lancar ${activeCompat.estimatedFps} FPS)</span>
        <button onclick="openApp('pcspecs')" class="underline font-bold hover:text-white cursor-pointer">Detail Spek PC ↗</button>
      `;
    } else {
      specBanner.className = 'rounded-xl px-3 py-2 text-[11px] flex flex-wrap items-center justify-between gap-2 bg-rose-500/20 border border-rose-400/40 text-rose-200';
      specBanner.innerHTML = `
        <span>⚠️ <strong>SPEK PC KURANG (${activeCompat.bottlenecks.join(', ')})!</strong> Live bakal ngelag (${activeCompat.estimatedFps} FPS)</span>
        <button onclick="openApp('shopee')" class="underline font-extrabold text-amber-300 hover:text-white cursor-pointer">Upgrade PC di Shopee ↗</button>
      `;
    }
  }

  os.ownedGames.forEach(gid => {
    const g = GAMES_CATALOG.find(item => item.id === gid);
    if (!g) return;
    const selected = g.id === os.selectedGameId;
    const compat = evaluateGameSpecCompatibility(g);
    const st = getGameCompletionStatus(g.id);

    const btn = document.createElement('button');
    btn.className = `p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between gap-1.5 ${
      selected
        ? 'bg-rose-500/20 border-rose-400 text-white'
        : 'bg-slate-950/70 border-white/10 text-slate-300 hover:border-white/30'
    }`;
    btn.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-1">
          <div class="text-xs font-extrabold truncate">${g.name}</div>
          ${st.completions > 0 ? `<span class="px-1.5 py-0.2 rounded bg-emerald-500/25 text-emerald-300 text-[9px] font-extrabold shrink-0">🏆 ${st.completions}x</span>` : ''}
        </div>
        <div class="flex items-center justify-between text-[10px] mt-0.5">
          <span class="text-amber-300 font-mono-code font-bold">⏱️ ${formatHoursMinutes(st.playedMinutes)} / ${g.targetHours}j</span>
          <span class="font-mono-code font-bold ${compat.isSmooth ? 'text-emerald-400' : 'text-rose-400'}">
            ${compat.isSmooth ? `✅ ${compat.estimatedFps} FPS` : `⚠️ ${compat.estimatedFps} FPS`}
          </span>
        </div>
      </div>
      <div class="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
        <div class="h-full bg-gradient-to-r from-amber-400 to-emerald-400" style="width: ${Math.max(2, st.pct)}%;"></div>
      </div>
    `;
    btn.onclick = () => {
      sfx.init();
      sfx.playClick(560);
      selectYouTubeGame(g.id, true);
    };
    grid.appendChild(btn);

    if (switcher) {
      const opt = document.createElement('option');
      opt.value = g.id;
      opt.textContent = `${g.name} (${compat.isSmooth ? 'Lancar' : 'Ngelag'})`;
      opt.selected = selected;
      switcher.appendChild(opt);
    }
  });
}

function renderUploadGameOptions() {
  const sel = document.getElementById('upload-game-select');
  if (!sel) return;
  sel.innerHTML = os.ownedGames.map(gid => {
    const g = GAMES_CATALOG.find(item => item.id === gid);
    return `<option value="${g.id}">${g.name} (Mult x${g.viewerMult})</option>`;
  }).join('');
}

function produceAndUploadVideo() {
  sfx.init();
  if (os.energy < 20) {
    showWinToast('⚡', 'Energi Kurang!', 'Energi minimal 20% untuk merekam & mengedit video.');
    return;
  }

  const gameId = document.getElementById('upload-game-select').value;
  const concept = document.getElementById('upload-concept-select').value;
  const titleInput = document.getElementById('upload-title-input').value.trim();
  const g = GAMES_CATALOG.find(item => item.id === gameId) || GAMES_CATALOG[0];
  const title = titleInput || `${g.name} Gameplay Epik!`;

  os.energy = Math.max(0, os.energy - 20);
  const micLvl = SHOPEE_GEAR.find(x => x.id === 'mic').level;
  const camLvl = SHOPEE_GEAR.find(x => x.id === 'cam').level;

  const conceptMult = concept === 'challenge' ? 1.35 : concept === 'review' ? 1.25 : 1.15;
  // Realistic progression from 0 subs upward
  const baseAudience = 35 + Math.pow(os.subs, 0.86) * 1.4;
  const views = Math.round(baseAudience * g.viewerMult * conceptMult * (1 + (camLvl - 1) * 0.18));
  const newSubs = Math.max(2, Math.round(views * 0.042 * (1 + (micLvl - 1) * 0.15)));
  const adsense = Math.round(views * 40 * (1 + (micLvl - 1) * 0.12));

  os.subs += newSubs;
  addDanaTransaction(`AdSense Video: ${title.slice(0, 22)}...`, 'in', adsense, 'YouTube AdSense');

  const randMins = 6 + Math.floor(Math.random() * 18);
  const randSecs = Math.floor(Math.random() * 60).toString().padStart(2, '0');

  os.uploadedVideos.unshift({
    id: Date.now(),
    gameId: g.id,
    title,
    gameName: g.name,
    views,
    newSubs,
    adsense,
    duration: `${randMins}:${randSecs}`,
    time: getTimeStr()
  });

  sfx.playFanfare();
  showWinToast('🎬', 'Video Berhasil Di-Upload!', `+${formatCompact(views)} Views, +${newSubs} Subs & +${formatRupiah(adsense)} ke DANA!`);
  os.recentActivityTimer = 120;
  advanceSponsorContracts('upload_video', 1);
  renderUploadedVideos();
  renderYourChannelView();
  checkMilestones();
  syncAllBalancesUI();
}

function renderUploadedVideos() {
  const list = document.getElementById('uploaded-videos-list');
  if (os.uploadedVideos.length === 0) return;

  list.innerHTML = os.uploadedVideos.map(v => `
    <div class="rounded-xl bg-slate-900/90 border border-white/10 p-3 flex flex-wrap items-center justify-between gap-2">
      <div>
        <div class="text-xs font-extrabold text-white">${v.title}</div>
        <div class="text-[10px] text-slate-400 mt-0.5">${v.gameName} • Diupload ${v.time}</div>
      </div>
      <div class="flex items-center gap-3 text-[11px] font-mono-code">
        <span class="text-cyan-300">👁️ ${formatCompact(v.views)}</span>
        <span class="text-rose-400">+${v.newSubs} Subs</span>
        <span class="text-emerald-400 font-bold">+${formatRupiah(v.adsense)}</span>
      </div>
    </div>
  `).join('');
}

// --------------------------------------------------------------------------
// 10. LIVE STREAM LIFECYCLE & INTERACTIONS
// --------------------------------------------------------------------------
function startLiveStream() {
  sfx.init();
  if (os.utilityBill >= 75000) {
    sfx.playAlertBeep();
    showWinToast('⚡', 'Listrik & WiFi Terputus!', `Bayar tagihan sebesar ${formatRupiah(os.utilityBill)} via DANA sebelum mulai Live!`);
    openApp('dana');
    return;
  }

  sfx.playFanfare();

  const customTitle = document.getElementById('stream-title-input').value.trim();
  if (customTitle) os.streamTitle = customTitle;

  os.isLive = true;
  os.streamSeconds = 0;
  os.hype = 55;
  os.energy = Math.max(45, os.energy);
  os.sessionNewSubs = 0;
  os.sessionSaweria = 0;
  os.activeTrollCount = 0;
  os.donationCooldown = 8;
  os.activeCrisis = null;
  os.qteActive = false;

  const camLvl = SHOPEE_GEAR.find(u => u.id === 'cam').level;
  // Start small when subs are 0, and scale organically as channel grows to millions!
  os.viewers = Math.max(1, Math.round(1 + Math.pow(os.subs, 0.72) * 0.35 + (camLvl - 1) * 3));
  os.peakViewers = os.viewers;

  document.getElementById('yt-prelive-box').classList.add('hidden');
  document.getElementById('yt-activelive-box').classList.remove('hidden');
  document.getElementById('yt-win-live-tag').classList.remove('hidden');
  document.getElementById('badge-icon-youtube').classList.remove('hidden');

  document.getElementById('live-status-pill').className = 'px-2 py-0.5 rounded text-[10px] font-extrabold bg-rose-600 text-white animate-pulse';
  document.getElementById('live-status-pill').textContent = '● LIVE';
  document.getElementById('stream-topic-badge').textContent = os.streamTitle;

  document.getElementById('chat-feed').innerHTML = '';
  const activeGame = GAMES_CATALOG.find(item => item.id === os.selectedGameId) || GAMES_CATALOG[0];
  const compat = evaluateGameSpecCompatibility(activeGame);
  addChatMessage({ type: 'system', text: `🔴 Live dimulai: "${os.streamTitle}"` });
  if (!compat.isSmooth) {
    sfx.playAlertBeep();
    addChatMessage({
      type: 'system',
      text: `⚠️ SPEK PC DI BAWAH MINIMUM (${compat.bottlenecks.join(' & ')})! Stream ngelag di ${compat.estimatedFps} FPS!`
    });
  }
  setAvatarMood(compat.isSmooth ? 'hype' : 'shock', 2.0);
  syncAllBalancesUI();
}

function endLiveStream(reason = 'Siaran langsung selesai!') {
  if (!os.isLive) return;
  os.isLive = false;
  os.qteActive = false;
  os.activeCrisis = null;

  document.getElementById('qte-overlay').classList.add('hidden');
  document.getElementById('event-alert-box').classList.add('hidden');
  document.getElementById('saweria-alert-banner').classList.add('hidden');
  document.getElementById('yt-activelive-box').classList.add('hidden');
  document.getElementById('yt-prelive-box').classList.remove('hidden');
  document.getElementById('yt-win-live-tag').classList.add('hidden');
  document.getElementById('badge-icon-youtube').classList.add('hidden');

  document.getElementById('live-status-pill').className = 'px-2 py-0.5 rounded text-[10px] font-extrabold bg-slate-800 text-slate-400';
  document.getElementById('live-status-pill').textContent = 'OFFLINE';

  // AdSense payout goes directly to DANA
  const adsense = Math.round(os.peakViewers * 45 + os.streamSeconds * 65);
  if (adsense > 0) {
    addDanaTransaction('Gaji AdSense Live Stream', 'in', adsense, 'YouTube AdSense');
  }

  // Accumulate electricity & WiFi bill + grant 1 clip for Shorts
  const billCharge = Math.max(8000, Math.round(8000 + os.streamSeconds * 180));
  os.utilityBill += billCharge;
  if (os.streamSeconds >= 10) {
    os.availableClips++;
  }

  showWinToast(
    '📊',
    'Live Stream Selesai!',
    `${reason} AdSense +${formatRupiah(adsense)} ke DANA, +1 Klip Shorts, Tagihan listrik +${formatRupiah(billCharge)}.`
  );
  syncAllBalancesUI();
  saveGameProgress(false);
}

function triggerSaweriaDonation(isEndingCelebration = false) {
  const micLvl = SHOPEE_GEAR.find(u => u.id === 'mic').level;
  const g = GAMES_CATALOG.find(item => item.id === os.selectedGameId) || GAMES_CATALOG[0];
  const isTrending = os.trendingGames.includes(g.id);
  const trendDonMult = isTrending ? 1.35 : 1.0;
  const v = os.viewers;
  const donCount = os.totalDonationCount;

  // Progressive Saweria pool: starts with small Rp 2rb - 15rb tips, gradually unlocking tens/hundreds of thousands & rare million-rupiah Sultans
  let amount = 2000;
  let isSultanJackpot = false;
  const sultanRoll = Math.random();
  const sultanLuck = Math.min(0.22, (v / 8000) + (donCount * 0.0012));

  if (v >= 1500 && donCount >= 25 && sultanRoll < sultanLuck * 0.2) {
    // HOKI SULTAN JUTAAN! (Channel besar & sering disawer)
    const megaTiers = [1000000, 1500000, 2000000, 3000000];
    amount = megaTiers[Math.floor(Math.random() * megaTiers.length)];
    isSultanJackpot = true;
  } else if (v >= 350 && sultanRoll < sultanLuck * 0.85) {
    // Sultan Ratusan Ribu
    const bigTiers = [100000, 150000, 200000, 300000];
    amount = bigTiers[Math.floor(Math.random() * bigTiers.length)];
  } else if (v >= 120) {
    // Channel mulai ramai (Rp 10rb - 50rb)
    const midTiers = [10000, 10000, 15000, 20000, 25000, 30000, 50000];
    amount = midTiers[Math.floor(Math.random() * midTiers.length)];
  } else if (v >= 35) {
    // Channel berkembang (Rp 5rb - 25rb)
    const growingTiers = [5000, 5000, 10000, 10000, 15000, 20000, 25000];
    amount = growingTiers[Math.floor(Math.random() * growingTiers.length)];
  } else {
    // Awal merintis dari 0 (Rp 2rb - 15rb)
    const starterTiers = [2000, 2000, 5000, 5000, 5000, 10000, 10000, 15000];
    amount = starterTiers[Math.floor(Math.random() * starterTiers.length)];
  }

  // Subtle bonus from mic quality & game tier without inflating starter donations too fast
  const gentleBonus = (1 + (micLvl - 1) * 0.08 + (g.donationMult - 1) * 0.25) * trendDonMult;
  amount = Math.max(2000, Math.round((amount * gentleBonus) / 1000) * 1000);

  // Set natural cooldown before next automatic donation can arrive
  os.donationCooldown = Math.max(5, Math.round(16 - Math.min(10, v / 150)));

  const stNow = getGameCompletionStatus(g.id);
  const sender = VIEWER_NAMES[Math.floor(Math.random() * VIEWER_NAMES.length)];
  let msg = DONATION_MESSAGES[Math.floor(Math.random() * DONATION_MESSAGES.length)];
  if (isEndingCelebration) {
    msg = `🏆 SELAMAT ${g.name.toUpperCase()} TAMAT!! NIH SAWERAN PERAYAAN ENDING!! 🎉`;
  } else if (isSultanJackpot) {
    msg = '👑 SULTAN GILA!! NIH BUAT RAKIT PC RTX 5090 & BELI GAME BARU!!';
  } else if (stNow.isFinaleClimax) {
    msg = FINALE_DONATION_MESSAGES[Math.floor(Math.random() * FINALE_DONATION_MESSAGES.length)];
  }

  // Add to Saweria Pending Balance!
  os.totalDonationCount++;
  os.saweriaPending += amount;
  os.saweriaTotal += amount;
  os.sessionSaweria += amount;
  os.hype = Math.min(100, os.hype + (isSultanJackpot ? 20 : 6));

  os.saweriaHistory.unshift({
    id: Date.now() + Math.random(),
    sender,
    amount,
    message: msg,
    time: getTimeStr()
  });
  if (os.saweriaHistory.length > 25) os.saweriaHistory.pop();

  if (isSultanJackpot) {
    sfx.playFanfare();
    showWinToast('👑', 'HOKI SULTAN JUTAAN!', `${sender} baru saja sawer ${formatRupiah(amount)}!!`);
  } else {
    sfx.playDonationChime();
  }
  setAvatarMood('happy', 2.2);
  addChatMessage({ sender, text: msg, type: 'donation', amount });
  spawnFloatingPopup(
    isSultanJackpot ? `👑 SULTAN +${formatRupiah(amount)}!` : `🎁 Saweria +${formatRupiah(amount)}!`,
    isSultanJackpot ? 'text-yellow-300 text-base' : 'text-amber-300',
    0.42,
    0.35
  );

  const banner = document.getElementById('saweria-alert-banner');
  document.getElementById('sc-sender').textContent = sender;
  document.getElementById('sc-amount').textContent = formatRupiah(amount);
  document.getElementById('sc-msg').textContent = msg;
  banner.classList.remove('hidden');
  clearTimeout(banner._t);
  banner._t = setTimeout(() => banner.classList.add('hidden'), isSultanJackpot ? 5000 : 3500);

  if (os.windows.saweria.open && !os.windows.saweria.minimized) {
    renderSaweriaApp();
  }
  syncAllBalancesUI();
}

function addChatMessage({ sender, text, type = 'normal', amount = 0 }) {
  const feed = document.getElementById('chat-feed');
  if (feed.children.length === 1 && feed.firstElementChild.classList.contains('text-center')) {
    feed.innerHTML = '';
  }

  const item = document.createElement('div');
  item.className = 'chat-item rounded-lg px-2.5 py-1.5 leading-snug break-words';

  if (type === 'donation') {
    item.className += ' bg-amber-500/25 border border-amber-400/50 text-amber-100';
    item.innerHTML = `
      <div class="flex items-center justify-between text-[10px] font-extrabold text-amber-300">
        <span>🎁 ${sender}</span>
        <span class="font-mono-code">${formatRupiah(amount)}</span>
      </div>
      <div class="font-semibold text-white">${text}</div>
    `;
  } else if (type === 'troll') {
    os.activeTrollCount++;
    updateTrollBadge();
    item.dataset.troll = 'true';
    item.className += ' bg-rose-950/70 border border-rose-500/50 text-rose-200 cursor-pointer hover:bg-rose-900';
    item.innerHTML = `<span class="font-extrabold text-rose-400">⚠️ ${sender}: </span><span>${text}</span>`;
    item.onclick = () => banSingleTrollElement(item);
  } else if (type === 'streamer') {
    item.className += ' bg-cyan-950/70 border border-cyan-400/40 text-cyan-100';
    item.innerHTML = `<span class="font-extrabold text-cyan-300">🎙️ ${os.channelName}: </span><span>${text}</span>`;
  } else if (type === 'system') {
    item.className += ' bg-slate-800/80 text-amber-300 font-bold text-center text-[10px]';
    item.textContent = text;
  } else {
    item.className += ' bg-slate-900/60 text-slate-200';
    item.innerHTML = `<span class="font-bold text-cyan-300">${sender}: </span><span>${text}</span>`;
  }

  feed.appendChild(item);
  while (feed.children.length > 40) {
    if (feed.firstElementChild.dataset.troll === 'true') {
      os.activeTrollCount = Math.max(0, os.activeTrollCount - 1);
      updateTrollBadge();
    }
    feed.removeChild(feed.firstElementChild);
  }
  feed.scrollTop = feed.scrollHeight;
}

function banSingleTrollElement(el) {
  if (!el || el.dataset.troll !== 'true') return;
  sfx.init();
  sfx.playBanHammer();
  el.dataset.troll = 'false';
  el.className = 'chat-item rounded-lg px-2.5 py-1 bg-slate-900/40 text-slate-500 italic text-[10px]';
  el.textContent = '🛡️ Pesan dihapus Moderator.';
  el.onclick = null;

  os.activeTrollCount = Math.max(0, os.activeTrollCount - 1);
  os.hype = Math.min(100, os.hype + 4);
  updateTrollBadge();
  syncAllBalancesUI();
}

function banAllTrolls() {
  const trolls = document.getElementById('chat-feed').querySelectorAll('[data-troll="true"]');
  if (trolls.length === 0) {
    showWinToast('🛡️', 'Chat Aman', 'Tidak ada komentar hater saat ini.');
    return;
  }
  trolls.forEach(el => banSingleTrollElement(el));
}

function updateTrollBadge() {
  const badge = document.getElementById('troll-badge');
  if (os.activeTrollCount > 0) {
    badge.classList.remove('hidden');
    badge.textContent = os.activeTrollCount;
  } else {
    badge.classList.add('hidden');
  }
}

// Streamer Actions
function actionHype() {
  if (!os.isLive || os.energy < 12) return;
  sfx.init();
  sfx.playClick(640);
  const chairLvl = SHOPEE_GEAR.find(u => u.id === 'chair').level;
  os.energy = Math.max(0, os.energy - Math.max(5, 12 - chairLvl));
  os.hype = Math.min(100, os.hype + 15);
  const gain = Math.max(1, Math.round(2 + Math.pow(os.subs, 0.55) * 0.25 + os.viewers * 0.04));
  os.viewers += gain;
  setAvatarMood('hype', 1.6);
  spawnFloatingPopup(`🔥 +${gain} Penonton!`, 'text-cyan-300', 0.4, 0.42);
  syncAllBalancesUI();
}

function actionReadChat() {
  if (!os.isLive) return;
  if (os.energy < 2) {
    showWinToast('⚡', 'Energi Kurang!', 'Butuh minimal 2% energi untuk menyapa penonton!');
    return;
  }
  sfx.init();
  sfx.playClick(520);
  os.energy = Math.max(0, Number((os.energy - 2).toFixed(2)));
  os.hype = Math.min(100, os.hype + 7);
  const micLvl = SHOPEE_GEAR.find(u => u.id === 'mic').level;
  const newSubs = Math.max(1, Math.round((1 + os.viewers * 0.03) * (1 + (micLvl - 1) * 0.15)));
  os.subs += newSubs;
  os.sessionNewSubs += newSubs;

  addChatMessage({ type: 'streamer', text: 'Terima kasih banyak yang udah nonton & sawer hari ini! ❤️' });
  setAvatarMood('happy', 1.4);
  spawnFloatingPopup(`+${newSubs} Subs!`, 'text-rose-400', 0.48, 0.42);

  const chatDonateChance = Math.min(0.16, 0.03 + os.viewers / 2500);
  if (os.donationCooldown <= 0 && Math.random() < chatDonateChance) triggerSaweriaDonation();
  checkMilestones();
  syncAllBalancesUI();
}

function actionStartClutchQTE() {
  if (!os.isLive || os.qteActive) return;
  if (os.energy < 5) {
    showWinToast('⚡', 'Energi Kurang!', 'Butuh minimal 5% energi untuk melakukan Clutch!');
    return;
  }
  sfx.init();
  sfx.playClick(700);
  os.energy = Math.max(0, Number((os.energy - 5).toFixed(2)));
  os.qteActive = true;
  os.qteNeedlePos = 0;
  os.qteDir = 1;
  os.qteZoneStart = 32 + Math.random() * 34;
  document.getElementById('qte-zone').style.left = `${os.qteZoneStart}%`;
  document.getElementById('qte-overlay').classList.remove('hidden');
  syncAllBalancesUI();
}

function resolveClutchQTE() {
  if (!os.qteActive) return;
  os.qteActive = false;
  document.getElementById('qte-overlay').classList.add('hidden');

  const hit = os.qteNeedlePos >= os.qteZoneStart && os.qteNeedlePos <= (os.qteZoneStart + os.qteZoneWidth);
  if (hit) {
    sfx.playFanfare();
    os.hype = 100;
    os.availableClips++;
    const viralViewers = Math.max(6, Math.round(8 + Math.pow(os.subs, 0.62) * 0.6 + os.viewers * 0.18));
    const viralSubs = Math.max(4, Math.round(5 + Math.pow(os.subs, 0.52) * 0.35 + os.viewers * 0.06));
    os.viewers += viralViewers;
    os.subs += viralSubs;
    setAvatarMood('hype', 2.5);
    showWinToast('🔥', 'KLIP VIRAL CLUTCH!', `+${viralViewers} Penonton, +${viralSubs} Subs & +1 Bahan Klip Shorts!`);
    if (Math.random() < Math.min(0.45, 0.12 + os.viewers / 1500)) {
      triggerSaweriaDonation();
    }
    checkMilestones();
  } else {
    sfx.playAlertBeep();
    os.hype = Math.max(10, os.hype - 12);
    setAvatarMood('shock', 1.5);
  }
  syncAllBalancesUI();
}

function actionDrinkEnergy() {
  if (!os.isLive) return;
  sfx.init();
  if (os.energyDrinks <= 0) {
    showWinToast('☕', 'Stok Kopi Habis!', 'Buka aplikasi Shopee untuk beli Kopi atau Nasi Padang!');
    openApp('shopee');
    return;
  }
  os.energyDrinks--;
  os.energy = Math.min(100, os.energy + 50);
  sfx.playClick(780);
  setAvatarMood('happy', 1.4);
  spawnFloatingPopup('⚡ +50% Energi!', 'text-lime-300', 0.36, 0.48);
  syncAllBalancesUI();
}

function checkMilestones() {
  MILESTONES.forEach((m, idx) => {
    if (os.subs >= m.subs && !os.achievedMilestones.includes(idx)) {
      os.achievedMilestones.push(idx);
      addDanaTransaction(`Bonus Sponsor ${m.badge}`, 'in', m.reward, 'YouTube Partner');
      document.getElementById('widget-tier-badge').textContent = m.badge;

      sfx.playFanfare();
      document.getElementById('playbutton-icon').textContent = m.icon;
      document.getElementById('playbutton-title').textContent = m.title;
      document.getElementById('playbutton-desc').textContent =
        `Channel ${os.channelName} menembus ${formatCompact(m.subs)} Subscribers! Bonus ${formatRupiah(m.reward)} dikirim ke DANA!`;

      const modal = document.getElementById('milestone-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  });
}

function closeMilestoneModal() {
  const modal = document.getElementById('milestone-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// --------------------------------------------------------------------------
// 11. SYNC ALL WINDOWS & WIDGETS UI
// --------------------------------------------------------------------------
function syncAllBalancesUI() {
  const rupiahDana = formatRupiah(os.danaBalance);
  const rupiahSaweria = formatRupiah(os.saweriaPending);
  const avatarObj = AVATAR_CATALOG.find(a => a.id === os.equippedAvatarId) || AVATAR_CATALOG[0];

  // Desktop Widget & Tray
  const widgetAv = document.getElementById('widget-avatar-box');
  if (widgetAv) widgetAv.innerHTML = avatarObj.svg;
  const ytMiniAv = document.getElementById('yt-tab-avatar-mini');
  if (ytMiniAv) ytMiniAv.innerHTML = avatarObj.svg;

  document.getElementById('widget-channel-name').textContent = os.channelName;
  document.getElementById('widget-subs').textContent = formatCompact(os.subs);
  document.getElementById('widget-dana').textContent = rupiahDana;
  document.getElementById('widget-saweria').textContent = rupiahSaweria;
  document.getElementById('tray-dana').textContent = rupiahDana;

  // Milestone progress bar
  const nextM = MILESTONES.find(m => os.subs < m.subs) || MILESTONES[MILESTONES.length - 1];
  const prevSubs = MILESTONES[MILESTONES.indexOf(nextM) - 1]?.subs || 0;
  const pct = Math.min(100, Math.max(5, ((os.subs - prevSubs) / (nextM.subs - prevSubs)) * 100));
  document.getElementById('widget-milestone-bar').style.width = `${pct}%`;
  document.getElementById('widget-milestone-target').textContent = `${formatCompact(nextM.subs)} Subs`;

  // Saweria Desktop Icon Notification Badge
  const sawBadge = document.getElementById('badge-icon-saweria');
  if (os.saweriaPending > 0) {
    sawBadge.classList.remove('hidden');
  } else {
    sawBadge.classList.add('hidden');
  }

  // Gmail Unread Sponsor Badge
  const unreadSponsors = os.emails.filter(m => m.status === 'pending' || m.status === 'active').length;
  const gmailBadge = document.getElementById('badge-icon-gmail');
  if (gmailBadge) {
    if (unreadSponsors > 0) {
      gmailBadge.classList.remove('hidden');
      gmailBadge.textContent = unreadSponsors;
    } else {
      gmailBadge.classList.add('hidden');
    }
  }

  // Discord Active Collab Badge
  const discordBadge = document.getElementById('badge-icon-discord');
  if (discordBadge) {
    discordBadge.classList.toggle('hidden', !os.activeCollabId);
  }

  // YouTube Shorts Clip Count Badge
  const clipBadge = document.getElementById('yt-shorts-clip-badge');
  if (clipBadge) clipBadge.textContent = os.availableClips;

  // Utility Bill Display (Desktop Widget & DANA App)
  const isOverdue = os.utilityBill >= 75000;
  const billWidgetAmt = document.getElementById('widget-bill-amount');
  if (billWidgetAmt) {
    billWidgetAmt.textContent = formatRupiah(os.utilityBill);
    billWidgetAmt.className = isOverdue
      ? 'font-mono-code font-extrabold text-rose-400 animate-pulse'
      : 'font-mono-code font-extrabold text-emerald-300';
  }
  const danaBillAmt = document.getElementById('dana-bill-amount');
  const danaBillStatus = document.getElementById('dana-bill-status-text');
  if (danaBillAmt) {
    danaBillAmt.textContent = formatRupiah(os.utilityBill);
    danaBillAmt.className = isOverdue
      ? 'font-mono-code text-base font-extrabold text-rose-400 mt-1'
      : 'font-mono-code text-base font-extrabold text-white mt-1';
  }
  if (danaBillStatus) {
    danaBillStatus.textContent = isOverdue
      ? '⚠️ JATUH TEMPO! Segera bayar agar listrik & internet tidak diputus!'
      : 'Pemakaian listrik studio & kuota internet streaming';
  }

  // YouTube Header & Live HUD
  document.getElementById('yt-header-subs').textContent = formatCompact(os.subs);
  document.getElementById('yt-header-saweria').textContent = rupiahSaweria;
  document.getElementById('stat-viewers').textContent = formatCompact(os.viewers);

  const streamHours = Math.floor(os.streamSeconds / 60).toString().padStart(2, '0');
  const streamMins = Math.floor(os.streamSeconds % 60).toString().padStart(2, '0');
  document.getElementById('stream-timer').textContent = `${streamHours}j ${streamMins}m`;

  document.getElementById('hype-text').textContent = `${Math.round(os.hype)}%`;
  document.getElementById('hype-bar').style.width = `${os.hype}%`;
  document.getElementById('energy-text').textContent = `${Math.ceil(os.energy)}%`;
  document.getElementById('energy-bar').style.width = `${os.energy}%`;
  document.getElementById('drink-stock-label').textContent = `Stok: ${os.energyDrinks}`;

  // Other open apps balances
  const steamBal = document.getElementById('steam-dana-balance');
  if (steamBal) steamBal.textContent = rupiahDana;
  const shopeeBal = document.getElementById('shopee-dana-balance');
  if (shopeeBal) shopeeBal.textContent = rupiahDana;
  const danaBal = document.getElementById('dana-balance-display');
  if (danaBal) danaBal.textContent = rupiahDana;
  const ycCustDana = document.getElementById('yc-cust-dana');
  if (ycCustDana) ycCustDana.textContent = rupiahDana;

  // Update Game Completion Progress HUD in YouTube Studio
  const compSt = getGameCompletionStatus(os.selectedGameId);
  const compBox = document.getElementById('yt-game-completion-box');
  const compIcon = document.getElementById('yt-comp-icon');
  const compLabel = document.getElementById('yt-comp-label');
  const compBadge = document.getElementById('yt-comp-badge');
  const compTime = document.getElementById('yt-comp-time');
  const compPct = document.getElementById('yt-comp-pct');
  const compBar = document.getElementById('yt-comp-bar');
  const compHint = document.getElementById('yt-comp-hint');
  const compRem = document.getElementById('yt-comp-remaining');

  if (compBox && compSt) {
    compBadge.textContent = `Tamat ${compSt.completions}x`;
    compTime.textContent = `${formatHoursMinutes(compSt.playedMinutes)} / ${compSt.game.targetHours}j 00m`;
    compPct.textContent = `(${compSt.pct.toFixed(1)}%)`;
    compBar.style.width = `${compSt.pct}%`;
    compRem.textContent = `Sisa: ${formatHoursMinutes(compSt.remainingMinutes)}`;

    if (os.isLive && compSt.isFinaleClimax) {
      compBox.className = 'bg-gradient-to-r from-rose-950/90 via-amber-950/80 to-rose-950/90 border border-amber-400/70 rounded-xl p-2.5 shadow-lg shadow-amber-500/20 transition-all duration-300';
      compIcon.textContent = '🔥';
      compLabel.textContent = `DETIK-DETIK TAMAT! (${compSt.game.name.toUpperCase()})`;
      compLabel.className = 'text-amber-300 animate-pulse';
      compBar.className = 'h-full bg-gradient-to-r from-rose-500 via-amber-400 to-yellow-300 transition-all duration-300';
      compHint.textContent = '🚀 HYPE MELEDAK! Penonton membludak & ramai sawer menjelang ending!';
      compHint.className = 'text-amber-200 font-bold';
    } else {
      compBox.className = 'bg-slate-900/85 border border-white/10 rounded-xl p-2.5 transition-all duration-300';
      compIcon.textContent = '🏁';
      compLabel.textContent = `PROGRES TAMAT: ${compSt.game.name.toUpperCase()}`;
      compLabel.className = 'text-amber-300';
      compBar.className = 'h-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-300';
      compHint.textContent = compSt.game.playtimeSource;
      compHint.className = 'text-slate-400';
    }
  }
}

// --------------------------------------------------------------------------
// 12. STUDIO & LIVE GAMEPLAY VIDEO CANVAS RENDERER
// --------------------------------------------------------------------------
const canvas = document.getElementById('studio-canvas');
const ctx = canvas.getContext('2d');

function resizeStudioCanvas() {
  if (!canvas || !canvas.parentElement) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawStudioScene(time) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (w === 0 || h === 0) return;

  ctx.clearRect(0, 0, w, h);

  // Room background
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#0b1021');
  bgGrad.addColorStop(1, '#090d16');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // RGB Strip
  const hue = (time * 35) % 360;
  ctx.save();
  ctx.strokeStyle = `hsla(${hue}, 90%, 60%, 0.75)`;
  ctx.shadowColor = `hsla(${hue}, 90%, 60%, 0.9)`;
  ctx.shadowBlur = 14;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.06, h * 0.16);
  ctx.lineTo(w * 0.35, h * 0.16);
  ctx.stroke();
  ctx.restore();

  // Play Buttons on Wall Shelf
  const shelfY = h * 0.34;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(w * 0.06, shelfY, w * 0.27, 6);
  os.achievedMilestones.forEach((mIdx, i) => {
    const colors = ['#94a3b8', '#38bdf8', '#e2e8f0', '#fbbf24', '#67e8f9'];
    const px = w * 0.08 + i * 30;
    ctx.fillStyle = colors[mIdx] || '#fbbf24';
    ctx.fillRect(px, shelfY - 22, 18, 22);
  });

  // Main Gameplay Screen Capture
  const gameX = w * 0.37;
  const gameY = h * 0.08;
  const gameW = w * 0.59;
  const gameH = h * 0.82;

  ctx.fillStyle = '#05070c';
  ctx.strokeStyle = os.isLive ? 'rgba(0, 229, 255, 0.55)' : 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(gameX, gameY, gameW, gameH, 10);
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(gameX + 2, gameY + 2, gameW - 4, gameH - 4, 8);
  ctx.clip();

  const topic = GAMES_CATALOG.find(t => t.id === os.selectedGameId) || GAMES_CATALOG[0];

  if (!os.isLive) {
    ctx.save();
    ctx.globalAlpha = 0.28;
    drawGameplayVideo(ctx, topic, gameX, gameY, gameW, gameH, time * 0.5, false);
    ctx.restore();

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`GAME TERPILIH: ${topic.name.toUpperCase()}`, gameX + gameW / 2, gameY + gameH / 2 - 6);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Tekan MULAI LIVE untuk memainkan game secara langsung!', gameX + gameW / 2, gameY + gameH / 2 + 12);
  } else {
    drawGameplayVideo(ctx, topic, gameX, gameY, gameW, gameH, time, true);
  }
  ctx.restore();

  // Streamer Webcam Box
  const camX = w * 0.04;
  const camY = h * 0.42;
  const camW = w * 0.30;
  const camH = h * 0.52;

  const camLvl = SHOPEE_GEAR.find(u => u.id === 'cam').level;
  ctx.save();
  ctx.fillStyle = '#111827';
  ctx.strokeStyle = camLvl >= 3 ? '#38bdf8' : '#f43f5e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(camX, camY, camW, camH, 10);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(camX + 2, camY + 2, camW - 4, camH - 4, 8);
  ctx.clip();

  const cx = camX + camW * 0.5;
  const cy = camY + camH * 0.65;
  const bob = os.isLive ? Math.sin(time * (os.avatarMood === 'hype' ? 12 : 4)) * 3 : 0;

  // Hoodie & Head
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 24 + bob, 30, 22, 0, Math.PI, 0);
  ctx.fill();

  ctx.fillStyle = '#fed7aa';
  ctx.beginPath();
  ctx.arc(cx, cy - 10 + bob, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(cx, cy - 15 + bob, 19, Math.PI, 0);
  ctx.fill();

  // Headphones
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy - 12 + bob, 20, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(cx - 6, cy - 10 + bob, 2, 0, Math.PI * 2);
  ctx.arc(cx + 6, cy - 10 + bob, 2, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  const mouthH = os.isLive ? Math.abs(Math.sin(time * 9)) * 3 + 1.5 : 1.5;
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(cx - 4, cy - 3 + bob, 8, mouthH);

  // Mic
  const micLvl = SHOPEE_GEAR.find(u => u.id === 'mic').level;
  ctx.fillStyle = micLvl >= 3 ? '#fbbf24' : '#94a3b8';
  ctx.beginPath();
  ctx.roundRect(cx - 20, cy + 2, 8, 14, 4);
  ctx.fill();

  ctx.restore();
}

function drawGameplayVideo(ctx, topic, gx, gy, gw, gh, time, isLive) {
  const compat = evaluateGameSpecCompatibility(topic);
  const isLagging = isLive && !compat.isSmooth;

  // Simulate severe FPS drop / stuttering when PC specs are below minimum
  const renderTime = isLagging
    ? Math.floor(time * (compat.estimatedFps / 3.5)) / (compat.estimatedFps / 3.5)
    : time;
  const hypeBoost = isLive ? (0.6 + os.hype / 100) : 0.7;

  if (topic.id === 'wukong') {
    // Misty Mountain Temple + Wukong Golden Staff Combo vs Yaoguai Boss
    ctx.fillStyle = '#14171f';
    ctx.fillRect(gx, gy, gw, gh);
    const floorY = gy + gh * 0.76;
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(gx, floorY, gw, gh - (floorY - gy));

    const bossX = gx + gw * 0.72 + Math.sin(renderTime * 2.5) * 12;
    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.ellipse(bossX, floorY - 34, 20, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    // Boss glowing red eyes
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(bossX - 10, floorY - 50, 4, 3);
    ctx.fillRect(bossX - 2, floorY - 50, 4, 3);

    const heroX = gx + gw * 0.36 + Math.sin(renderTime * 4.5 * hypeBoost) * 24;
    const heroY = floorY - Math.abs(Math.cos(renderTime * 4.5)) * 12;
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(heroX - 6, heroY - 32, 12, 32);

    // Spinning Ruyi Jingu Bang + Golden Arc
    ctx.save();
    ctx.translate(heroX + 6, heroY - 20);
    ctx.rotate(renderTime * 14 * hypeBoost);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 1.3);
    ctx.stroke();

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.lineTo(26, 0);
    ctx.stroke();
    ctx.restore();

  } else if (topic.id === 'fps') {
    // Tactical FPS Corridor + Moving Enemy + Dynamic Crosshair & Headshot Flash
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(gx, gy, gw, gh);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(gx, gy + gh * 0.25, gw, gh * 0.45);
    ctx.fillStyle = '#334155';
    ctx.fillRect(gx, gy + gh * 0.70, gw, gh * 0.30);

    const enemyX = gx + gw * 0.5 + Math.sin(renderTime * 3.2 * hypeBoost) * (gw * 0.26);
    const enemyY = gy + gh * 0.55;

    // Enemy Agent Silhouette (Body + Head)
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.roundRect(enemyX - 11, enemyY - 14, 22, 34, 4);
    ctx.fill();
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.arc(enemyX, enemyY - 22, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Player Crosshair Tracking Target
    const aimX = enemyX + Math.cos(renderTime * 7) * 6;
    const aimY = enemyY - 21 + Math.sin(renderTime * 6) * 4;
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(aimX, aimY, 10, 0, Math.PI * 2);
    ctx.moveTo(aimX - 15, aimY);
    ctx.lineTo(aimX + 15, aimY);
    ctx.moveTo(aimX, aimY - 15);
    ctx.lineTo(aimX, aimY + 15);
    ctx.stroke();

    // Periodic Sniper Shot & Headshot Spark
    if (Math.sin(renderTime * 6.5 * hypeBoost) > 0.78) {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(gx + gw * 0.78, gy + gh);
      ctx.lineTo(enemyX, enemyY - 22);
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(enemyX, enemyY - 22, 11, 0, Math.PI * 2);
      ctx.fill();
    }

  } else if (topic.id === 'minecraft') {
    // Minecraft Hardcore: Sky, Clouds, Grass Hills, Diamond Castle, Steve & Creeper
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(gx, gy, gw, gh * 0.72);

    // Pixel Clouds
    const cloudX = gx + ((renderTime * 16) % (gw + 60)) - 40;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(cloudX, gy + gh * 0.18, 42, 10);
    ctx.fillRect(cloudX + 8, gy + gh * 0.14, 24, 6);

    // Diamond Castle Blocks on the Right
    const groundY = gy + gh * 0.72;
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(gx + gw * 0.68, groundY - 46, 44, 46);
    ctx.fillRect(gx + gw * 0.68, groundY - 56, 10, 10);
    ctx.fillRect(gx + gw * 0.85, groundY - 56, 10, 10);
    ctx.fillRect(gx + gw * 0.96, groundY - 56, 8, 10);
    ctx.strokeStyle = '#0891b2';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(gx + gw * 0.68, groundY - 46, 44, 46);

    // Grass & Dirt Ground
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(gx, groundY, gw, 8);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(gx, groundY + 8, gw, gh - (groundY - gy) - 8);

    // Steve Character + Swinging Diamond Pickaxe
    const steveX = gx + gw * 0.28 + Math.sin(renderTime * 2.6 * hypeBoost) * 14;
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(steveX - 6, groundY - 24, 12, 24);
    ctx.fillStyle = '#fdba74';
    ctx.fillRect(steveX - 6, groundY - 35, 12, 11);

    ctx.save();
    ctx.translate(steveX + 6, groundY - 22);
    ctx.rotate(-0.5 + Math.sin(renderTime * 10 * hypeBoost) * 0.85);
    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(16, -10);
    ctx.stroke();
    ctx.restore();

    // Bouncing Green Creeper
    const creeperX = gx + gw * 0.52 + Math.cos(renderTime * 2.2) * 18;
    const creeperJump = Math.abs(Math.sin(renderTime * 5.2 * hypeBoost)) * 12;
    const creeperY = groundY - creeperJump;
    const fuseFlash = Math.sin(renderTime * 18) > 0.65;
    ctx.fillStyle = fuseFlash ? '#f8fafc' : '#16a34a';
    ctx.fillRect(creeperX - 7, creeperY - 28, 14, 28);
    ctx.fillStyle = '#052e16';
    ctx.fillRect(creeperX - 4, creeperY - 24, 3, 3);
    ctx.fillRect(creeperX + 1, creeperY - 24, 3, 3);
    ctx.fillRect(creeperX - 3, creeperY - 19, 6, 4);

  } else if (topic.id === 'horror') {
    // Pamali Horror: Dark Haunted Corridor, Trembling Flashlight Cone & Ghost Eyes
    ctx.fillStyle = '#030508';
    ctx.fillRect(gx, gy, gw, gh);

    // Faint Haunted Doorway Frame
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.strokeRect(gx + gw * 0.36, gy + gh * 0.22, gw * 0.28, gh * 0.68);

    // Trembling Flashlight Beam
    const beamX = gx + gw * 0.5 + Math.sin(renderTime * 3.1) * (gw * 0.18);
    const beamY = gy + gh * 0.52 + Math.cos(renderTime * 4.3) * (gh * 0.12);
    const flicker = Math.sin(renderTime * 27) > -0.82 ? 1 : 0.15;

    ctx.save();
    ctx.globalAlpha = 0.28 * flicker;
    const beamGrad = ctx.createRadialGradient(beamX, beamY, 6, beamX, beamY, gw * 0.32);
    beamGrad.addColorStop(0, '#fef9c3');
    beamGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.arc(beamX, beamY, gw * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Eerie Ghost Silhouette & Glowing Red Eyes in the Dark
    if (Math.sin(renderTime * 1.9) > -0.25) {
      const ghostX = gx + gw * 0.5 + Math.cos(renderTime * 1.7) * 22;
      const ghostY = gy + gh * 0.48;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.beginPath();
      ctx.ellipse(ghostX, ghostY + 12, 16, 30, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(ghostX - 5, ghostY - 4, 2.5, 0, Math.PI * 2);
      ctx.arc(ghostX + 5, ghostY - 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

  } else if (topic.id === 'racing' || topic.id === 'gta6') {
    ctx.fillStyle = topic.id === 'gta6' ? '#0f172a' : '#3b0764';
    ctx.fillRect(gx, gy, gw, gh * 0.5);
    // Vice City Sunset Palm Glow for GTA VI
    if (topic.id === 'gta6') {
      const sunGrad = ctx.createLinearGradient(gx, gy, gx, gy + gh * 0.5);
      sunGrad.addColorStop(0, '#be185d');
      sunGrad.addColorStop(1, '#f97316');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(gx, gy, gw, gh * 0.5);

      // Sunset Sun Disc
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(gx + gw * 0.5, gy + gh * 0.44, 22, Math.PI, 0);
      ctx.fill();
    }

    // Asphalt Highway + Scrolling Perspective Lane Stripes
    ctx.fillStyle = '#111827';
    ctx.fillRect(gx, gy + gh * 0.5, gw, gh * 0.5);

    ctx.strokeStyle = topic.id === 'gta6' ? '#f472b6' : '#38bdf8';
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const tStripe = ((renderTime * 2.4 * hypeBoost + i * 0.25) % 1);
      const sy = gy + gh * 0.5 + tStripe * (gh * 0.5);
      const sw = 6 + tStripe * 28;
      ctx.fillStyle = topic.id === 'gta6' ? '#f9a8d4' : '#7dd3fc';
      ctx.fillRect(gx + gw * 0.5 - sw * 0.5, sy, sw, 3 + tStripe * 4);
    }

    const carX = gx + gw * 0.5 + Math.sin(renderTime * 3.4) * 32;
    const carY = gy + gh * 0.82;
    ctx.fillStyle = topic.id === 'gta6' ? '#ec4899' : '#e11d48';
    ctx.beginPath();
    ctx.roundRect(carX - 22, carY - 10, 44, 18, 5);
    ctx.fill();

    // Twin Nitro Exhaust Flames
    const flameLen = 6 + Math.abs(Math.sin(renderTime * 24)) * 8;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(carX - 15, carY + 8, 5, flameLen);
    ctx.fillRect(carX + 10, carY + 8, 5, flameLen);

    if (topic.id === 'gta6') {
      ctx.fillStyle = Math.sin(renderTime * 16) > 0 ? '#ef4444' : '#38bdf8';
      ctx.fillRect(carX - 8, carY - 14, 16, 4);
    }

  } else if (topic.id === 'rdr2') {
    // Wild West Canyon & Horseback Rider
    const sky = ctx.createLinearGradient(gx, gy, gx, gy + gh * 0.65);
    sky.addColorStop(0, '#7c2d12');
    sky.addColorStop(1, '#ea580c');
    ctx.fillStyle = sky;
    ctx.fillRect(gx, gy, gw, gh * 0.65);
    ctx.fillStyle = '#451a03';
    ctx.fillRect(gx, gy + gh * 0.65, gw, gh * 0.35);

    const gallop = Math.abs(Math.sin(renderTime * 8 * hypeBoost)) * 7;
    const hx = gx + gw * 0.48 + Math.sin(renderTime * 2) * 18;
    const hy = gy + gh * 0.68 - gallop;
    ctx.fillStyle = '#291509';
    ctx.fillRect(hx - 16, hy - 14, 32, 14);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(hx - 4, hy - 28, 10, 14);

  } else if (topic.id === 'eldenring') {
    // Golden Erdtree & Tarnished Knight Slash
    ctx.fillStyle = '#090d16';
    ctx.fillRect(gx, gy, gw, gh);
    ctx.fillStyle = '#facc15';
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(gx + gw * 0.75, gy + gh * 0.32, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(gx, gy + gh * 0.76, gw, gh * 0.24);
    const kx = gx + gw * 0.42 + Math.cos(renderTime * 4 * hypeBoost) * 20;
    const ky = gy + gh * 0.76;
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(kx - 7, ky - 28, 14, 28);
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(kx + 6, ky - 18);
    ctx.lineTo(kx + 28, ky - 28 + Math.sin(renderTime * 12) * 14);
    ctx.stroke();

  } else {
    // Just Chatting & React Video Screen + Live Audio Equalizer
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(gx, gy, gw, gh);

    const vidX = gx + gw * 0.14;
    const vidY = gy + gh * 0.22;
    const vidW = gw * 0.72;
    const vidH = gh * 0.58;

    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.roundRect(vidX, vidY, vidW, vidH, 8);
    ctx.fill();

    // Animated Audio Visualizer Bars Inside React Video
    const barCount = 14;
    const barW = (vidW - 28) / barCount;
    for (let i = 0; i < barCount; i++) {
      const barH = 8 + Math.abs(Math.sin(renderTime * 6 * hypeBoost + i * 0.7)) * (vidH * 0.45);
      ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#f43f5e';
      ctx.fillRect(vidX + 14 + i * barW, vidY + vidH * 0.72 - barH, barW - 3, barH);
    }

    // Play Progress Bar at Bottom of React Player
    ctx.fillStyle = '#334155';
    ctx.fillRect(vidX + 12, vidY + vidH - 12, vidW - 24, 4);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(vidX + 12, vidY + vidH - 12, (vidW - 24) * ((renderTime * 0.12) % 1), 4);
  }

  // Lag / Frame Drop Visual Overlay when PC specs are below minimum
  if (isLagging) {
    if (Math.sin(time * 9) > 0.35) {
      ctx.fillStyle = 'rgba(225, 29, 72, 0.22)';
      ctx.fillRect(gx, gy, gw, gh);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.beginPath();
      ctx.roundRect(gx + gw * 0.16, gy + gh * 0.42, gw * 0.68, 28, 6);
      ctx.fill();
      ctx.fillStyle = '#fda4af';
      ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`⚠️ FPS DROP (${compat.estimatedFps} FPS)! UPGRADE ${compat.bottlenecks.join('/')}`, gx + gw / 2, gy + gh * 0.42 + 18);
    }
  }

  // Top Video HUD + Live FPS Counter
  ctx.fillStyle = 'rgba(2, 6, 23, 0.72)';
  ctx.fillRect(gx, gy, gw, 22);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(topic.name.toUpperCase(), gx + 8, gy + 15);

  ctx.textAlign = 'right';
  ctx.fillStyle = isLagging ? '#fb7185' : '#4ade80';
  ctx.font = 'bold 10px "JetBrains Mono", monospace';
  ctx.fillText(`${compat.estimatedFps} FPS ${isLagging ? '⚠️' : '✓'}`, gx + gw - 8, gy + 15);

  // Bottom Gameplay Canvas Progress Strip toward Game Completion
  const stCanvas = getGameCompletionStatus(topic.id);
  const barH = 16;
  const barY = gy + gh - barH;
  ctx.fillStyle = 'rgba(2, 6, 23, 0.78)';
  ctx.fillRect(gx, barY, gw, barH);
  ctx.fillStyle = stCanvas.isFinaleClimax ? '#f43f5e' : '#f59e0b';
  ctx.fillRect(gx, barY, gw * (stCanvas.pct / 100), 2.5);
  ctx.textAlign = 'left';
  ctx.fillStyle = stCanvas.isFinaleClimax ? '#fde047' : '#e2e8f0';
  ctx.font = 'bold 9px "JetBrains Mono", monospace';
  const statusPrefix = stCanvas.isFinaleClimax ? '🔥 DETIK-DETIK TAMAT' : `🏁 TAMAT (${stCanvas.completions}x)`;
  ctx.fillText(`${statusPrefix}: ${formatHoursMinutes(stCanvas.playedMinutes)} / ${topic.targetHours}j (${stCanvas.pct.toFixed(1)}%)`, gx + 8, barY + 12);
}

// --------------------------------------------------------------------------
// 13. MAIN SIMULATION LOOP & CLOCK
// --------------------------------------------------------------------------
let lastTime = performance.now();
let secAcc = 0;

function mainLoop(now) {
  requestAnimationFrame(mainLoop);
  const dt = Math.min(0.1, (now - lastTime) / 1000);
  lastTime = now;

  if (os.avatarMoodTimer > 0) {
    os.avatarMoodTimer -= dt;
    if (os.avatarMoodTimer <= 0) os.avatarMood = 'idle';
  }

  if (os.qteActive) {
    os.qteNeedlePos += os.qteDir * 115 * dt;
    if (os.qteNeedlePos >= 98) { os.qteNeedlePos = 98; os.qteDir = -1; }
    else if (os.qteNeedlePos <= 0) { os.qteNeedlePos = 0; os.qteDir = 1; }
    document.getElementById('qte-needle').style.left = `${os.qteNeedlePos}%`;
  }

  if (os.isLive) {
    secAcc += dt;
    if (secAcc >= 1.0) {
      secAcc -= 1.0;
      tickLiveSecond();
    }
  }

  drawStudioScene(now / 1000);
}

function tickLiveSecond() {
  os.streamSeconds++;
  os.recentActivityTimer = 120;
  advanceSponsorContracts('live_seconds', 1);
  if (os.donationCooldown > 0) os.donationCooldown--;
  if (os.streamSeconds % 25 === 0) {
    os.availableClips++;
  }

  // Utility bill ticks up slowly during stream; if overdue, cut power!
  if (os.streamSeconds % 10 === 0) {
    os.utilityBill += 2500;
  }
  if (os.utilityBill >= 75000) {
    os.billOverdueSeconds++;
    if (os.billOverdueSeconds >= 20) {
      sfx.playAlertBeep();
      endLiveStream('⚡ MATI LAMPU! Tagihan Listrik & WiFi belum dibayar!');
      openApp('dana');
      return;
    }
  }

  const g = GAMES_CATALOG.find(item => item.id === os.selectedGameId) || GAMES_CATALOG[0];
  const compat = evaluateGameSpecCompatibility(g);
  const isTrending = os.trendingGames.includes(g.id);
  const trendMult = isTrending ? 1.45 : 1.0;
  const collabPartner = COLLAB_PARTNERS.find(p => p.id === os.activeCollabId);
  const collabMult = collabPartner ? collabPartner.viewerBoost : 1.0;

  // Advance game playtime progress (1 real second = 1 in-game minute when smooth; 0.5x if lagging; paused during router crisis)
  const progRec = ensureGameProgressRecord(g.id);
  if (!os.activeCrisis) {
    const progressStep = compat.isSmooth ? 1.0 : 0.5;
    progRec.minutesPlayed = Number(((progRec.minutesPlayed || 0) + progressStep).toFixed(2));
  }

  const compStatus = getGameCompletionStatus(g.id);
  if (compStatus.remainingMinutes <= 0) {
    handleGameCompleted(g);
    return;
  }

  // Announce Finale Climax when <= 15 in-game minutes remain before beating the game!
  if (compStatus.isFinaleClimax && os.finaleClimaxAnnouncedFor !== g.id) {
    os.finaleClimaxAnnouncedFor = g.id;
    os.hype = Math.max(os.hype, 88);
    os.donationCooldown = 0;
    sfx.playFanfare();
    setAvatarMood('hype', 3.0);
    addChatMessage({
      type: 'system',
      text: `🔥 DETIK-DETIK TAMAT! Sisa ${Math.ceil(compStatus.remainingMinutes)} menit menuju Ending ${g.name}! Live makin hype, rame & penonton mulai sawer!`
    });
    showWinToast('🔥', 'DETIK-DETIK TAMAT!', `Sisa ${Math.ceil(compStatus.remainingMinutes)} menit lagi ${g.name} tamat! Penonton membludak!`);
  }

  const isClimax = compStatus.isFinaleClimax;
  const climaxCapMult = isClimax ? 1.85 : 1.0;
  const climaxGrowthMult = isClimax ? 2.4 : 1.0;

  const camLvl = SHOPEE_GEAR.find(u => u.id === 'cam').level;
  const pcLvl = SHOPEE_GEAR.find(u => u.id === 'pc').level;
  const chairLvl = SHOPEE_GEAR.find(u => u.id === 'chair').level;
  const modLvl = SHOPEE_GEAR.find(u => u.id === 'modbot').level;

  // Gaming chair reduces passive energy drain during long marathon streams
  const drain = Math.max(0.25, Number((0.5 - (chairLvl - 1) * 0.04).toFixed(2)));
  os.energy = Math.max(0, Number((os.energy - drain).toFixed(2)));

  // Lagging due to low PC specs drains Hype faster; Finale Climax surges Hype!
  const lagHypePenalty = compat.isSmooth ? -0.4 : 2.3;
  if (isClimax && !os.activeCrisis) {
    os.hype = Math.max(82, Math.min(100, os.hype + 3.5));
  } else {
    os.hype = Math.max(5, Math.min(100, os.hype - (1.7 + os.activeTrollCount * 1.4 + lagHypePenalty)));
  }

  if (os.activeCrisis) {
    os.viewers = Math.max(1, Math.round(os.viewers * 0.92));
  } else {
    // Audience cap & growth scale organically from 0 subs up to millions of subs!
    const subsReach = Math.pow(os.subs, 0.78) * 1.65;
    const cap = Math.round((45 + subsReach) * Math.pow(1.65, pcLvl - 1) * trendMult * collabMult * climaxCapMult);
    const lagViewerMult = compat.isSmooth ? 1.0 : 0.35;

    if (os.hype >= 45) {
      const baseTickGrowth = 0.45 + Math.pow(os.subs, 0.58) * 0.14;
      const growth = Math.max(
        Math.random() < 0.65 || isClimax ? 1 : 0,
        Math.round(baseTickGrowth * (os.hype / 55) * (1 + (camLvl - 1) * 0.2) * g.viewerMult * trendMult * collabMult * lagViewerMult * climaxGrowthMult)
      );
      os.viewers = Math.min(cap, os.viewers + growth);
    } else {
      os.viewers = Math.max(1, os.viewers - Math.max(1, Math.round(os.viewers * 0.04)));
    }
  }

  if (os.viewers > os.peakViewers) os.peakViewers = os.viewers;

  // Balanced subscriber growth: starts slow at 0 subs, accelerates as live viewers grow!
  if (os.hype > 48 && (isClimax || Math.random() < 0.52)) {
    const climaxSubMult = isClimax ? 1.8 : 1.0;
    const subGain = Math.max(1, Math.round(os.viewers * 0.012 * (compat.isSmooth ? 1 : 0.4) * climaxSubMult));
    os.subs += subGain;
    os.sessionNewSubs += subGain;
    checkMilestones();
  }

  // Live Chat & Saweria Donation Generator (Surges during Finale Climax!)
  const roll = Math.random();
  const baseDonateChance = Math.min(0.11, (0.008 + Math.pow(os.viewers, 0.58) * 0.0014) * g.donationMult);
  const dynamicDonateChance = isClimax ? Math.max(0.32, baseDonateChance * 3.8) : baseDonateChance;
  if (isClimax && os.donationCooldown > 2) {
    os.donationCooldown = 2;
  }

  if (!compat.isSmooth && roll < 0.35 && !isClimax) {
    const sender = VIEWER_NAMES[Math.floor(Math.random() * VIEWER_NAMES.length)];
    const lagChats = [
      `LAG PARAH BANG ${compat.estimatedFps} FPS 😭 patah-patah!`,
      `Kayak slide PowerPoint wkwk, upgrade ${compat.bottlenecks.join(' & ')} dulu di Shopee!`,
      `Frame drop mulu bang, PC-nya ngos-ngosan main ${g.name} 💀`,
      `Ngelag banget gambarnya patah-patah brooo!`
    ];
    addChatMessage({ sender, text: lagChats[Math.floor(Math.random() * lagChats.length)], type: 'normal' });
  } else if (os.donationCooldown <= 0 && roll < dynamicDonateChance && os.hype > 45) {
    triggerSaweriaDonation(false);
  } else if (collabPartner && Math.random() < 0.14) {
    const line = collabPartner.lines[Math.floor(Math.random() * collabPartner.lines.length)];
    addChatMessage({ sender: `${collabPartner.avatar} [Collab] ${collabPartner.name}`, text: line, type: 'streamer' });
  } else if (!isClimax && roll < dynamicDonateChance + g.trollChance) {
    if (modLvl > 0 && Math.random() < modLvl * 0.18) {
      addChatMessage({ type: 'system', text: '🤖 NightBot menghapus pesan Hater!' });
    } else {
      const sender = 'Hater_' + Math.floor(100 + Math.random() * 899);
      const text = TROLL_MESSAGES[Math.floor(Math.random() * TROLL_MESSAGES.length)];
      addChatMessage({ sender, text, type: 'troll' });
    }
  } else {
    const sender = VIEWER_NAMES[Math.floor(Math.random() * VIEWER_NAMES.length)];
    const pool = isClimax ? FINALE_CLIMAX_CHAT : (GAME_CHAT_MESSAGES[g.id] || NORMAL_MESSAGES);
    const msg = (isClimax || Math.random() < 0.65)
      ? pool[Math.floor(Math.random() * pool.length)]
      : NORMAL_MESSAGES[Math.floor(Math.random() * NORMAL_MESSAGES.length)];
    addChatMessage({ sender, text: msg, type: 'normal' });
  }

  // Random Lag Crisis
  if (!os.activeCrisis && os.streamSeconds > 12 && Math.random() < Math.max(0.012, 0.045 - pcLvl * 0.006)) {
    os.activeCrisis = true;
    sfx.playAlertBeep();
    setAvatarMood('shock', 5);
    document.getElementById('event-alert-box').classList.remove('hidden');
  }

  if (os.energy <= 0) {
    endLiveStream('Energi kamu habis!');
    return;
  }

  syncAllBalancesUI();
}

function updateSystemClock() {
  const c = getInGameClockParts();
  document.getElementById('tray-time').textContent = c.timeStr;
  document.getElementById('tray-date').textContent = `Hari ${c.dayNumber} • 1d=1m`;
}

// --------------------------------------------------------------------------
// 14. EVENT LISTENERS & BOOT
// --------------------------------------------------------------------------
document.getElementById('channel-name-input').addEventListener('input', (e) => {
  const val = e.target.value.trim();
  if (val) {
    os.channelName = val;
    renderYourChannelView();
    syncAllBalancesUI();
  }
});

document.getElementById('live-game-switcher').addEventListener('change', (e) => {
  sfx.init();
  sfx.playClick(580);
  selectYouTubeGame(e.target.value, true);
});

document.getElementById('btn-start-stream').addEventListener('click', startLiveStream);
document.getElementById('btn-end-stream').addEventListener('click', () => endLiveStream());
document.getElementById('act-hype').addEventListener('click', actionHype);
document.getElementById('act-chat').addEventListener('click', actionReadChat);
document.getElementById('act-ban').addEventListener('click', banAllTrolls);
document.getElementById('act-clutch').addEventListener('click', actionStartClutchQTE);
document.getElementById('act-drink').addEventListener('click', actionDrinkEnergy);
document.getElementById('btn-qte-hit').addEventListener('click', resolveClutchQTE);

document.getElementById('btn-resolve-event').addEventListener('click', () => {
  sfx.init();
  sfx.playClick(680);
  os.activeCrisis = null;
  document.getElementById('event-alert-box').classList.add('hidden');
  showWinToast('✅', 'Internet Stabil', 'Koneksi lancar kembali!');
});

document.getElementById('btn-sound').addEventListener('click', (e) => {
  sfx.init();
  e.currentTarget.textContent = sfx.toggle() ? '🔊' : '🔇';
});

function sendStreamerChat() {
  const input = document.getElementById('streamer-chat-input');
  const val = input.value.trim();
  if (!val) return;
  sfx.init();
  sfx.playClick(560);
  addChatMessage({ type: 'streamer', text: val });
  if (os.isLive) {
    os.hype = Math.min(100, os.hype + 3);
    syncAllBalancesUI();
  }
  input.value = '';
}
document.getElementById('btn-send-chat').addEventListener('click', sendStreamerChat);
document.getElementById('streamer-chat-input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendStreamerChat();
});

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (!os.isLive) return;

  if (os.qteActive && e.code === 'Space') {
    e.preventDefault();
    resolveClutchQTE();
    return;
  }
  if (e.key === '1') actionHype();
  else if (e.key === '2') actionReadChat();
  else if (e.key === '3') banAllTrolls();
  else if (e.key === '4') actionStartClutchQTE();
  else if (e.key === '5') actionDrinkEnergy();
});

window.addEventListener('resize', resizeStudioCanvas);

window.onload = function () {
  initDraggableWindows();
  seedInitialEmails();
  rotateTrendingGames(false);
  applyDesktopWallpaper();
  resizeStudioCanvas();
  renderYouTubeOwnedGames();
  renderYourChannelView();
  renderShortsTab();
  renderSteamCatalog();
  renderSaweriaApp();
  renderDanaApp();
  renderShopeeApp();
  renderPcSpecsApp();
  renderGmailApp();
  renderDiscordApp();
  syncAllBalancesUI();
  updateTaskbarUI();
  updateSystemClock();
  loadGameProgress(false);
  initCloudPersistence();

  // 1 detik dunia nyata = 1 menit di dalam game
  setInterval(() => {
    os.gameMinutes += 1;
    if (os.gameMinutes % 1440 === 0) {
      rotateTrendingGames(false);
      showWinToast('🌅', `Hari ke-${Math.floor(os.gameMinutes / 1440) + 1} Dimulai!`, 'Tren game harian di Discord telah diperbarui!');
    }
    updateSystemClock();
    if (os.sponsorCheckCooldown > 0) os.sponsorCheckCooldown--;
    if (os.recentActivityTimer > 0) os.recentActivityTimer--;
  }, 1000);

  setInterval(() => {
    const pendingCount = os.emails.filter(m => m.status === 'pending').length;
    // Sponsor hanya masuk kalau subs >= 50, pemain aktif (tidak AFK), dan tawaran pending < 2
    if (os.subs >= 50 && os.recentActivityTimer > 0 && pendingCount < 2 && Math.random() < 0.55) {
      generateSponsorEmail(false);
    }
  }, 65000);

  setInterval(() => {
    saveGameProgress(false);
  }, 30000);

  requestAnimationFrame(mainLoop);
};
