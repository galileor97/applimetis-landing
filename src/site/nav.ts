import { COMPANY, whatsappUrl } from './content';
import type { Lang } from './content';

/** Page addresses. The four audience pages keep the addresses of the layout they follow. */
export const PAGES = {
  developers: '/developers',
  leaders: '/hospital-leaders',
  startups: '/product/startups',
  medqlab: '/product/medqlab',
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
    language: string;
    rights: string;
    hours: string;
  };
}

const home = (lang: Lang) => (lang === 'id' ? '/id' : '/');
const anchor = (lang: Lang, id: string) => `${lang === 'id' ? '/id' : '/'}#${id}`;

export function getNav(lang: Lang): SiteNav {
  const en = lang === 'en';
  const chat = whatsappUrl(
    en
      ? 'Hello MedQAps, I would like to know more about your products and services.'
      : 'Halo MedQAps, saya ingin mengetahui lebih lanjut tentang produk dan layanan Anda.'
  );
  const demo = whatsappUrl(
    en
      ? 'Hello MedQAps, I would like a MedQLab presentation.'
      : 'Halo MedQAps, saya ingin presentasi MedQLab.'
  );

  return {
    ui: {
      contact: en ? 'Contact Us' : 'Kontak',
      email: 'Email',
      cta: en ? 'Chat on WhatsApp' : 'Chat via WhatsApp',
      ready: en ? 'Ready to get started?' : 'Siap memulai?',
      demo: en ? 'Ask for a MedQLab demo' : 'Minta demo MedQLab',
      language: en ? 'Switch language. Current Language - English' : 'Switch language. Current Language - Indonesia',
      openMenu: en ? 'Open menu' : 'Buka menu',
      closeMenu: en ? 'Close menu' : 'Tutup menu',
      home: en ? 'MedQAps home' : 'Beranda MedQAps',
      chatHref: chat,
    },
    footer: {
      language: en ? 'Baca dalam Bahasa Indonesia' : 'Read in English',
      rights: en ? 'All rights reserved.' : 'Hak cipta dilindungi.',
      hours: en ? 'Monday to Friday, 08:00 to 17:00' : 'Senin sampai Jumat, 08.00 sampai 17.00',
    },
    menus: [
      {
        text: en ? 'Why MedQAps' : 'Mengapa MedQAps',
        groups: [
          {
            title: en ? 'Discover' : 'Jelajahi',
            span: 3,
            items: [
              { text: en ? 'For Developers' : 'Untuk Developer', href: PAGES.developers },
              { text: en ? 'For Hospital Leaders' : 'Untuk Pimpinan RS', href: PAGES.leaders },
              { text: en ? 'For Startups' : 'Untuk Startup', href: PAGES.startups },
              { text: en ? 'MedQLab Platform' : 'Platform MedQLab', href: PAGES.medqlab },
            ],
          },
          {
            title: en ? 'Customers' : 'Pelanggan',
            span: 3,
            items: [{ text: en ? 'Our Clients' : 'Klien Kami', href: anchor(lang, 'clients') }],
          },
          {
            title: en ? 'Company' : 'Perusahaan',
            span: 6,
            cols: 2,
            items: [
              {
                text: en ? 'About MedQAps' : 'Tentang MedQAps',
                desc: en ? 'The software company behind MedQ' : 'Perusahaan software di balik MedQ',
                href: anchor(lang, 'about'),
              },
              {
                text: en ? 'Custom Software' : 'Software Khusus',
                desc: en ? 'Web, mobile and integration projects' : 'Proyek web, mobile, dan integrasi',
                href: anchor(lang, 'services'),
              },
              {
                text: en ? 'Vision and Mission' : 'Visi dan Misi',
                desc: en ? 'What we work towards' : 'Tujuan kami',
                href: anchor(lang, 'about'),
              },
              {
                text: en ? 'Contact' : 'Kontak',
                desc: en ? 'WhatsApp, email and our office' : 'WhatsApp, email, dan kantor kami',
                href: anchor(lang, 'contact'),
              },
            ],
          },
        ],
      },
      {
        text: en ? 'Product' : 'Produk',
        groups: [
          {
            title: 'MedQLab',
            span: 6,
            cols: 2,
            items: [
              {
                text: en ? 'Platform Overview' : 'Ringkasan Platform',
                desc: en ? 'Laboratory information system' : 'Sistem informasi laboratorium',
                href: PAGES.medqlab,
              },
              {
                text: 'Worklist',
                desc: en ? 'One list from sample to result' : 'Satu daftar dari sampel ke hasil',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: 'Quality Control',
                desc: en ? 'Westgard Rules and Six Sigma' : 'Westgard Rules dan Six Sigma',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: en ? 'Microbiology' : 'Mikrobiologi',
                desc: en ? 'Electronic worksheets and approval' : 'Lembar kerja elektronik dan persetujuan',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: en ? 'Anatomical Pathology' : 'Patologi Anatomi',
                desc: en ? 'Detailed reports and turnaround times' : 'Laporan rinci dan waktu penyelesaian',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: en ? 'Blood Bank' : 'Bank Darah',
                desc: en ? 'For UTDRS and BDRS units' : 'Untuk UTDRS dan BDRS',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: 'Billing',
                desc: en ? 'Cash, card, insurance and QRIS' : 'Tunai, kartu, asuransi, dan QRIS',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: 'LOINC & SATUSEHAT',
                desc: en ? 'Results sent to the Ministry of Health' : 'Hasil dikirim ke Kementerian Kesehatan',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: en ? 'Mobile Apps' : 'Aplikasi Mobile',
                desc: en ? 'For doctors, analysts and patients' : 'Untuk dokter, analis, dan pasien',
                href: `${PAGES.medqlab}#mobile`,
              },
            ],
          },
          {
            title: en ? 'MedQ Family' : 'Keluarga MedQ',
            span: 3,
            items: [
              {
                text: 'MedQCare',
                desc: en ? 'Digital health for primary care' : 'Kesehatan digital layanan primer',
                href: 'https://medqcare.id/',
                external: true,
              },
              {
                text: 'MedQLink',
                desc: en ? 'Instrument data into the lab system' : 'Data alat ke sistem laboratorium',
                href: PAGES.developers,
              },
              {
                text: 'MedQC',
                desc: en ? 'Quality control for clinical labs' : 'Quality control laboratorium klinik',
                href: anchor(lang, 'products'),
              },
              { text: 'MedQLife', href: anchor(lang, 'products') },
              { text: 'MedQV', href: anchor(lang, 'products') },
            ],
          },
          {
            title: en ? 'Learn More' : 'Selengkapnya',
            span: 3,
            items: [
              {
                text: 'medqlab.id',
                desc: en ? 'The MedQLab website' : 'Situs web MedQLab',
                href: 'https://medqlab.id/',
                external: true,
              },
              {
                text: en ? 'MedQLab Brochure' : 'Brosur MedQLab',
                desc: en ? 'Every module on a few pages' : 'Semua modul dalam beberapa halaman',
                href: COMPANY.brochureUrl,
                external: true,
              },
            ],
          },
        ],
      },
      {
        text: en ? 'Solutions' : 'Solusi',
        groups: [
          {
            title: en ? 'For Labs and Hospitals' : 'Untuk Lab dan RS',
            span: 6,
            cols: 2,
            items: [
              {
                text: en ? 'Hospital Laboratories' : 'Laboratorium Rumah Sakit',
                desc: en ? 'Public, regional and university hospitals' : 'RS umum, daerah, dan universitas',
                href: PAGES.leaders,
              },
              {
                text: en ? 'Clinical Laboratories' : 'Laboratorium Klinik',
                desc: en ? 'Private labs and clinics' : 'Lab swasta dan klinik',
                href: PAGES.medqlab,
              },
              {
                text: en ? 'Blood Banks' : 'Bank Darah',
                desc: en ? 'Donors, stock and compatibility checks' : 'Donor, stok, dan uji kecocokan',
                href: `${PAGES.medqlab}#modules`,
              },
              {
                text: en ? 'Instrument Integration' : 'Integrasi Alat',
                desc: en ? 'MedQLink and instrument interfaces' : 'MedQLink dan antarmuka alat',
                href: PAGES.developers,
              },
              {
                text: en ? 'Primary Care' : 'Layanan Primer',
                desc: en ? 'MedQCare for clinics and companies' : 'MedQCare untuk klinik dan perusahaan',
                href: 'https://medqcare.id/',
                external: true,
              },
              {
                text: 'SATUSEHAT',
                desc: en ? 'Reporting to the national platform' : 'Pelaporan ke platform nasional',
                href: `${PAGES.medqlab}#modules`,
              },
            ],
          },
          {
            title: en ? 'Custom Software' : 'Software Khusus',
            span: 6,
            cols: 2,
            items: [
              { text: en ? 'Web Development' : 'Pengembangan Web', href: `${PAGES.startups}#services` },
              { text: en ? 'Android Development' : 'Pengembangan Android', href: `${PAGES.startups}#services` },
              { text: en ? 'iOS Development' : 'Pengembangan iOS', href: `${PAGES.startups}#services` },
              { text: en ? 'Web Design' : 'Desain Web', href: `${PAGES.startups}#services` },
              { text: en ? 'IT Consulting' : 'Konsultasi IT', href: `${PAGES.startups}#services` },
              { text: en ? 'Hardware Development' : 'Pengembangan Hardware', href: `${PAGES.startups}#services` },
            ],
          },
        ],
      },
      {
        text: en ? 'Resources' : 'Sumber',
        groups: [
          {
            title: en ? 'Learn' : 'Pelajari',
            span: 4,
            items: [
              {
                text: en ? 'MedQLab Brochure' : 'Brosur MedQLab',
                desc: en ? 'Modules, apps and integrations' : 'Modul, aplikasi, dan integrasi',
                href: COMPANY.brochureUrl,
                external: true,
              },
              {
                text: 'medqlab.id',
                desc: en ? 'Product news and details' : 'Berita dan detail produk',
                href: 'https://medqlab.id/',
                external: true,
              },
              {
                text: 'medqcare.id',
                desc: en ? 'The MedQCare platform' : 'Platform MedQCare',
                href: 'https://medqcare.id/',
                external: true,
              },
            ],
          },
          {
            title: en ? 'Support' : 'Bantuan',
            span: 4,
            items: [
              { text: 'WhatsApp', desc: COMPANY.whatsappDisplay, href: chat, external: true },
              { text: 'Email', desc: COMPANY.email, href: `mailto:${COMPANY.email}` },
              {
                text: en ? 'Our Office' : 'Kantor Kami',
                desc: 'Tangerang, Banten',
                href: COMPANY.mapUrl,
                external: true,
              },
            ],
          },
          {
            title: en ? 'Questions' : 'Pertanyaan',
            span: 4,
            items: [
              {
                text: en ? 'Frequently Asked Questions' : 'Pertanyaan Umum',
                desc: en ? 'MedQLab, services and support' : 'MedQLab, layanan, dan bantuan',
                href: anchor(lang, 'faq'),
              },
            ],
          },
        ],
      },
      {
        text: en ? 'About' : 'Tentang',
        groups: [
          {
            title: en ? 'Company' : 'Perusahaan',
            span: 4,
            items: [
              { text: en ? 'Who We Are' : 'Siapa Kami', href: anchor(lang, 'about') },
              { text: en ? 'Vision and Mission' : 'Visi dan Misi', href: anchor(lang, 'about') },
              { text: en ? 'Contact Us' : 'Hubungi Kami', href: anchor(lang, 'contact') },
            ],
          },
          {
            title: en ? 'Office' : 'Kantor',
            span: 4,
            items: [
              { text: COMPANY.address[0], href: COMPANY.mapUrl, external: true, desc: COMPANY.address[1] },
            ],
          },
          {
            title: en ? 'Get in Touch' : 'Hubungi',
            span: 4,
            items: [
              { text: en ? 'Ask for a demo' : 'Minta demo', href: demo, external: true },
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
    lang === 'en'
      ? 'Hello MedQAps, I would like a MedQLab presentation.'
      : 'Halo MedQAps, saya ingin presentasi MedQLab.'
  );
