# MedQAps website

The company site for PT. MedQAps Global Teknologi, covering its three products: MedQLab, MedQLink and MedQBlood. It is a static site in English and Indonesian, built with Astro and Tailwind CSS.

## Run it locally

Requires Node.js 22.22.3 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321 for English, or http://localhost:4321/id for Indonesian.

Pages: `/` (English), `/id` (Indonesian), `/developers`, `/hospital-leaders`, `/product/startups` (custom software) and `/product/medqlab`. Addresses come from the file names in `src/pages/`; if you rename one, update the list in `src/site/nav.ts` too.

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
