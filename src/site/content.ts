import { vi } from './content.vi';
import { zh } from './content.zh';

export type Lang = 'en' | 'id' | 'vi' | 'zh';

/** Every language of the home page. `tag` is the code browsers and search engines read. */
export const LANGUAGES: Array<{ code: Lang; tag: string; locale: string; label: string; path: string }> = [
  { code: 'en', tag: 'en', locale: 'en_US', label: 'English', path: '/' },
  { code: 'id', tag: 'id', locale: 'id_ID', label: 'Indonesia', path: '/id' },
  { code: 'vi', tag: 'vi', locale: 'vi_VN', label: 'Tiếng Việt', path: '/vi' },
  { code: 'zh', tag: 'zh-Hans', locale: 'zh_CN', label: '简体中文', path: '/zh' },
];

export const languageOf = (lang: Lang) => LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

export const COMPANY = {
  legalName: 'PT. MedQAps Global Teknologi',
  name: 'MedQAps',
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
  /** Also names the product's logo file and its address in PAGES (nav.ts). */
  logo: 'medqlink' | 'medqblood';
  name: string;
  /** Leave out until there is an approved description; the row then invites a question instead. */
  text?: string;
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
    /** Answers for the questions about servers, support and connected systems. */
    hosting: string;
    support: string;
    integrations: string;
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
    title: 'MedQAps: laboratory, hospital and custom software in Indonesia',
    description:
      'MedQAps makes MedQLab and the MedQ product family for laboratories and hospitals, and builds custom web and mobile software.',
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
  whatsappMessage: 'Hello MedQAps, I would like to know more about your products and services.',
  productMessage: (product) => `Hello MedQAps, I would like to know more about ${product}.`,
  nav: [
    { text: 'Products', href: '#products' },
    { text: 'Clients', href: '#clients' },
    { text: 'Services', href: '#services' },
    { text: 'About', href: '#about' },
    { text: 'Contact', href: '#contact' },
  ],
  hero: {
    title: 'Software for labs and hospitals.',
    text: 'We make MedQLab, MedQLink and MedQBlood, and build custom web and mobile apps.',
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
            text: 'Internal and external QC with Levey-Jennings charts, Westgard Rules and Six Sigma, checked before results are released.',
          },
          {
            name: 'Specimen monitoring',
            text: 'Barcodes follow each specimen through collection, receipt and processing. Rejected specimens are logged with a reason.',
          },
          {
            name: 'Automatic verification',
            text: 'Checks QC status, instrument flags and the change from earlier results, so staff can focus on what needs review.',
          },
        ],
      },
      {
        title: 'Specialist work',
        items: [
          {
            name: 'Microbiology',
            text: 'Electronic worksheets for several isolates at once, with MIC and disk diffusion results, CLSI interpretation and WHONET reports.',
          },
          {
            name: 'Anatomical pathology',
            text: 'Histopathology, cytology, histochemistry, immunopathology and molecular work, with report templates and dictation that turns speech into text.',
          },
          {
            name: 'Blood bank',
            text: 'Donors, inventory, transfusion requests and compatibility checks for UTDRS and BDRS units.',
          },
          {
            name: 'Decision support',
            text: 'Points out unusual organisms, resistance and possible contamination in cultures, and suggests follow-up tests for staff to review.',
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
          {
            name: 'Access control',
            text: 'Permissions set by role and division, with an audit trail of who entered, changed or cancelled what.',
          },
          { name: 'Result delivery', text: 'Send approved results by email or WhatsApp from one list.' },
          {
            name: 'Inventory',
            text: 'Reagent stock, purchase requests, transfers, instrument maintenance and cost per reportable result.',
          },
          {
            name: 'Dashboards and reports',
            text: 'Test volumes, turnaround times and instrument use, by branch and department.',
          },
          {
            name: 'Queue and kiosk',
            text: 'Self-service check-in, queue tickets and live status screens for patients.',
          },
        ],
      },
    ],
    hosting: 'Yes. MedQLab can run in the cloud or on your own servers, and it can cover several sites.',
    support:
      'We stay close during the first period after go-live. After that, your team reports problems in the MedQAps helpdesk portal and can follow each request until it is resolved, under a service level agreement (SLA).',
    integrations:
      'Test names are mapped to LOINC so results can be sent to SATUSEHAT, the Ministry of Health’s platform. MedQLab also supports HL7 FHIR, connects to hospital information systems and electronic medical records, and produces WHONET reports for microbiology.',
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
    text: 'More products from the same team, for instrument data and blood banks.',
    items: [
      {
        logo: 'medqlink',
        name: 'MedQLink',
        text: 'Moves instrument data into the laboratory system and keeps running when the server has problems. Includes a dashboard, alerts and remote access.',
      },
      {
        logo: 'medqblood',
        name: 'MedQBlood',
        text: 'Blood bank software for UTDRS and BDRS units: donors, inventory, transfusion requests and compatibility checks.',
      },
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
    title: 'About MedQAps',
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
    title: 'MedQAps: software laboratorium, rumah sakit, dan bisnis',
    description:
      'MedQAps mengembangkan MedQLab dan keluarga produk MedQ untuk laboratorium dan rumah sakit, serta aplikasi web dan mobile khusus.',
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
  whatsappMessage: 'Halo MedQAps, saya ingin mengetahui lebih lanjut tentang produk dan layanan Anda.',
  productMessage: (product) => `Halo MedQAps, saya ingin mengetahui lebih lanjut tentang ${product}.`,
  nav: [
    { text: 'Produk', href: '#products' },
    { text: 'Klien', href: '#clients' },
    { text: 'Layanan', href: '#services' },
    { text: 'Tentang', href: '#about' },
    { text: 'Kontak', href: '#contact' },
  ],
  hero: {
    title: 'Software untuk lab dan rumah sakit.',
    text: 'Kami membuat MedQLab, MedQLink, dan MedQBlood, serta aplikasi web dan mobile sesuai kebutuhan Anda.',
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
            text: 'QC internal dan eksternal dengan grafik Levey-Jennings, Westgard Rules, dan Six Sigma, diperiksa sebelum hasil dirilis.',
          },
          {
            name: 'Pemantauan spesimen',
            text: 'Barcode mengikuti setiap spesimen saat diambil, diterima, dan diproses. Spesimen yang ditolak dicatat beserta alasannya.',
          },
          {
            name: 'Verifikasi otomatis',
            text: 'Memeriksa status QC, flag alat, dan perubahan dari hasil sebelumnya, sehingga petugas bisa fokus pada hasil yang perlu ditinjau.',
          },
        ],
      },
      {
        title: 'Pemeriksaan khusus',
        items: [
          {
            name: 'Mikrobiologi',
            text: 'Lembar kerja elektronik untuk beberapa isolat sekaligus, dengan hasil MIC dan difusi cakram, interpretasi CLSI, dan laporan WHONET.',
          },
          {
            name: 'Patologi anatomi',
            text: 'Histopatologi, sitologi, histokimia, imunopatologi, dan patologi molekuler, dengan template laporan dan dikte yang mengubah suara menjadi teks.',
          },
          { name: 'Bank darah', text: 'Donor, stok, permintaan transfusi, dan uji kecocokan untuk UTDRS dan BDRS.' },
          {
            name: 'Pendukung keputusan',
            text: 'Menandai organisme tidak lazim, resistansi, dan kemungkinan kontaminasi pada kultur, serta menyarankan tes lanjutan untuk ditinjau petugas.',
          },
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
          {
            name: 'Hak akses',
            text: 'Izin sesuai peran dan divisi, dengan jejak audit yang mencatat siapa yang mengisi, mengubah, atau membatalkan data.',
          },
          {
            name: 'Pengiriman hasil',
            text: 'Kirim hasil yang sudah disetujui lewat email atau WhatsApp dari satu daftar.',
          },
          {
            name: 'Inventaris',
            text: 'Stok reagen, permintaan pembelian, transfer, pemeliharaan alat, dan biaya per hasil pemeriksaan.',
          },
          {
            name: 'Dashboard dan laporan',
            text: 'Jumlah tes, waktu penyelesaian, dan penggunaan alat, per cabang dan departemen.',
          },
          {
            name: 'Antrean dan kios',
            text: 'Check-in mandiri, tiket antrean, dan layar status langsung untuk pasien.',
          },
        ],
      },
    ],
    hosting: 'Bisa. MedQLab dapat berjalan di cloud atau di server Anda sendiri, dan dapat mencakup beberapa lokasi.',
    support:
      'Kami mendampingi secara intensif pada masa awal setelah go-live. Setelah itu, tim Anda melaporkan kendala di portal helpdesk MedQAps dan dapat memantau setiap permintaan sampai selesai, sesuai perjanjian tingkat layanan (SLA).',
    integrations:
      'Nama tes dipetakan ke LOINC agar hasil dapat dikirim ke SATUSEHAT, platform Kementerian Kesehatan. MedQLab juga mendukung HL7 FHIR, terhubung dengan sistem informasi rumah sakit dan rekam medis elektronik, serta menghasilkan laporan WHONET untuk mikrobiologi.',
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
    text: 'Produk lain dari tim yang sama, untuk data alat dan bank darah.',
    items: [
      {
        logo: 'medqlink',
        name: 'MedQLink',
        text: 'Mengirim data alat ke sistem laboratorium dan tetap berjalan saat server bermasalah. Dilengkapi dashboard, peringatan, dan akses jarak jauh.',
      },
      {
        logo: 'medqblood',
        name: 'MedQBlood',
        text: 'Software bank darah untuk UTDRS dan BDRS: donor, stok, permintaan transfusi, dan uji kecocokan.',
      },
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
    title: 'Tentang MedQAps',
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

export const CONTENT: Record<Lang, SiteContent> = { en, id, vi, zh };
