import { COMPANY, CONTENT, whatsappUrl } from './content';
import type { Lang } from './content';
import { PAGES } from './nav';
import type { ClientStory } from '~/components/site/ClientTabs.astro';
import type { SceneText } from '~/components/site/MedqlabScene.astro';

export interface PlatformTab {
  tab: string;
  logo?: string;
  title: string;
  text: string;
  button: string;
  href: string;
  external?: boolean;
  image: 'worklist' | 'laptop' | 'mobile' | 'art';
}

export interface FeaturedProduct {
  logo: string;
  name: string;
  text: string;
  href: string;
  external: boolean;
}

export interface HomeContent {
  hero: {
    before: string;
    accent: string;
    after: string;
    text: string;
    primary: string;
    secondary: string;
    scene: SceneText;
  };
  strip: string;
  pause: string;
  platform: { eyebrow: string; title: string; tabs: PlatformTab[]; featured: string; products: FeaturedProduct[] };
  impact: { eyebrow: string; title: string; stories: ClientStory[]; more: string };
  about: {
    eyebrow: string;
    title: string;
    more: string;
    stats: Array<{ value: string; text: string }>;
    cards: Array<{ label: string; text: string; extra?: string; art: string; photo: string }>;
  };
  services: {
    title: string;
    tag: string;
    ask: string;
    items: Array<{ title: string; text: string; art: string; photo: string }>;
  };
  contact: { title: string; whatsapp: string; email: string };
  faq: { title: string; expand: string; collapse: string; items: Array<{ q: string; a: string }> };
}

export function getHome(lang: Lang): HomeContent {
  const t = CONTENT[lang];
  const en = lang === 'en';
  const groups = t.medqlab.groups;
  const ask = (product: string) => whatsappUrl(t.productMessage(product));

  const storyLink = en ? 'Ask for a MedQLab presentation' : 'Minta presentasi MedQLab';
  const demo = whatsappUrl(
    en ? 'Hello MedQAps, I would like a MedQLab presentation.' : 'Halo MedQAps, saya ingin presentasi MedQLab.'
  );
  const uses = (name: string) => (en ? `${name} uses MedQLab` : `${name} menggunakan MedQLab`);
  /** Client photos come from Wikimedia Commons; each licence requires the author and licence to be shown. */
  const photo = (hospital: string, file: string, author: string, license: string) => {
    const [, type, version] = license.split(' ');
    return {
      alt: en ? `Outside ${hospital}` : `Tampak depan ${hospital}`,
      credit: en ? `Photo: ${author} (cropped)` : `Foto: ${author} (dipotong)`,
      source: `https://commons.wikimedia.org/wiki/File:${file}`,
      license,
      licenseUrl: `https://creativecommons.org/licenses/${type.toLowerCase()}/${version}/`,
    };
  };

  return {
    hero: en
      ? {
          before: 'We build software for Indonesia’s ',
          accent: 'laboratories, hospitals',
          after: ' and businesses.',
          text: t.hero.text,
          primary: t.ui.whatsapp,
          secondary: 'Explore MedQLab',
          scene: {
            alt: 'The MedQLab release screen: blood test results arrive, a high value is flagged, the report is released and the doctor is notified.',
            worklist: 'Worklist',
            search: 'Search lab no.',
            samples: ['Hematology', 'Electrolytes', 'Urinalysis', 'Blood bank', 'Microbiology', 'Hematology'],
            nav: ['Work Status', 'Release', 'Approve'],
            labNumber: 'Lab number',
            source: 'Source',
            sourceValue: 'Emergency unit',
            collected: 'Collected',
            section: 'Complete blood count',
            columns: ['Test', 'Result', 'Flag', 'Unit', 'Reference'],
            tests: ['Hemoglobin', 'Hematocrit', 'Erythrocytes', 'Leukocytes', 'Platelets'],
            release: 'Release',
            released: 'Released',
            waiting: 'Waiting',
            noticeTitle: 'Result released',
            noticeText: 'Now in the doctor’s MedQLab app',
            sample: 'Sample data',
          },
        }
      : {
          before: 'Kami membuat software untuk ',
          accent: 'laboratorium, rumah sakit',
          after: ', dan bisnis di Indonesia.',
          text: t.hero.text,
          primary: t.ui.whatsapp,
          secondary: 'Jelajahi MedQLab',
          scene: {
            alt: 'Layar rilis MedQLab: hasil tes darah masuk, nilai tinggi ditandai, laporan dirilis, dan dokter menerima pemberitahuan.',
            worklist: 'Worklist',
            search: 'Cari no. lab',
            samples: ['Hematologi', 'Elektrolit', 'Urinalisis', 'Bank darah', 'Mikrobiologi', 'Hematologi'],
            nav: ['Work Status', 'Release', 'Approve'],
            labNumber: 'No. lab',
            source: 'Asal',
            sourceValue: 'Gawat Darurat',
            collected: 'Diambil',
            section: 'Darah lengkap',
            columns: ['Nama tes', 'Hasil', 'Flag', 'Satuan', 'Nilai rujukan'],
            tests: ['Hemoglobin', 'Hematokrit', 'Eritrosit', 'Leukosit', 'Trombosit'],
            release: 'Rilis',
            released: 'Dirilis',
            waiting: 'Menunggu',
            noticeTitle: 'Hasil dirilis',
            noticeText: 'Sudah ada di aplikasi MedQLab dokter',
            sample: 'Data contoh',
          },
        },
    strip: en ? 'Trusted by labs and hospitals' : 'Dipercaya lab dan rumah sakit',
    pause: en ? 'Pause' : 'Jeda',
    platform: {
      eyebrow: en ? 'The MedQ product family' : 'Keluarga produk MedQ',
      title: en ? 'Software for every step of laboratory work' : 'Software untuk setiap tahap kerja laboratorium',
      featured: en ? 'All MedQ products' : 'Semua produk MedQ',
      tabs: [
        {
          tab: 'MedQLab',
          logo: 'medqlab',
          title: en ? 'The laboratory information system' : 'Sistem informasi laboratorium',
          text: t.medqlab.text,
          button: en ? 'Explore MedQLab' : 'Jelajahi MedQLab',
          href: PAGES.medqlab,
          image: 'worklist',
        },
        {
          tab: groups[0].title,
          title: groups[0].title,
          text: en
            ? 'Worklist, quality control and specimen monitoring: one list from sample to result, with QC checked before results are released.'
            : 'Worklist, quality control, dan pemantauan spesimen: satu daftar dari sampel ke hasil, dengan QC diperiksa sebelum hasil dirilis.',
          button: en ? 'See the modules' : 'Lihat modul',
          href: `${PAGES.medqlab}#modules`,
          image: 'worklist',
        },
        {
          tab: groups[1].title,
          title: groups[1].title,
          text: en
            ? 'Microbiology, anatomical pathology and blood bank work moves onto electronic worksheets, detailed reports and donor records.'
            : 'Mikrobiologi, patologi anatomi, dan bank darah berpindah ke lembar kerja elektronik, laporan rinci, dan catatan donor.',
          button: en ? 'See the modules' : 'Lihat modul',
          href: `${PAGES.medqlab}#modules`,
          image: 'laptop',
        },
        {
          tab: groups[2].title,
          title: groups[2].title,
          text: en
            ? 'Billing for every way patients pay, test names mapped to LOINC for SATUSEHAT, and permissions set by role and division.'
            : 'Billing untuk semua cara bayar, nama tes dipetakan ke LOINC untuk SATUSEHAT, dan hak akses sesuai peran dan divisi.',
          button: en ? 'See the modules' : 'Lihat modul',
          href: `${PAGES.medqlab}#modules`,
          image: 'worklist',
        },
        {
          tab: en ? 'Mobile apps' : 'Aplikasi mobile',
          title: t.medqlab.mobile.title,
          text: t.medqlab.mobile.text,
          button: en ? 'See the apps' : 'Lihat aplikasinya',
          href: `${PAGES.medqlab}#mobile`,
          image: 'mobile',
        },
        {
          tab: en ? 'Instrument integration' : 'Integrasi alat',
          title: en ? 'Instrument data that keeps flowing' : 'Data alat yang terus mengalir',
          text: t.family.items[0].text ?? '',
          button: en ? 'Explore MedQLink' : 'Jelajahi MedQLink',
          href: PAGES.developers,
          image: 'laptop',
        },
        {
          tab: en ? 'Custom software' : 'Software khusus',
          title: t.services.title,
          text: t.services.text,
          button: en ? 'See our services' : 'Lihat layanan kami',
          href: PAGES.startups,
          image: 'art',
        },
      ],
      products: [
        { logo: 'medqlab', name: 'MedQLab', text: t.medqlab.title + '.', href: PAGES.medqlab, external: false },
        ...t.family.items.map((p) => ({
          logo: p.logo,
          name: p.name,
          text: p.text ?? (en ? `Ask us about ${p.name}.` : `Tanyakan tentang ${p.name}.`),
          href: p.href ?? ask(p.name),
          external: true,
        })),
      ],
    },
    impact: {
      eyebrow: en ? 'Proven in the lab' : 'Terbukti di laboratorium',
      title: t.clients.title,
      more: en ? 'See all our clients' : 'Lihat semua klien kami',
      stories: [
        {
          logo: 'rscm',
          name: 'RS Cipto Mangunkusumo',
          stat: '90+',
          statText: en
            ? 'clients use MedQLab across Indonesia and Malaysia'
            : 'klien menggunakan MedQLab di Indonesia dan Malaysia',
          text: t.clients.text,
          photo: photo('RS Cipto Mangunkusumo', 'Ciptomangun-hospital.jpg', 'Rochelimit', 'CC BY-SA 3.0'),
        },
        {
          logo: 'rsud-jusuf-sk',
          name: 'RSUD dr. H. Jusuf SK',
          stat: '3',
          statText: en ? 'mobile apps: doctors, analysts and patients' : 'aplikasi mobile: dokter, analis, dan pasien',
          text: t.medqlab.mobile.text,
          photo: photo('RSUD dr. H. Jusuf SK', 'RSUD_Tarakan.JPG', 'Ezagren', 'CC BY-SA 4.0'),
        },
        {
          logo: 'rsud-margono-soekarjo',
          name: 'RSUD Prof. Dr. Margono Soekarjo',
          stat: '5M+',
          statText: en ? 'patients with results in MedQLab' : 'pasien dengan hasil di MedQLab',
          text: t.medqlab.text,
          photo: photo(
            'RSUD Prof. Dr. Margono Soekarjo',
            'RSUD_Prof._Dr._Margono_Soekarjo_(2026)_01.jpg',
            'Medelam',
            'CC BY-SA 4.0'
          ),
        },
        {
          logo: 'rs-pelabuhan-jakarta',
          name: 'RS Pelabuhan Jakarta',
          stat: String(groups.flatMap((g) => g.items).length),
          statText: en ? 'modules in one laboratory system' : 'modul dalam satu sistem laboratorium',
          text: en
            ? 'The worklist, quality control, billing and SATUSEHAT reporting all work from the same patient and sample records.'
            : 'Worklist, kontrol mutu, billing, dan pelaporan SATUSEHAT memakai data pasien dan sampel yang sama.',
          photo: photo('RS Pelabuhan Jakarta', 'RS_Pelabuhan_Jakarta_-_panoramio.jpg', 'Akhmad Fauzi', 'CC BY 3.0'),
        },
        {
          logo: 'rsud-puruk-cahu',
          name: 'RSUD Puruk Cahu',
          stat: '20+',
          statText: en ? 'cities with a MedQLab laboratory' : 'kota dengan laboratorium MedQLab',
          text: en
            ? 'From Aceh to Sulawesi, laboratories in more than twenty cities follow their samples in MedQLab.'
            : 'Dari Aceh hingga Sulawesi, laboratorium di lebih dari dua puluh kota memantau sampelnya di MedQLab.',
          photo: photo('RSUD Puruk Cahu', 'RSUD_Puruk_Cahu.jpg', 'Ezagren', 'CC BY-SA 3.0'),
        },
        {
          logo: 'rs-ridwan-meuraksa',
          name: 'RS Moh Ridwan Meuraksa',
          stat: '700+',
          statText: en ? 'instruments connected to MedQLab' : 'alat laboratorium terhubung ke MedQLab',
          text: en
            ? 'Instruments send their data straight into MedQLab, so staff work from one list instead of copying results by hand.'
            : 'Alat mengirim datanya langsung ke MedQLab, jadi petugas bekerja dari satu daftar tanpa menyalin hasil secara manual.',
          photo: photo('RS Moh Ridwan Meuraksa', 'RS_Moh_Ridwan_Meuraksa_-_panoramio.jpg', 'Akhmad Fauzi', 'CC BY 3.0'),
        },
      ].map((story) => ({ ...story, title: uses(story.name), link: storyLink, href: demo, external: true })),
    },
    about: {
      eyebrow: t.about.title,
      title: en ? 'Custom development and application integration' : 'Pengembangan khusus dan integrasi aplikasi',
      more: en ? 'Contact us' : 'Hubungi kami',
      stats: [
        {
          value: '90+',
          text: en ? 'Laboratories and hospitals use MedQLab' : 'Laboratorium dan rumah sakit menggunakan MedQLab',
        },
        { value: '20+', text: en ? 'Cities from Aceh to Sulawesi' : 'Kota dari Aceh hingga Sulawesi' },
        { value: '700+', text: en ? 'Lab instruments connected' : 'Alat laboratorium terhubung' },
      ],
      cards: [
        {
          label: t.about.values[0].name,
          text: t.about.values[0].text,
          extra: t.about.text[1],
          art: 'art-blue',
          photo: 'hospital-corridor',
        },
        {
          label: t.about.values[1].name,
          text: t.about.values[1].text,
          extra: `${t.about.values[2].name}: ${t.about.values[2].text}`,
          art: 'art',
          photo: 'sample-track',
        },
      ],
    },
    services: {
      title: t.services.title,
      tag: en ? 'Service' : 'Layanan',
      ask: en ? 'Ask on WhatsApp' : 'Tanya via WhatsApp',
      items: [
        {
          title: en ? 'Web development and design' : 'Pengembangan dan desain web',
          text: `${t.services.items[0].text} ${t.services.items[3].text}`,
          art: 'art',
          photo: 'code',
        },
        {
          title: en ? 'Android and iOS apps' : 'Aplikasi Android dan iOS',
          text: `${t.services.items[1].text} ${t.services.items[2].text}`,
          art: 'art-blue',
          photo: 'phone-app',
        },
        { title: t.services.items[4].name, text: t.services.items[4].text, art: 'art-green', photo: 'wireframes' },
        { title: t.services.items[5].name, text: t.services.items[5].text, art: 'art-light', photo: 'network' },
      ],
    },
    contact: {
      title: t.contact.title,
      whatsapp: t.ui.whatsapp,
      email: en ? 'Email us' : 'Kirim email',
    },
    faq: {
      title: en ? 'Get to know MedQAps' : 'Kenali MedQAps',
      expand: en ? 'Expand All' : 'Buka Semua',
      collapse: en ? 'Collapse All' : 'Tutup Semua',
      items: en
        ? [
            { q: 'What is MedQLab?', a: `${t.medqlab.title}. ${t.medqlab.text}` },
            {
              q: 'Can doctors see results on their phones?',
              a: `${t.medqlab.mobile.text} ${t.medqlab.mobile.roles.map((r) => `${r.name}: ${r.text}`).join(' ')}`,
            },
            { q: 'Does MedQLab connect to SATUSEHAT?', a: groups[2].items[1].text },
            { q: 'How do lab instruments send their data?', a: t.family.items[0].text ?? '' },
            { q: 'What else does MedQAps build?', a: t.services.text },
            {
              q: 'Where is your office?',
              a: `${COMPANY.address.join(', ')}. ${t.contact.hours}: ${t.contact.hoursValue}.`,
            },
            {
              q: 'How do I ask for a presentation?',
              a: `${t.contact.text} WhatsApp ${COMPANY.whatsappDisplay} or email ${COMPANY.email}.`,
            },
          ]
        : [
            { q: 'Apa itu MedQLab?', a: `${t.medqlab.title}. ${t.medqlab.text}` },
            {
              q: 'Bisakah dokter melihat hasil di ponsel?',
              a: `${t.medqlab.mobile.text} ${t.medqlab.mobile.roles.map((r) => `${r.name}: ${r.text}`).join(' ')}`,
            },
            { q: 'Apakah MedQLab terhubung ke SATUSEHAT?', a: groups[2].items[1].text },
            { q: 'Bagaimana alat laboratorium mengirim datanya?', a: t.family.items[0].text ?? '' },
            { q: 'Apa lagi yang dibuat MedQAps?', a: t.services.text },
            {
              q: 'Di mana kantor Anda?',
              a: `${COMPANY.address.join(', ')}. ${t.contact.hours}: ${t.contact.hoursValue}.`,
            },
            {
              q: 'Bagaimana cara meminta presentasi?',
              a: `${t.contact.text} WhatsApp ${COMPANY.whatsappDisplay} atau email ${COMPANY.email}.`,
            },
          ],
    },
  };
}
