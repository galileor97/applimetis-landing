# MedQAps website

The company site for PT. MedQAps Global Teknologi, covering its three products: MedQLab, MedQLink and MedQBlood. It is a static site in English, Indonesian, Vietnamese and Simplified Chinese, built with Astro and Tailwind CSS.

## Run it locally

Requires Node.js 22.22.3 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321 for English, or add `/id` (Indonesian), `/vi` (Vietnamese) or `/zh` (Chinese).

Every page exists in all four languages. English has no prefix; the others start with `/id`, `/vi` or `/zh`, for example `/product/medqlab` and `/vi/product/medqlab`. The language menu keeps visitors on the page they are reading.

The "page not found" page is translated too: `src/pages/404.astro` for English and `src/pages/[lang]/404.astro` for the others.

Pages: the home page, `/developers`, `/hospital-leaders`, `/product/startups` (custom software), `/product/medqlab`, `/product/medqlink`, `/product/medqblood`, and the pages about parts of MedQLab: `/product/clinical-pathology`, `/product/microbiology`, `/product/anatomical-pathology` and `/product/lab-operations`. Apart from the home page, each is one file in `src/pages/[...lang]/` that serves all languages; if you rename one, update the list in `src/site/nav.ts` too.

## Build it

```bash
npm run build
npm run preview
```

The finished site is written to `dist/` as plain static files, and `npm run preview` serves that folder locally. Opening `dist/index.html` straight from the disk will not work properly, because pages load their styles and scripts from `/_astro/`.

## Edit it

- **Text, contact details and client list:** `src/site/content.ts`. Change both the `en` and `id` versions of any text.
- **Page layout:** `src/components/site/`
- **Images:** `src/assets/images/`
- **Colours and fonts:** `src/components/CustomStyles.astro`
- **Site name, address and search settings:** `src/config.yaml`

Before pushing, run `npm run check` (types, lint and formatting). `npm run fix` corrects most lint and formatting problems.

## Credits

Built on the [AstroWind](https://github.com/arthelokyo/astrowind) template, used under the MIT license in [LICENSE.md](./LICENSE.md).

## Languages

English and Indonesian text is in `src/site/content.ts`, `home.ts` and `nav.ts`. Vietnamese and Chinese are in `content.vi.ts`, `content.zh.ts` and `translations.ts`. `translations.ts` is keyed by the English text: if you change an English phrase in `home.ts` or `nav.ts`, change its key there too, or the build stops and names the missing phrase.

The other pages keep their English text in the page file. Their translations are in `src/site/pageText/`: `modules.ts` for MedQLink, MedQBlood and the MedQLab module pages, `pages.ts` for the rest. Each line is the English text followed by Indonesian, Vietnamese and Chinese. The same rule applies: change the English in both places.
