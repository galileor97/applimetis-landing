import { COMPANY, languageOf, whatsappUrl } from './content';
import type { Lang } from './content';
import { translator } from './translations';

/** Page addresses in English. The files are in src/pages/[...lang]. */
const PATHS = {
  developers: '/developers',
  leaders: '/hospital-leaders',
  startups: '/product/startups',
  medqlab: '/product/medqlab',
  clinical: '/product/clinical-pathology',
  microbiology: '/product/microbiology',
  anatomical: '/product/anatomical-pathology',
  operations: '/product/lab-operations',
  medqlink: '/product/medqlink',
  medqblood: '/product/medqblood',
};

/** Page addresses in one language: English has no prefix, the others start with /id, /vi or /zh. */
export const pagesFor = (lang: Lang) => {
  const prefix = lang === 'en' ? '' : languageOf(lang).path;
  return Object.fromEntries(Object.entries(PATHS).map(([key, path]) => [key, prefix + path])) as typeof PATHS;
};

/** The same page in another language, or that language's home page when there is no such page. */
export const samePageIn = (lang: Lang, pathname: string) => {
  const path = pathname.replace(/\/$/, '').replace(/^\/(id|vi|zh)(?=\/|$)/, '');
  const known = Object.values(PATHS).includes(path);
  return known ? (lang === 'en' ? '' : languageOf(lang).path) + path : languageOf(lang).path;
};

export interface MenuItem {
  text: string;
  href: string;
  desc?: string;
  external?: boolean;
}
export interface MenuGroup {
  title: string;
  /** Number of item columns inside the group (1 or 2). */
  cols?: 1 | 2;
  /** Width share of the panel, in twelfths. */
  span: number;
  items: MenuItem[];
}
export interface Menu {
  text: string;
  groups: MenuGroup[];
}

export interface SiteNav {
  menus: Menu[];
  ui: {
    contact: string;
    email: string;
    cta: string;
    ready: string;
    demo: string;
    language: string;
    openMenu: string;
    closeMenu: string;
    home: string;
    chatHref: string;
  };
  footer: {
    products: string;
    rights: string;
    hours: string;
  };
}

const home = (lang: Lang) => languageOf(lang).path;
const anchor = (lang: Lang, id: string) => `${home(lang)}#${id}`;

export function getNav(lang: Lang): SiteNav {
  const tr = translator(lang);
  const PAGES = pagesFor(lang);
  const chat = whatsappUrl(
    tr(
      'Hello MedQAps, I would like to know more about your products and services.',
      'Halo MedQAps, saya ingin mengetahui lebih lanjut tentang produk dan layanan Anda.'
    )
  );
  const demo = whatsappUrl(
    tr('Hello MedQAps, I would like a MedQLab presentation.', 'Halo MedQAps, saya ingin presentasi MedQLab.')
  );

  return {
    ui: {
      contact: tr('Contact Us', 'Kontak'),
      email: 'Email',
      cta: tr('Chat on WhatsApp', 'Chat via WhatsApp'),
      ready: tr('Ready to get started?', 'Siap memulai?'),
      demo: tr('Ask for a MedQLab demo', 'Minta demo MedQLab'),
      language: tr('Switch language. Current Language - English', 'Switch language. Current Language - Indonesia'),
      openMenu: tr('Open menu', 'Buka menu'),
      closeMenu: tr('Close menu', 'Tutup menu'),
      home: tr('MedQAps home', 'Beranda MedQAps'),
      chatHref: chat,
    },
    footer: {
      products: tr(
        'MedQLab, MedQLink and MedQBlood are products of MedQAps.',
        'MedQLab, MedQLink, dan MedQBlood adalah produk MedQAps.'
      ),
      rights: tr('All rights reserved.', 'Hak cipta dilindungi.'),
      hours: tr('Monday to Friday, 08:00 to 17:00', 'Senin sampai Jumat, 08.00 sampai 17.00'),
    },
    menus: [
      {
        text: tr('Why MedQAps', 'Mengapa MedQAps'),
        groups: [
          {
            title: tr('Discover', 'Jelajahi'),
            span: 3,
            items: [
              { text: tr('For Developers', 'Untuk Developer'), href: PAGES.developers },
              { text: tr('For Hospital Leaders', 'Untuk Pimpinan RS'), href: PAGES.leaders },
              { text: tr('For Startups', 'Untuk Startup'), href: PAGES.startups },
              { text: tr('MedQLab Platform', 'Platform MedQLab'), href: PAGES.medqlab },
            ],
          },
          {
            title: tr('Customers', 'Pelanggan'),
            span: 3,
            items: [{ text: tr('Our Clients', 'Klien Kami'), href: anchor(lang, 'clients') }],
          },
          {
            title: tr('Company', 'Perusahaan'),
            span: 6,
            cols: 2,
            items: [
              {
                text: tr('About MedQAps', 'Tentang MedQAps'),
                desc: tr('The software company behind MedQ', 'Perusahaan software di balik MedQ'),
                href: anchor(lang, 'about'),
              },
              {
                text: tr('Custom Software', 'Software Khusus'),
                desc: tr('Web, mobile and integration projects', 'Proyek web, mobile, dan integrasi'),
                href: anchor(lang, 'services'),
              },
              {
                text: tr('Vision and Mission', 'Visi dan Misi'),
                desc: tr('What we work towards', 'Tujuan kami'),
                href: anchor(lang, 'about'),
              },
              {
                text: tr('Contact', 'Kontak'),
                desc: tr('WhatsApp, email and our office', 'WhatsApp, email, dan kantor kami'),
                href: anchor(lang, 'contact'),
              },
            ],
          },
        ],
      },
      {
        text: tr('Product', 'Produk'),
        groups: [
          {
            title: 'MedQLab',
            span: 6,
            cols: 2,
            items: [
              {
                text: tr('Platform Overview', 'Ringkasan Platform'),
                desc: tr('Laboratory information system', 'Sistem informasi laboratorium'),
                href: PAGES.medqlab,
              },
              {
                text: tr('Worklist', 'Worklist'),
                desc: tr('One list from sample to result', 'Satu daftar dari sampel ke hasil'),
                href: `${PAGES.clinical}#process`,
              },
              {
                text: tr('Quality Control', 'Quality Control'),
                desc: tr('Westgard Rules and Six Sigma', 'Westgard Rules dan Six Sigma'),
                href: `${PAGES.clinical}#features`,
              },
              {
                text: tr('Microbiology', 'Mikrobiologi'),
                desc: tr('Electronic worksheets and approval', 'Lembar kerja elektronik dan persetujuan'),
                href: PAGES.microbiology,
              },
              {
                text: tr('Anatomical Pathology', 'Patologi Anatomi'),
                desc: tr('Detailed reports and turnaround times', 'Laporan rinci dan waktu penyelesaian'),
                href: PAGES.anatomical,
              },
              {
                text: tr('Blood Bank', 'Bank Darah'),
                desc: tr('For UTDRS and BDRS units', 'Untuk UTDRS dan BDRS'),
                href: PAGES.medqblood,
              },
              {
                text: tr('Billing', 'Billing'),
                desc: tr('Cash, card, insurance and QRIS', 'Tunai, kartu, asuransi, dan QRIS'),
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: 'LOINC & SATUSEHAT',
                desc: tr('Results sent to the Ministry of Health', 'Hasil dikirim ke Kementerian Kesehatan'),
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: tr('Inventory', 'Inventaris'),
                desc: tr('Reagents, purchasing and maintenance', 'Reagen, pembelian, dan pemeliharaan'),
                href: `${PAGES.operations}#features`,
              },
              {
                text: tr('Dashboards and Reports', 'Dashboard dan Laporan'),
                desc: tr('Volumes, turnaround and instrument use', 'Jumlah tes, waktu, dan penggunaan alat'),
                href: `${PAGES.operations}#features`,
              },
              {
                text: tr('Queue and Kiosk', 'Antrean dan Kios'),
                desc: tr('Self-service check-in for patients', 'Check-in mandiri untuk pasien'),
                href: `${PAGES.operations}#features`,
              },
              {
                text: tr('Mobile Apps', 'Aplikasi Mobile'),
                desc: tr('For doctors, analysts and patients', 'Untuk dokter, analis, dan pasien'),
                href: `${PAGES.medqlab}#mobile`,
              },
            ],
          },
          {
            title: tr('MedQ Family', 'Keluarga MedQ'),
            span: 3,
            items: [
              {
                text: 'MedQLink',
                desc: tr('Instrument data into the lab system', 'Data alat ke sistem laboratorium'),
                href: PAGES.medqlink,
              },
              {
                text: 'MedQBlood',
                desc: tr('Blood bank software', 'Software bank darah'),
                href: PAGES.medqblood,
              },
            ],
          },
          {
            title: tr('Learn More', 'Selengkapnya'),
            span: 3,
            items: [
              {
                text: tr('Security and Compliance', 'Keamanan dan Kepatuhan'),
                desc: tr('ISO 27001 and laboratory rules', 'ISO 27001 dan aturan laboratorium'),
                href: `${PAGES.medqlab}#security`,
              },
              {
                text: 'medqlab.id',
                desc: tr('The MedQLab website', 'Situs web MedQLab'),
                href: 'https://medqlab.id/',
                external: true,
              },
              {
                text: tr('MedQLab Brochure', 'Brosur MedQLab'),
                desc: tr('Every module on a few pages', 'Semua modul dalam beberapa halaman'),
                href: COMPANY.brochureUrl,
                external: true,
              },
            ],
          },
        ],
      },
      {
        text: tr('Solutions', 'Solusi'),
        groups: [
          {
            title: tr('For Labs and Hospitals', 'Untuk Lab dan RS'),
            span: 6,
            cols: 2,
            items: [
              {
                text: tr('Hospital Laboratories', 'Laboratorium Rumah Sakit'),
                desc: tr('Public, regional and university hospitals', 'RS umum, daerah, dan universitas'),
                href: PAGES.leaders,
              },
              {
                text: tr('Clinical Laboratories', 'Laboratorium Klinik'),
                desc: tr('Private labs and clinics', 'Lab swasta dan klinik'),
                href: PAGES.medqlab,
              },
              {
                text: tr('Blood Banks', 'Bank Darah'),
                desc: tr('Donors, stock and compatibility checks', 'Donor, stok, dan uji kecocokan'),
                href: PAGES.medqblood,
              },
              {
                text: tr('Instrument Integration', 'Integrasi Alat'),
                desc: tr('MedQLink and instrument interfaces', 'MedQLink dan antarmuka alat'),
                href: PAGES.medqlink,
              },
              {
                text: 'SATUSEHAT',
                desc: tr('Reporting to the national platform', 'Pelaporan ke platform nasional'),
                href: `${PAGES.medqlab}#modules`,
              },
            ],
          },
          {
            title: tr('Custom Software', 'Software Khusus'),
            span: 6,
            cols: 2,
            items: [
              { text: tr('Web Development', 'Pengembangan Web'), href: `${PAGES.startups}#services` },
              { text: tr('Android Development', 'Pengembangan Android'), href: `${PAGES.startups}#services` },
              { text: tr('iOS Development', 'Pengembangan iOS'), href: `${PAGES.startups}#services` },
              { text: tr('Web Design', 'Desain Web'), href: `${PAGES.startups}#services` },
              { text: tr('IT Consulting', 'Konsultasi IT'), href: `${PAGES.startups}#services` },
              { text: tr('Hardware Development', 'Pengembangan Hardware'), href: `${PAGES.startups}#services` },
            ],
          },
        ],
      },
      {
        text: tr('Resources', 'Sumber'),
        groups: [
          {
            title: tr('Learn', 'Pelajari'),
            span: 4,
            items: [
              {
                text: tr('MedQLab Brochure', 'Brosur MedQLab'),
                desc: tr('Modules, apps and integrations', 'Modul, aplikasi, dan integrasi'),
                href: COMPANY.brochureUrl,
                external: true,
              },
              {
                text: 'medqlab.id',
                desc: tr('Product news and details', 'Berita dan detail produk'),
                href: 'https://medqlab.id/',
                external: true,
              },
            ],
          },
          {
            title: tr('Support', 'Bantuan'),
            span: 4,
            items: [
              { text: 'WhatsApp', desc: COMPANY.whatsappDisplay, href: chat, external: true },
              { text: 'Email', desc: COMPANY.email, href: `mailto:${COMPANY.email}` },
              {
                text: tr('Our Office', 'Kantor Kami'),
                desc: 'Tangerang, Banten',
                href: COMPANY.mapUrl,
                external: true,
              },
            ],
          },
          {
            title: tr('Questions', 'Pertanyaan'),
            span: 4,
            items: [
              {
                text: tr('Frequently Asked Questions', 'Pertanyaan Umum'),
                desc: tr('MedQLab, services and support', 'MedQLab, layanan, dan bantuan'),
                href: anchor(lang, 'faq'),
              },
            ],
          },
        ],
      },
      {
        text: tr('About', 'Tentang'),
        groups: [
          {
            title: tr('Company', 'Perusahaan'),
            span: 4,
            items: [
              { text: tr('Who We Are', 'Siapa Kami'), href: anchor(lang, 'about') },
              { text: tr('Vision and Mission', 'Visi dan Misi'), href: anchor(lang, 'about') },
              { text: tr('Contact Us', 'Hubungi Kami'), href: anchor(lang, 'contact') },
            ],
          },
          {
            title: tr('Office', 'Kantor'),
            span: 4,
            items: [{ text: COMPANY.address[0], href: COMPANY.mapUrl, external: true, desc: COMPANY.address[1] }],
          },
          {
            title: tr('Get in Touch', 'Hubungi'),
            span: 4,
            items: [
              { text: tr('Ask for a demo', 'Minta demo'), href: demo, external: true },
              { text: COMPANY.email, href: `mailto:${COMPANY.email}` },
            ],
          },
        ],
      },
    ],
  };
}

export const homeHref = home;
export const anchorHref = anchor;
export const demoUrl = (lang: Lang) =>
  whatsappUrl(
    translator(lang)(
      'Hello MedQAps, I would like a MedQLab presentation.',
      'Halo MedQAps, saya ingin presentasi MedQLab.'
    )
  );
