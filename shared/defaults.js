/**
 * ============================================================================
 * DATA AWAL CIPTA DIGITAL
 * ----------------------------------------------------------------------------
 * Fail ini ialah sumber data awal (seed). Selepas Supabase disambungkan,
 * semua data diurus melalui Admin Dashboard — tiada perubahan kod diperlukan.
 * `npm run seed:sql` menjana supabase/seed.sql daripada fail ini.
 * ============================================================================
 */

export const DEFAULT_PRODUCTS = [
  {
    id: 'bahasa-melayu',
    kind: 'game',
    name: 'Bahasa Melayu',
    subtitle: 'Sekolahku RP • Bahasa Melayu Adventure',
    price: 39,
    levels: 30,
    description:
      'Permainan main peranan (roleplay) sekolah yang 100% bersifat pendidikan dan mengikut sukatan pelajaran Bahasa Melayu KSSR Semakan KPM. Pemain ialah murid baharu di Sekolah Ceria — untuk naik level, selesaikan MISI di tempat-tempat berbeza di sekolah.',
    features: [
      '30 Level',
      'Main peranan: murid baharu di Sekolah Ceria',
      'Misi di Kelas 1A, Perpustakaan, Kantin, Taman Sekolah, Bilik Guru & Dewan',
      'Ikut sukatan Bahasa Melayu KSSR Semakan KPM',
      'Sistem markah dan ganjaran'
    ],
    image_url: '',
    art: 'bm',
    theme: 'purple',
    button_text: 'BELI GAME BM',
    demo_url: '',
    demo_enabled: true,
    active: true,
    sort_order: 1
  },
  {
    id: 'bahasa-inggeris',
    kind: 'game',
    name: 'Bahasa Inggeris',
    subtitle: 'Gemva English • Words of Power',
    price: 39,
    levels: 30,
    description:
      '“Learn Words, Defeat Monsters, Become Word Master!” Belajar English dengan lebih menyeronokkan melalui vocabulary, spelling, grammar dan simple sentences. Dwibahasa: soalan dalam English, dengan bantuan Bahasa Melayu.',
    features: ['30 Level', 'Dwibahasa: soalan English, bantuan BM', 'English vocabulary challenge', 'Interactive spelling', 'Learning adventure'],
    image_url: '',
    art: 'bi',
    theme: 'blue',
    button_text: 'BELI GAME BI',
    demo_url: '',
    demo_enabled: true,
    active: true,
    sort_order: 2
  },
  {
    id: 'matematik',
    kind: 'game',
    name: 'Matematik',
    subtitle: 'Gemva Math • Block Master',
    price: 39,
    levels: 30,
    description:
      '“Jawab, Susun, Pecahkan dan Menang!” Gabungan permainan susun blok seret-dan-lepas (juga kawalan sentuh & ketik) dengan bank 360 soalan Matematik Tahun 1, 2 dan 3 yang disemak ketepatannya. Main dari Level 1 hingga Level 30 di telefon, tablet dan komputer.',
    features: [
      '30 Level dengan peta level',
      '360 soalan Matematik Tahun 1, 2 & 3',
      'Grid 6×6, 8×8 & 10×10 • kombo pecah baris/lajur',
      'Sistem nyawa & pemasa',
      'Lencana pencapaian, avatar & tema blok boleh buka',
      'Kesan bunyi & simpan kemajuan automatik'
    ],
    image_url: '',
    art: 'mt',
    theme: 'orange',
    button_text: 'BELI GAME MATEMATIK',
    demo_url: '',
    demo_enabled: true,
    active: true,
    sort_order: 3
  },
  {
    id: 'jawi',
    kind: 'game',
    name: 'Jawi',
    subtitle: 'Lari Jawi • Misi 30 Level',
    price: 39,
    levels: 30,
    description:
      'Watak utama, seorang budak berbaju sekolah, berlari automatik ke hadapan di laluan berliku dalam dunia sekolah yang cantik — koridor sekolah, padang, kantin dan perpustakaan. Tekan Anak Panah Kiri / Kanan / Atas, atau swipe di telefon, untuk tukar lorong dan melompat sambil belajar Jawi.',
    features: ['30 Level', 'Lari automatik di dunia sekolah', 'Koridor, padang, kantin & perpustakaan', 'Kawal: anak panah atau swipe'],
    image_url: '',
    art: 'jw',
    theme: 'green',
    button_text: 'BELI GAME JAWI',
    demo_url: '',
    demo_enabled: true,
    active: true,
    sort_order: 4
  },
  {
    id: 'haiwan-manjali',
    kind: 'bonus',
    name: 'Haiwan Manjaku',
    subtitle: 'Game Bonus Eksklusif Pakej Combo',
    price: 0,
    levels: 30,
    description: 'Kenali haiwan-haiwan comel melalui permainan interaktif yang ceria.',
    features: ['30 Level', 'Haiwan comel', 'Eksklusif untuk pembeli Combo'],
    image_url: '',
    art: 'manjali',
    theme: 'yellow',
    button_text: '',
    demo_url: '',
    demo_enabled: false,
    active: true,
    sort_order: 99
  }
];

/** Pautan game penuh (PERSENDIRIAN — hanya dihantar selepas pembayaran disahkan). */
export const DEFAULT_PRODUCT_LINKS = {
  'bahasa-melayu': '',
  'bahasa-inggeris': '',
  matematik: '',
  jawi: '',
  'haiwan-manjali': ''
};

export const DEFAULT_SETTINGS = {
  combo: {
    active: true,
    title: 'PAKEJ COMBO 4 + 1 FREE!',
    subtitle: 'Lengkapkan koleksi pembelajaran anak anda dengan satu pakej istimewa!',
    label: 'Pilihan paling berbaloi untuk ibu bapa',
    includes: ['bahasa-melayu', 'bahasa-inggeris', 'matematik', 'jawi'],
    normalPrice: 89,
    promoActive: false,
    promoPrice: 49.9,
    promoLabel: 'HARGA PROMOSI PENGENALAN',
    bonusProductId: 'haiwan-manjali',
    bonusBadge: 'FREE BONUS GAME!',
    bonusDescription: 'Pembelian pakej Combo akan menerima satu permainan bonus Haiwan Manjaku secara percuma.',
    animals: [
      { emoji: '🦁', name: 'Singa' },
      { emoji: '🐘', name: 'Gajah' },
      { emoji: '🦒', name: 'Zirafah' },
      { emoji: '🐒', name: 'Monyet' },
      { emoji: '🐯', name: 'Harimau' },
      { emoji: '🐼', name: 'Panda' }
    ]
  },
  contact: {
    /** Nombor WhatsApp untuk pembayaran & sokongan (format 60XXXXXXXXX). */
    whatsapp: '601158236782',
    email: '',
    facebook: '',
    tiktok: '',
    telegram: '',
    supportHours: '',
    deliveryNote:
      'Selepas bukti bayaran disemak oleh pasukan kami, pautan akses akan dihantar melalui WhatsApp dan e-mel anda.'
  },
  pages: {
    tentang: {
      title: 'Tentang Kami',
      body:
        'Cipta Digital membangunkan permainan pendidikan interaktif untuk murid sekolah rendah, ibu bapa, guru dan pusat pendidikan.\n\nKemas kini kandungan halaman ini melalui Admin Dashboard → Tetapan → Halaman.'
    },
    privasi: {
      title: 'Polisi Privasi',
      body:
        'DRAF — SILA SEMAK SEBELUM DITERBITKAN.\n\nKami mengumpul nama, e-mel dan nombor telefon semasa pembelian untuk tujuan memproses pesanan, menghantar akses produk dan memberi sokongan pelanggan.\n\nPembayaran dibuat melalui pindahan bank / e-wallet selepas berhubung dengan kami di WhatsApp. Kami tidak meminta atau menyimpan kata laluan perbankan, nombor kad atau kod TAC anda.\n\nKami tidak menjual data peribadi anda kepada pihak ketiga. Untuk sebarang pertanyaan atau permintaan pemadaman data, sila hubungi kami.'
    },
    terma: {
      title: 'Terma & Syarat',
      body:
        'DRAF — SILA SEMAK SEBELUM DITERBITKAN.\n\nProduk ialah produk digital. Pesanan dibuat melalui laman ini dan pembayaran diselesaikan melalui WhatsApp. Akses diberikan kepada pembeli selepas pembayaran disemak dan disahkan oleh pasukan Cipta Digital.\n\nPautan akses adalah untuk kegunaan pembeli dan tidak boleh diedarkan semula atau dijual semula tanpa kebenaran bertulis Cipta Digital.'
    },
    refund: {
      title: 'Polisi Refund',
      body:
        'DRAF — SILA SEMAK SEBELUM DITERBITKAN.\n\nJika anda menghadapi masalah teknikal untuk mengakses produk, sila hubungi pasukan sokongan kami terlebih dahulu. Permohonan bayaran balik akan dinilai mengikut kes.'
    }
  }
};

export const DEFAULT_FAQS = [
  {
    question: 'Game ini sesuai untuk umur berapa?',
    answer: 'Koleksi ini direka untuk kanak-kanak berumur sekitar 7 hingga 9 tahun.',
    needs_review: false
  },
  {
    question: 'Adakah game ini sesuai untuk Darjah 1, 2 dan 3?',
    answer:
      'Ya. Setiap game disusun dari Level 1 hingga Level 30 dengan tahap kesukaran yang meningkat secara berperingkat untuk murid Darjah 1, 2 dan 3.',
    needs_review: false
  },
  {
    question: 'Berapa jumlah level setiap game?',
    answer:
      'Setiap game mempunyai 30 level. Pakej Combo 4 + 1 memberikan 5 game dengan 150 level keseluruhan.',
    needs_review: false
  },
  {
    question: 'Bolehkah dimainkan melalui telefon?',
    answer: 'Boleh. Game boleh dimainkan melalui pelayar web pada telefon Android dan iPhone.',
    needs_review: false
  },
  {
    question: 'Bolehkah dimainkan melalui iPad?',
    answer: 'Boleh. Game boleh dimainkan melalui pelayar web pada iPad dan tablet Android.',
    needs_review: false
  },
  {
    question: 'Bagaimana cara mendapatkan game selepas pembayaran?',
    answer:
      'Selepas membuat pesanan, anda akan dibawa ke WhatsApp kami untuk melengkapkan bayaran. Sebaik sahaja bukti bayaran disemak, pautan akses dihantar melalui WhatsApp dan e-mel. Anda juga boleh menyemaknya semula melalui menu "Semak Pembelian".',
    needs_review: true
  },
  {
    question: 'Adakah Combo mendapat game percuma?',
    answer: 'Ya. Setiap pembelian Pakej Combo 4 + 1 menerima game bonus Haiwan Manjaku (30 level) secara percuma.',
    needs_review: false
  },
  {
    question: 'Adakah perlu memasang aplikasi?',
    answer: 'Maklumat ini sedang dikemas kini. Sila hubungi kami melalui WhatsApp atau e-mel untuk pengesahan.',
    needs_review: true
  },
  {
    question: 'Bagaimana jika menghadapi masalah untuk membuka game?',
    answer:
      'Sila hubungi pasukan sokongan kami melalui saluran di bahagian "Hubungi Kami" dan sertakan No. Rujukan pesanan anda.',
    needs_review: false
  },
  {
    question: 'Berapa lama tempoh akses?',
    answer: 'Maklumat ini sedang dikemas kini. Sila hubungi kami melalui WhatsApp atau e-mel untuk pengesahan.',
    needs_review: true
  }
].map((f, i) => ({ id: `faq-${i + 1}`, sort_order: i + 1, active: true, ...f }));

/**
 * Testimoni SEBENAR (tangkapan skrin perbualan pelanggan). Nama & gambar profil
 * disembunyikan untuk privasi. Ulasan disalin tepat seperti dalam tangkapan skrin.
 * Imej relatif (cth. 'testimoni/t1.jpg') merujuk folder public/.
 */
export const DEFAULT_TESTIMONIALS = [
  {
    id: 'testi-1',
    name: 'Ibu Bapa',
    role: 'WhatsApp • Game Lari Jawi',
    rating: 5,
    review: 'Wauuu terbaik.. Anak saya main. Lepas tu bila saya tanya pasal jawi mcm dah ada peningkatan.. Terbaik..',
    image_url: 'testimoni/t1.jpg'
  },
  {
    id: 'testi-2',
    name: 'Pelanggan',
    role: 'WhatsApp • Video pembelajaran',
    rating: 5,
    review: 'Menarik sangat beli video pembelajaran ni 👍👍',
    image_url: 'testimoni/t2.jpg'
  },
  {
    id: 'testi-5',
    name: 'Ibu Bapa',
    role: 'WhatsApp • Game Matematik Block Master',
    rating: 5,
    review: 'bijok ah aktiviti soalan dia.. kna mikir jgk.. xleh tembok 👍👍👍 berbaloi pada wi main game je..boleh jgk blajo sambil2 👍👍👍👍 duk ralit nk main blok plop tu..haha',
    image_url: 'testimoni/t5.jpg'
  },
  {
    id: 'testi-6',
    name: 'Ibu Bapa',
    role: 'WhatsApp • Game Matematik Block Master',
    rating: 5,
    review: 'baru level 5.. nerap terus',
    image_url: 'testimoni/t6.jpg'
  }
].map((t, i) => ({ consent: true, active: true, sort_order: i + 1, ...t }));
