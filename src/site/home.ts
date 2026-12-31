import { COMPANY, CONTENT, whatsappUrl } from './content';
import type { Lang } from './content';
import { pagesFor } from './nav';
import { HERO, translator } from './translations';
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
  const tr = translator(lang);
  const PAGES = pagesFor(lang);
  /** Chinese uses full-width punctuation and no spaces between sentences. */
  const stop = lang === 'zh' ? '。' : '.';
  const colon = lang === 'zh' ? '：' : ': ';
  const sentences = (...parts: string[]) => parts.join(lang === 'zh' ? '' : ' ');
  const groups = t.medqlab.groups;

  const storyLink = tr('Ask for a MedQLab presentation', 'Minta presentasi MedQLab');
  const demo = whatsappUrl(
    tr('Hello MedQAps, I would like a MedQLab presentation.', 'Halo MedQAps, saya ingin presentasi MedQLab.')
  );
  const uses = (name: string) => tr('{name} uses MedQLab', '{name} menggunakan MedQLab', { name });
  /** Client photos come from Wikimedia Commons; each licence requires the author and licence to be shown. */
  const photo = (hospital: string, file: string, author: string, license: string) => {
    const [, type, version] = license.split(' ');
    return {
      alt: tr('Outside {name}', 'Tampak depan {name}', { name: hospital }),
      credit: tr('Photo: {name} (cropped)', 'Foto: {name} (dipotong)', { name: author }),
      source: `https://commons.wikimedia.org/wiki/File:${file}`,
      license,
      licenseUrl: `https://creativecommons.org/licenses/${type.toLowerCase()}/${version}/`,
    };
  };

  return {
    hero: {
      ...HERO[lang],
      text: t.hero.text,
      primary: t.ui.whatsapp,
      secondary: tr('Explore MedQLab', 'Jelajahi MedQLab'),
    },
    strip: tr('Trusted by labs and hospitals', 'Dipercaya lab dan rumah sakit'),
    pause: tr('Pause', 'Jeda'),
    platform: {
      eyebrow: tr('The MedQ product family', 'Keluarga produk MedQ'),
      title: tr('Software for every step of laboratory work', 'Software untuk setiap tahap kerja laboratorium'),
      featured: tr('All MedQ products', 'Semua produk MedQ'),
      tabs: [
        {
          tab: 'MedQLab',
          logo: 'medqlab',
          title: tr('The laboratory information system', 'Sistem informasi laboratorium'),
          text: t.medqlab.text,
          button: tr('Explore MedQLab', 'Jelajahi MedQLab'),
          href: PAGES.medqlab,
          image: 'worklist',
        },
        {
          tab: groups[0].title,
          title: groups[0].title,
          text: tr(
            'One list from sample to result. Barcodes track each specimen, and QC, instrument flags and earlier results are checked before release.',
            'Satu daftar dari sampel ke hasil. Barcode melacak setiap spesimen, dan QC, flag alat, serta hasil sebelumnya diperiksa sebelum rilis.'
          ),
          button: tr('See the modules', 'Lihat modul'),
          href: `${PAGES.medqlab}#modules`,
          image: 'worklist',
        },
        {
          tab: groups[1].title,
          title: groups[1].title,
          text: tr(
            'Microbiology with CLSI interpretation and WHONET reports, anatomical pathology with dictated reports, and blood bank records from donor to transfusion.',
            'Mikrobiologi dengan interpretasi CLSI dan laporan WHONET, patologi anatomi dengan laporan yang didiktekan, dan catatan bank darah dari donor hingga transfusi.'
          ),
          button: tr('See the modules', 'Lihat modul'),
          href: `${PAGES.medqlab}#modules`,
          image: 'laptop',
        },
        {
          tab: groups[2].title,
          title: groups[2].title,
          text: tr(
            'Queue kiosks, billing, reagent stock, dashboards and SATUSEHAT reporting. Approved results go out by email or WhatsApp.',
            'Kios antrean, billing, stok reagen, dashboard, dan pelaporan SATUSEHAT. Hasil yang disetujui dikirim lewat email atau WhatsApp.'
          ),
          button: tr('See the modules', 'Lihat modul'),
          href: `${PAGES.medqlab}#modules`,
          image: 'worklist',
        },
        {
          tab: tr('Mobile apps', 'Aplikasi mobile'),
          title: t.medqlab.mobile.title,
          text: t.medqlab.mobile.text,
          button: tr('See the apps', 'Lihat aplikasinya'),
          href: `${PAGES.medqlab}#mobile`,
          image: 'mobile',
        },
        {
          tab: tr('Instrument integration', 'Integrasi alat'),
          title: tr('Instrument data that keeps flowing', 'Data alat yang terus mengalir'),
          text: t.family.items[0].text ?? '',
          button: tr('Explore MedQLink', 'Jelajahi MedQLink'),
          href: PAGES.medqlink,
          image: 'laptop',
        },
        {
          tab: tr('Custom software', 'Software khusus'),
          title: t.services.title,
          text: t.services.text,
          button: tr('See our services', 'Lihat layanan kami'),
          href: PAGES.startups,
          image: 'art',
        },
      ],
      products: [
        { logo: 'medqlab', name: 'MedQLab', text: t.medqlab.title + stop, href: PAGES.medqlab, external: false },
        ...t.family.items.map((p) => ({
          logo: p.logo,
          name: p.name,
          text: p.text ?? tr('Ask us about {name}.', 'Tanyakan tentang {name}.', { name: p.name }),
          href: PAGES[p.logo],
          external: false,
        })),
      ],
    },
    impact: {
      eyebrow: tr('Proven in the lab', 'Terbukti di laboratorium'),
      title: t.clients.title,
      more: tr('See all our clients', 'Lihat semua klien kami'),
      stories: [
        {
          logo: 'rscm',
          name: 'RS Cipto Mangunkusumo',
          stat: '90+',
          statText: tr(
            'clients use MedQLab across Indonesia and Malaysia',
            'klien menggunakan MedQLab di Indonesia dan Malaysia'
          ),
          text: t.clients.text,
          photo: photo('RS Cipto Mangunkusumo', 'Ciptomangun-hospital.jpg', 'Rochelimit', 'CC BY-SA 3.0'),
        },
        {
          logo: 'rsud-jusuf-sk',
          name: 'RSUD dr. H. Jusuf SK',
          stat: '3',
          statText: tr('mobile apps: doctors, analysts and patients', 'aplikasi mobile: dokter, analis, dan pasien'),
          text: t.medqlab.mobile.text,
          photo: photo('RSUD dr. H. Jusuf SK', 'RSUD_Tarakan.JPG', 'Ezagren', 'CC BY-SA 4.0'),
        },
        {
          logo: 'rsud-margono-soekarjo',
          name: 'RSUD Prof. Dr. Margono Soekarjo',
          stat: tr('5M+', '5M+'),
          statText: tr('patients with results in MedQLab', 'pasien dengan hasil di MedQLab'),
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
          stat: '200+',
          statText: tr('device types MedQLab can connect to', 'jenis alat yang dapat terhubung ke MedQLab'),
          text: tr(
            'The worklist, quality control, billing and SATUSEHAT reporting all work from the same patient and sample records.',
            'Worklist, kontrol mutu, billing, dan pelaporan SATUSEHAT memakai data pasien dan sampel yang sama.'
          ),
          photo: photo('RS Pelabuhan Jakarta', 'RS_Pelabuhan_Jakarta_-_panoramio.jpg', 'Akhmad Fauzi', 'CC BY 3.0'),
        },
        {
          logo: 'rsud-puruk-cahu',
          name: 'RSUD Puruk Cahu',
          stat: '20+',
          statText: tr('cities with a MedQLab laboratory', 'kota dengan laboratorium MedQLab'),
          text: tr(
            'From Aceh to Sulawesi, laboratories in more than twenty cities follow their samples in MedQLab.',
            'Dari Aceh hingga Sulawesi, laboratorium di lebih dari dua puluh kota memantau sampelnya di MedQLab.'
          ),
          photo: photo('RSUD Puruk Cahu', 'RSUD_Puruk_Cahu.jpg', 'Ezagren', 'CC BY-SA 3.0'),
        },
        {
          logo: 'rs-ridwan-meuraksa',
          name: 'RS Moh Ridwan Meuraksa',
          stat: '700+',
          statText: tr('instruments connected to MedQLab', 'alat laboratorium terhubung ke MedQLab'),
          text: tr(
            'Instruments send their data straight into MedQLab, so staff work from one list instead of copying results by hand.',
            'Alat mengirim datanya langsung ke MedQLab, jadi petugas bekerja dari satu daftar tanpa menyalin hasil secara manual.'
          ),
          photo: photo('RS Moh Ridwan Meuraksa', 'RS_Moh_Ridwan_Meuraksa_-_panoramio.jpg', 'Akhmad Fauzi', 'CC BY 3.0'),
        },
      ].map((story) => ({ ...story, title: uses(story.name), link: storyLink, href: demo, external: true })),
    },
    about: {
      eyebrow: t.about.title,
      title: tr('Custom development and application integration', 'Pengembangan khusus dan integrasi aplikasi'),
      more: tr('Contact us', 'Hubungi kami'),
      stats: [
        {
          value: '90+',
          text: tr('Laboratories and hospitals use MedQLab', 'Laboratorium dan rumah sakit menggunakan MedQLab'),
        },
        { value: '20+', text: tr('Cities from Aceh to Sulawesi', 'Kota dari Aceh hingga Sulawesi') },
        { value: '700+', text: tr('Lab instruments connected', 'Alat laboratorium terhubung') },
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
          extra: `${t.about.values[2].name}${colon}${t.about.values[2].text}`,
          art: 'art',
          photo: 'sample-track',
        },
      ],
    },
    services: {
      title: t.services.title,
      tag: tr('Service', 'Layanan'),
      ask: tr('Ask on WhatsApp', 'Tanya via WhatsApp'),
      items: [
        {
          title: tr('Web development and design', 'Pengembangan dan desain web'),
          text: sentences(t.services.items[0].text, t.services.items[3].text),
          art: 'art',
          photo: 'code',
        },
        {
          title: tr('Android and iOS apps', 'Aplikasi Android dan iOS'),
          text: sentences(t.services.items[1].text, t.services.items[2].text),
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
      email: tr('Email us', 'Kirim email'),
    },
    faq: {
      title: tr('Get to know MedQAps', 'Kenali MedQAps'),
      expand: tr('Expand All', 'Buka Semua'),
      collapse: tr('Collapse All', 'Tutup Semua'),
      items: [
        { q: tr('What is MedQLab?', 'Apa itu MedQLab?'), a: sentences(`${t.medqlab.title}${stop}`, t.medqlab.text) },
        {
          q: tr('Can doctors see results on their phones?', 'Bisakah dokter melihat hasil di ponsel?'),
          a: sentences(t.medqlab.mobile.text, ...t.medqlab.mobile.roles.map((r) => `${r.name}${colon}${r.text}`)),
        },
        {
          q: tr('Which systems does MedQLab connect to?', 'MedQLab terhubung ke sistem apa saja?'),
          a: t.medqlab.integrations,
        },
        {
          q: tr('Can MedQLab run on our own servers?', 'Bisakah MedQLab berjalan di server kami sendiri?'),
          a: t.medqlab.hosting,
        },
        {
          q: tr('What support do we get after go-live?', 'Dukungan apa yang kami dapat setelah go-live?'),
          a: t.medqlab.support,
        },
        {
          q: tr('How do lab instruments send their data?', 'Bagaimana alat laboratorium mengirim datanya?'),
          a: t.family.items[0].text ?? '',
        },
        { q: tr('What else does MedQAps build?', 'Apa lagi yang dibuat MedQAps?'), a: t.services.text },
        {
          q: tr('Where is your office?', 'Di mana kantor Anda?'),
          a: sentences(
            `${COMPANY.address.join(', ')}${stop}`,
            `${t.contact.hours}${colon}${t.contact.hoursValue}${stop}`
          ),
        },
        {
          q: tr('How do I ask for a presentation?', 'Bagaimana cara meminta presentasi?'),
          a: sentences(
            t.contact.text,
            tr('WhatsApp {phone} or email {email}.', 'WhatsApp {phone} atau email {email}.', {
              phone: COMPANY.whatsappDisplay,
              email: COMPANY.email,
            })
          ),
        },
      ],
    },
  };
}
