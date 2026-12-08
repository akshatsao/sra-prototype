https://sra-house.vercel.app
# SRA Gifts & Awards

A single-page catalogue and quotation site for SRA Gifts & Awards. It is built with React, TypeScript, Vite and Tailwind CSS.

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run build
npm run lint
npm run typecheck
npm test
npm run knip
```

## Site content and enquiries

Edit branding, contact information, collections, featured products and page copy in `src/config/site.ts`. Quote requests are formatted in the browser and opened as a prefilled WhatsApp click-to-chat link. The recipient number is a candidate and must be confirmed as an active WhatsApp Business number by SRA before launch. Enquiries are not stored by the site.

The current public application is a single page at `/`. Earlier catalogue page implementations and data are retained in `src/legacy/catalogue` for possible future reactivation and are not part of the application build.
