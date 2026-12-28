export type Lang = 'en' | 'id';

export const COMPANY = {
  legalName: 'PT. Applimetis Parama Solusi',
  name: 'Applimetis Parama Solusi',
  email: 'contact@medqlab.id',
  whatsappDisplay: '+62 811 2034 124',
  whatsappNumber: '628112034124',
  address: ['Aero Bizhub, Jl. Halim Perdana Kusuma No.39 C9', 'Pajang, Kec. Benda, Kota Tangerang, Banten 15126'],
  mapUrl: 'https://maps.app.goo.gl/ohCVZF5AsPApFHWH8',
  brochureUrl: 'https://drive.google.com/open?id=1EFser8POwKliEEKIv03-RNhTb24GWKCC&usp=drive_fs',
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const CLIENTS: Array<{ file: string; name: string }> = [
  { file: 'rscm', name: 'RS Cipto Mangunkusumo' },
  { file: 'rs-universitas-indonesia', name: 'Rumah Sakit Universitas Indonesia' },
  { file: 'rs-nasional-diponegoro', name: 'Rumah Sakit Nasional Diponegoro' },
  { file: 'rs-pelabuhan-jakarta', name: 'RS Pelabuhan Jakarta' },
  { file: 'rs-phc-surabaya', name: 'RS PHC Surabaya' },
  { file: 'rs-pelabuhan-cirebon', name: 'RS Pelabuhan Cirebon' },
  { file: 'rsud-margono-soekarjo', name: 'RSUD Prof. Dr. Margono Soekarjo' },
  { file: 'rsud-jusuf-sk', name: 'RSUD dr. H. Jusuf SK' },
  { file: 'rs-otak-bukittinggi', name: 'RS Otak Dr. Drs. M. Hatta Bukittinggi' },
  { file: 'rs-muhammadiyah-bandung', name: 'RS Muhammadiyah Bandung' },
  { file: 'rsi-banjarmasin', name: 'Rumah Sakit Islam Banjarmasin' },
  { file: 'rs-ridwan-meuraksa', name: 'RS Moh Ridwan Meuraksa' },
  { file: 'rsud-tjitrowardojo', name: 'RSUD Dr. Tjitrowardojo Purworejo' },
  { file: 'rsud-banjarnegara', name: 'RSUD Hj. Anna Lasmanah Banjarnegara' },
  { file: 'rsud-salatiga', name: 'RSUD Kota Salatiga' },
  { file: 'rsud-panyabungan', name: 'RSUD Panyabungan' },
  { file: 'rsud-pagelaran', name: 'RSUD Pagelaran' },
  { file: 'rsud-ratu-zalecha', name: 'RSUD Ratu Zalecha' },
  { file: 'rsud-muara-teweh', name: 'RSUD Muara Teweh' },
  { file: 'rsud-puruk-cahu', name: 'RSUD Puruk Cahu' },
  { file: 'rsj-sambang-lihum', name: 'RSJ Sambang Lihum' },
  { file: 'ppkp-dki-jakarta', name: 'Pusat Pelayanan Kesehatan Pegawai DKI Jakarta' },
  { file: 'amanah-medical-centre', name: 'Amanah Medical Centre' },
  { file: 'k-lab', name: 'K-LAB' },
];

interface Item {
  name: string;
  text: string;
}

interface Product {
  logo: string;
  name: string;
  /** Leave out until there is an approved description; the row then invites a question instead. */
  text?: string;
  href?: string;
}

export interface SiteContent {
  path: string;
  meta: { title: string; description: string };
  ui: {
    skip: string;
    menu: string;
    mainNav: string;
    whatsapp: string;
    askProduct: string;
    visit: string;
    switchTo: string;
    rights: string;
  };
  whatsappMessage: string;
  productMessage: (product: string) => string;
  nav: Array<{ text: string; href: string }>;
  hero: { title: string; text: string; products: string; imageAlt: string };
  stats: { caption: string; items: Array<{ value: string; label: string }> };
  medqlab: {
    title: string;
    text: string;
    imageAlt: string;
    visit: string;
    brochure: string;
    groups: Array<{ title: string; items: Item[] }>;
    mobile: { title: string; text: string; roles: Item[]; imageAlt: string };
  };
  family: { title: string; text: string; items: Product[] };
  clients: { title: string; text: string; mapAlt: string };
  services: { title: string; text: string; items: Item[] };
  about: { title: string; text: string[]; values: Item[] };
  contact: {
    title: string;
    text: string;
    email: string;
    address: string;
    map: string;
    hours: string;
    hoursValue: string;
  };
}

const en: SiteContent = {
  path: '/',
  meta: {
    title: 'Applimetis: laboratory, hospital and custom software in Indonesia',
    description:
      'Applimetis Parama Solusi makes MedQLab and the MedQ product family for laboratories and hospitals, and builds custom web and mobile software.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    whatsapp: 'Chat on WhatsApp',
    askProduct: 'Ask about',
    visit: 'Visit',
    switchTo: 'Baca dalam Bahasa Indonesia',
    rights: 'All rights reserved.',
  },
  whatsappMessage: 'Hello Applimetis, I would like to know more about your products and services.',
  productMessage: (product) => `Hello Applimetis, I would like to know more about ${product}.`,
  nav: [
    { text: 'Products', href: '#products' },
    { text: 'Clients', href: '#clients' },
    { text: 'Services', href: '#services' },
    { text: 'About', href: '#about' },
    { text: 'Contact', href: '#contact' },
  ],
  hero: {
    title: 'We build software for Indonesia’s laboratories, hospitals and businesses.',
    text: 'Applimetis is the software company behind MedQLab and the MedQ product family. We also take on custom web, mobile and integration projects.',
    products: 'See our products',
    imageAlt: 'MedQLab showing patient test results on a laptop and a phone',
  },
  stats: {
    caption: 'MedQLab in use',
    items: [
      { value: '90+', label: 'clients' },
      { value: '20+', label: 'cities' },
      { value: '700+', label: 'instruments' },
      { value: '5M+', label: 'patients' },
    ],
  },
  medqlab: {
    title: 'The laboratory information system for hospitals and clinical labs',
    text: 'MedQLab follows a sample from order to approved result. Staff work from one list, instruments send their data in, and doctors read the results on their phones.',
    imageAlt: 'The MedQLab worklist open on a tablet with a keyboard',
    visit: 'Visit medqlab.id',
    brochure: 'Open the MedQLab brochure',
    groups: [
      {
        title: 'At the bench',
        items: [
          {
            name: 'Worklist',
            text: 'One central list from sample testing to result, with a Fast Mode for quicker entry.',
          },
          {
            name: 'Quality control',
            text: 'Internal QC based on Westgard Rules and Six Sigma, checked before results are released.',
          },
          { name: 'Specimen monitoring', text: 'Tracks each specimen from identification to validation.' },
        ],
      },
      {
        title: 'Specialist work',
        items: [
          {
            name: 'Microbiology',
            text: 'Electronic worksheets for observations, added tests, labels, reports and approval.',
          },
          {
            name: 'Anatomical pathology',
            text: 'Detailed patient reports, with statistics and turnaround times for managers.',
          },
          {
            name: 'Blood bank',
            text: 'Donors, inventory, transfusion requests and compatibility checks for UTDRS and BDRS units.',
          },
        ],
      },
      {
        title: 'Across the hospital',
        items: [
          { name: 'Billing', text: 'Cash, card, insurance, QRIS, e-wallet and pay-later payments.' },
          {
            name: 'LOINC and SATUSEHAT',
            text: 'Test names mapped to LOINC so results can be sent to the Ministry of Health’s platform.',
          },
          { name: 'Access control', text: 'Sign-in by ID and password, with permissions set by role and division.' },
        ],
      },
    ],
    mobile: {
      title: 'Results reach people away from the lab',
      text: 'MedQLab has its own mobile apps, so nobody has to walk back to a workstation to check a result.',
      roles: [
        { name: 'Doctors', text: 'Read test results, critical alerts and cumulative reports.' },
        { name: 'Analysts', text: 'Follow lab work and quality control from their phone.' },
        { name: 'Patients', text: 'View their own results and place new orders.' },
      ],
      imageAlt: 'Two phones showing the MedQLab patient list and a cumulative results chart',
    },
  },
  family: {
    title: 'The rest of the MedQ family',
    text: 'More products from the same team. MedQCare and MedQLink connect directly to MedQLab.',
    items: [
      {
        logo: 'medqcare',
        name: 'MedQCare',
        text: 'A digital health platform for primary care providers, patients and corporate customers. Connects to MedQLab for medical check-ups.',
        href: 'https://medqcare.id/',
      },
      {
        logo: 'medqlink',
        name: 'MedQLink',
        text: 'Moves instrument data into the laboratory system and keeps running when the server has problems. Includes a dashboard, alerts and remote access.',
      },
      {
        logo: 'medqc',
        name: 'MedQC',
        text: 'Quality control for clinical laboratories, with a mobile app for lab staff.',
      },
      { logo: 'medqlife', name: 'MedQLife' },
      { logo: 'medqv', name: 'MedQV' },
    ],
  },
  clients: {
    title: 'Used in labs from Aceh to Sulawesi',
    text: 'Public hospitals, university hospitals and private laboratories use MedQLab, including sites in Malaysia.',
    mapAlt: 'Map of MedQLab laboratory locations across Sumatra, Java, Kalimantan, Sulawesi and Malaysia',
  },
  services: {
    title: 'Need something built for you?',
    text: 'Bring us an idea, an internal process or a product you are already developing. We design it, build it and connect it to the systems you have.',
    items: [
      { name: 'Web development', text: 'Web applications planned around your brand and the way you work.' },
      { name: 'Android development', text: 'Android apps for your specific business needs.' },
      { name: 'iOS development', text: 'Apps for iPhone and iPad.' },
      { name: 'Web design', text: 'Websites that present your business clearly.' },
      { name: 'IT consulting', text: 'Practical advice on the IT problems you are facing.' },
      { name: 'Hardware development', text: 'Hardware environments, built and developed for your project.' },
    ],
  },
  about: {
    title: 'About Applimetis',
    text: [
      'We are a growing software company specialising in custom development and application integration, from web platforms to mobile apps.',
      'Our customers include overseas companies, Indonesian private companies and government-owned organisations.',
    ],
    values: [
      { name: 'Vision', text: 'To be a leader in information technology development.' },
      {
        name: 'Mission',
        text: 'To make information technology products and services that are innovative, creative, competitive and efficient.',
      },
      { name: 'Philosophy', text: 'Master new information technology, then put it to good use.' },
    ],
  },
  contact: {
    title: 'Tell us what you need',
    text: 'Ask for a MedQLab presentation, or describe the project you have in mind.',
    email: 'Email',
    address: 'Office',
    map: 'Open in Google Maps',
    hours: 'Open hours',
    hoursValue: 'Monday to Friday, 08:00 to 17:00',
  },
};

const id: SiteContent = {
  path: '/id',
  meta: {
    title: 'Applimetis: software laboratorium, rumah sakit, dan bisnis',
    description:
      'Applimetis Parama Solusi mengembangkan MedQLab dan keluarga produk MedQ untuk laboratorium dan rumah sakit, serta aplikasi web dan mobile khusus.',
  },
  ui: {
    skip: 'Langsung ke konten',
    menu: 'Menu',
    mainNav: 'Navigasi utama',
    whatsapp: 'Chat via WhatsApp',
    askProduct: 'Tanya tentang',
    visit: 'Kunjungi',
    switchTo: 'Read in English',
    rights: 'Hak cipta dilindungi.',
  },
  whatsappMessage: 'Halo Applimetis, saya ingin mengetahui lebih lanjut tentang produk dan layanan Anda.',
  productMessage: (product) => `Halo Applimetis, saya ingin mengetahui lebih lanjut tentang ${product}.`,
  nav: [
    { text: 'Produk', href: '#products' },
    { text: 'Klien', href: '#clients' },
    { text: 'Layanan', href: '#services' },
    { text: 'Tentang', href: '#about' },
    { text: 'Kontak', href: '#contact' },
  ],
  hero: {
    title: 'Kami membuat software untuk laboratorium, rumah sakit, dan bisnis di Indonesia.',
    text: 'Applimetis adalah perusahaan software di balik MedQLab dan keluarga produk MedQ. Kami juga mengerjakan proyek web, mobile, dan integrasi sesuai kebutuhan Anda.',
    products: 'Lihat produk kami',
    imageAlt: 'MedQLab menampilkan hasil pemeriksaan pasien di laptop dan ponsel',
  },
  stats: {
    caption: 'Penggunaan MedQLab',
    items: [
      { value: '90+', label: 'klien' },
      { value: '20+', label: 'kota' },
      { value: '700+', label: 'alat laboratorium' },
      { value: '5 juta+', label: 'pasien' },
    ],
  },
  medqlab: {
    title: 'Sistem informasi laboratorium untuk rumah sakit dan laboratorium klinik',
    text: 'MedQLab mengikuti perjalanan sampel dari permintaan hingga hasil disetujui. Petugas bekerja dari satu daftar, alat mengirim datanya secara otomatis, dan dokter membaca hasil di ponsel.',
    imageAlt: 'Worklist MedQLab di tablet dengan keyboard',
    visit: 'Kunjungi medqlab.id',
    brochure: 'Buka brosur MedQLab',
    groups: [
      {
        title: 'Di meja kerja',
        items: [
          {
            name: 'Worklist',
            text: 'Satu daftar terpusat dari pemeriksaan sampel hingga hasil, dengan Fast Mode untuk input lebih cepat.',
          },
          {
            name: 'Quality control',
            text: 'QC internal berdasarkan Westgard Rules dan Six Sigma, diperiksa sebelum hasil dirilis.',
          },
          { name: 'Pemantauan spesimen', text: 'Melacak setiap spesimen dari identifikasi hingga validasi.' },
        ],
      },
      {
        title: 'Pemeriksaan khusus',
        items: [
          {
            name: 'Mikrobiologi',
            text: 'Lembar kerja elektronik untuk observasi, tambahan tes, label, laporan, dan persetujuan.',
          },
          {
            name: 'Patologi anatomi',
            text: 'Laporan pasien yang rinci, dengan statistik dan waktu penyelesaian untuk manajer.',
          },
          { name: 'Bank darah', text: 'Donor, stok, permintaan transfusi, dan uji kecocokan untuk UTDRS dan BDRS.' },
        ],
      },
      {
        title: 'Di seluruh rumah sakit',
        items: [
          { name: 'Billing', text: 'Pembayaran tunai, kartu, asuransi, QRIS, e-wallet, dan pay later.' },
          {
            name: 'LOINC dan SATUSEHAT',
            text: 'Nama tes dipetakan ke LOINC agar hasil dapat dikirim ke platform Kementerian Kesehatan.',
          },
          { name: 'Hak akses', text: 'Masuk dengan ID dan kata sandi, dengan izin sesuai peran dan divisi.' },
        ],
      },
    ],
    mobile: {
      title: 'Hasil tetap terbaca di luar laboratorium',
      text: 'MedQLab memiliki aplikasi mobile sendiri, jadi tidak perlu kembali ke komputer hanya untuk memeriksa hasil.',
      roles: [
        { name: 'Dokter', text: 'Membaca hasil tes, peringatan nilai kritis, dan laporan kumulatif.' },
        { name: 'Analis', text: 'Memantau pekerjaan lab dan quality control dari ponsel.' },
        { name: 'Pasien', text: 'Melihat hasil sendiri dan membuat permintaan baru.' },
      ],
      imageAlt: 'Dua ponsel menampilkan daftar pasien MedQLab dan grafik hasil kumulatif',
    },
  },
  family: {
    title: 'Keluarga produk MedQ lainnya',
    text: 'Produk lain dari tim yang sama. MedQCare dan MedQLink terhubung langsung dengan MedQLab.',
    items: [
      {
        logo: 'medqcare',
        name: 'MedQCare',
        text: 'Platform kesehatan digital untuk fasilitas layanan primer, pasien, dan pelanggan korporat. Terhubung dengan MedQLab untuk medical check-up.',
        href: 'https://medqcare.id/',
      },
      {
        logo: 'medqlink',
        name: 'MedQLink',
        text: 'Mengirim data alat ke sistem laboratorium dan tetap berjalan saat server bermasalah. Dilengkapi dashboard, peringatan, dan akses jarak jauh.',
      },
      {
        logo: 'medqc',
        name: 'MedQC',
        text: 'Quality control untuk laboratorium klinik, dengan aplikasi mobile bagi petugas lab.',
      },
      { logo: 'medqlife', name: 'MedQLife' },
      { logo: 'medqv', name: 'MedQV' },
    ],
  },
  clients: {
    title: 'Digunakan dari Aceh hingga Sulawesi',
    text: 'Rumah sakit umum, rumah sakit universitas, dan laboratorium swasta menggunakan MedQLab, termasuk di Malaysia.',
    mapAlt: 'Peta lokasi laboratorium pengguna MedQLab di Sumatra, Jawa, Kalimantan, Sulawesi, dan Malaysia',
  },
  services: {
    title: 'Butuh software khusus?',
    text: 'Bawa ide, proses internal, atau produk yang sedang Anda kembangkan. Kami merancang, membangun, dan menghubungkannya dengan sistem yang sudah ada.',
    items: [
      { name: 'Pengembangan web', text: 'Aplikasi web yang dirancang sesuai merek dan cara kerja Anda.' },
      { name: 'Pengembangan Android', text: 'Aplikasi Android untuk kebutuhan khusus bisnis Anda.' },
      { name: 'Pengembangan iOS', text: 'Aplikasi untuk iPhone dan iPad.' },
      { name: 'Desain web', text: 'Situs web yang menampilkan bisnis Anda dengan jelas.' },
      { name: 'Konsultasi IT', text: 'Saran praktis untuk masalah IT yang Anda hadapi.' },
      { name: 'Pengembangan hardware', text: 'Lingkungan hardware yang dibangun untuk proyek Anda.' },
    ],
  },
  about: {
    title: 'Tentang Applimetis',
    text: [
      'Kami adalah perusahaan software yang terus berkembang, dengan spesialisasi pengembangan khusus dan integrasi aplikasi, dari platform web hingga aplikasi mobile.',
      'Pelanggan kami mencakup perusahaan luar negeri, perusahaan swasta Indonesia, dan badan milik pemerintah.',
    ],
    values: [
      { name: 'Visi', text: 'Menjadi yang terdepan dalam pengembangan teknologi informasi.' },
      {
        name: 'Misi',
        text: 'Menghasilkan produk dan layanan teknologi informasi yang inovatif, kreatif, kompetitif, dan efisien.',
      },
      { name: 'Filosofi', text: 'Menguasai teknologi informasi terbaru, lalu memanfaatkannya dengan tepat.' },
    ],
  },
  contact: {
    title: 'Ceritakan kebutuhan Anda',
    text: 'Minta presentasi MedQLab, atau jelaskan proyek yang ingin Anda kerjakan.',
    email: 'Email',
    address: 'Kantor',
    map: 'Buka di Google Maps',
    hours: 'Jam buka',
    hoursValue: 'Senin sampai Jumat, 08.00 sampai 17.00',
  },
};

export const CONTENT: Record<Lang, SiteContent> = { en, id };
