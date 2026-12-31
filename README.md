# raifmondal.xyz

Personal site of Raif Mondal, Founder & CEO of IndiQuant. No pictures: each part of his story is a full screen of type, and the words move with the scroll to do what they say.

## Stack

- Next.js 16 (App Router) with `output: 'export'`: the build is plain static HTML in `out/`.
- React 19, CSS Modules, Geologica via `next/font`.
- Lenis for smooth wheel scrolling, Radix Dialog for the booking dialog, Vercel Analytics.

## Where things live

- `app/`: layout, metadata, structured data, routes, tab icon and the 404 page.
- `components/home/`: the home page. `quant.ts` holds the option maths used in the notes, `site.ts` the email and links.
- `components/notes/`: research notes and the pages that show them.
- `vercel.json`: apex-to-www redirect and security headers.

## Develop

```bash
pnpm install
pnpm dev
```

```bash
pnpm typecheck
pnpm test
pnpm build
```

## Deploy

Vercel deploys `main` to https://www.raifmondal.xyz and builds a preview for every pull request.
