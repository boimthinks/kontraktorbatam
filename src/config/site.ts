export const SITE = {
  name: 'Kontraktor Batam',
  legalName: 'Kontraktor Batam',
  domain: 'kontraktorbatam.web.id',
  url: 'https://kontraktorbatam.web.id',
  tagline: 'Kontraktor Sipil, Konstruksi & MEP Terpadu di Batam',
  description:
    'Kontraktor terpadu di Batam untuk pekerjaan sipil, konstruksi, mekanikal, plumbing, HVAC, elektrikal, security system, dan fabrikasi ducting. Satu pintu koordinasi proyek.',
  phone: '+62 813-7370-3639',
  phoneHref: 'tel:+6281373703639',
  whatsapp: '6281373703639',
  whatsappHref: 'https://wa.me/6281373703639',
  address: {
    street: 'Jln. Jend. Sudirman, Komp. Ruko Mega Legenda 2 Blok B2 No. 7',
    village: 'Baloi Permai',
    district: 'Kec. Batam Kota',
    city: 'Kota Batam',
    region: 'Kepulauan Riau',
    postalCode: '29431',
    country: 'ID',
  },
  addressLine:
    'Jln. Jend. Sudirman, Komp. Ruko Mega Legenda 2 Blok B2 No. 7, Baloi Permai, Kec. Batam Kota, Kota Batam, Kepulauan Riau 29431',
  geo: { lat: 1.1305, lng: 104.0482 },
  areas: [
    'Batam Center',
    'Muka Kuning / Batamindo',
    'Kabil',
    'Batu Ampar',
    'Nagoya',
    'Jodoh',
    'Sekupang',
    'Tanjung Uncang',
    'Nongsa',
    'Tiban',
    'Batu Aji',
  ],
  hours: 'Senin - Sabtu, 08.00 - 18.00 WIB',
} as const;

export const NAV = [
  { label: 'Beranda', href: '/' },
  { label: 'Layanan', href: '/#layanan', children: [
    { label: 'Sipil & Konstruksi', href: '/sipil-konstruksi/', desc: 'Struktur beton, baja WF, renovasi, pematangan lahan', icon: 'structure' },
    { label: 'Mekanikal & Plumbing', href: '/mekanikal-plumbing/', desc: 'Pipa proses, pompa, hydrant, IPAL', icon: 'pipe' },
    { label: 'HVAC & Air Conditioning', href: '/hvac-air-conditioning/', desc: 'Chiller, VRV/VRF, AHU/FCU, ventilasi', icon: 'air' },
    { label: 'Elektrikal', href: '/elektrikal/', desc: 'Listrik 3 phase, panel, grounding, penangkal petir', icon: 'bolt' },
    { label: 'Elektronik & Security', href: '/elektronik-security-system/', desc: 'Fire alarm, CCTV, access control, jaringan', icon: 'shield' },
    { label: 'Fabrikasi Ducting', href: '/fabrikasi-ducting/', desc: 'Ducting BJLS/PU, exhaust hood, insulasi', icon: 'duct' },
  ]},
  { label: 'Sektor', href: '/#sektor', children: [
    { label: 'Pabrik & Kawasan Industri', href: '/sektor/pabrik-kawasan-industri/', icon: 'factory' },
    { label: 'Gedung Perkantoran', href: '/sektor/gedung-perkantoran/', icon: 'office' },
    { label: 'Mall & Pusat Perbelanjaan', href: '/sektor/mall-pusat-perbelanjaan/', icon: 'mall' },
    { label: 'Apartemen & Hunian Bertingkat', href: '/sektor/apartemen-hunian-bertingkat/', icon: 'apartment' },
    { label: 'Ruko & Toko Komersial', href: '/sektor/ruko-toko-komersial/', icon: 'shop' },
    { label: 'Hotel, Resort & Villa', href: '/sektor/hotel-resort-villa/', icon: 'hotel' },
  ]},
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Tentang Kami', href: '/tentang-kami/' },
] as const;

export const SERVICES = [
  {
    slug: 'sipil-konstruksi',
    title: 'Sipil & Konstruksi',
    short: 'Sipil',
    icon: 'structure',
    desc: 'Pekerjaan struktur beton, konstruksi baja WF, renovasi bangunan, dan pematangan lahan untuk kebutuhan komersial maupun industri.',
  },
  {
    slug: 'mekanikal-plumbing',
    title: 'Mekanikal & Plumbing',
    short: 'Mekanikal',
    icon: 'pipe',
    desc: 'Instalasi pipa air bersih dan kotor, pompa industri, hydrant dan sprinkler, pipa kompresor, hingga grease trap dan IPAL.',
  },
  {
    slug: 'hvac-air-conditioning',
    title: 'HVAC & Air Conditioning',
    short: 'HVAC',
    icon: 'air',
    desc: 'Instalasi, perbaikan, dan maintenance tata udara: chiller, VRV/VRF, split duct, cassette, AHU/FCU, exhaust dan fresh air.',
  },
  {
    slug: 'elektrikal',
    title: 'Elektrikal',
    short: 'Elektrikal',
    icon: 'bolt',
    desc: 'Instalasi listrik 1 dan 3 phase, perakitan panel LVMDP, sub-panel, MCC, capacitor bank, grounding, dan penangkal petir.',
  },
  {
    slug: 'elektronik-security-system',
    title: 'Elektronik & Security',
    short: 'Security',
    icon: 'shield',
    desc: 'Fire alarm addressable dan conventional, CCTV IP, access control, barrier gate, jaringan fiber optic, dan public address.',
  },
  {
    slug: 'fabrikasi-ducting',
    title: 'Fabrikasi Ducting',
    short: 'Ducting',
    icon: 'duct',
    desc: 'Fabrikasi dan instalasi ducting BJLS serta PU, kitchen exhaust hood, ducting ventilasi pabrik, insulasi, dan cladding.',
  },
] as const;

export const SECTORS = [
  {
    slug: 'pabrik-kawasan-industri',
    title: 'Pabrik & Kawasan Industri',
    short: 'Pabrik',
    icon: 'factory',
    desc: 'Pekerjaan sipil, MEP, dan ducting untuk pabrik aktif di Batamindo, Kabil, Batu Ampar, dan Tanjung Uncang dengan disiplin K3.',
  },
  {
    slug: 'gedung-perkantoran',
    title: 'Gedung Perkantoran',
    short: 'Kantor',
    icon: 'office',
    desc: 'Renovasi dan instalasi tata udara, listrik, plumbing, serta keamanan untuk gedung kantor dan ruang usaha sewa.',
  },
  {
    slug: 'mall-pusat-perbelanjaan',
    title: 'Mall & Pusat Perbelanjaan',
    short: 'Mall',
    icon: 'mall',
    desc: 'Pekerjaan bertahap di area yang tetap beroperasi: HVAC, exhaust dapur, hydrant, fire alarm, dan sound system.',
  },
  {
    slug: 'apartemen-hunian-bertingkat',
    title: 'Apartemen & Hunian Bertingkat',
    short: 'Apartemen',
    icon: 'apartment',
    desc: 'Sistem air bertingkat, tata udara, listrik, grounding, dan keamanan penghuni untuk apartemen serta hunian vertikal.',
  },
  {
    slug: 'ruko-toko-komersial',
    title: 'Ruko & Toko Komersial',
    short: 'Ruko',
    icon: 'shop',
    desc: 'Renovasi ruko, pembagian grup listrik, AC split duct, plumbing, dan pekerjaan cepat tanpa mengganggu jam usaha.',
  },
  {
    slug: 'hotel-resort-villa',
    title: 'Hotel, Resort & Villa',
    short: 'Hotel',
    icon: 'hotel',
    desc: 'Tata udara senyap, air panas, listrik, jaringan, dan keamanan untuk hotel, resort, dan villa di kawasan pesisir Batam.',
  },
] as const;

export const PROCESS = [
  {
    step: '01',
    title: 'Survei & Pengukuran Lapangan',
    body: 'Tim teknis memeriksa kondisi eksisting, akses kerja, titik utilitas, dan kendala operasional sebelum menyusun rekomendasi.',
  },
  {
    step: '02',
    title: 'BoQ, RAB & Gambar Kerja',
    body: 'Volume pekerjaan dihitung terbuka, material ditentukan standarnya, dan gambar kerja disiapkan sebagai dasar eksekusi.',
  },
  {
    step: '03',
    title: 'Mobilisasi & Eksekusi Terjadwal',
    body: 'Jadwal antar-divisi disusun berurutan agar tidak terjadi bongkar pasang ulang. Pekerjaan malam atau akhir pekan dapat diatur.',
  },
  {
    step: '04',
    title: 'Testing & Commissioning',
    body: 'Uji tekan pipa, megger test, balancing udara, dan uji fungsi sistem dilakukan sebelum area diserahkan kembali.',
  },
  {
    step: '05',
    title: 'Serah Terima & Garansi',
    body: 'Dokumentasi pekerjaan, as-built drawing, dan masa retensi disepakati tertulis pada saat serah terima.',
  },
] as const;
