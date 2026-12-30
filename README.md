# raifmondal.xyz

Personal site of Raif Mondal, Founder & CEO of IndiQuant. Marble Greek gods, each cut into forty slabs (one per trading day), are rebuilt into one another as the page scrolls.

## Stack

- Next.js 16 (App Router) with `output: 'export'`: the build is plain static HTML in `out/`.
- React 19, CSS Modules, Geologica via `next/font`.
- Lenis for smooth wheel scrolling, Radix Dialog for the booking dialog, Vercel Analytics.

## Where things live

- `app/`: layout, metadata, structured data, routes, tab icon and the 404 page.
- `components/home/`: the home page. `stage.ts` moves the gods with the scroll, `frames.ts` reads the frame packs, `quant.ts` holds the option maths, `site.ts` the email and links.
- `components/notes/`: research notes and the pages that show them.
- `public/gods/v1/`: the rendered frames. `d*.bin` are 1000px for desktop, `m*.bin` 720px for phones, `still/` the 4K resting poses. They are cached for a year, so **new renders need a new folder** (`v2`) and a new `GODS` path in `stage.ts`.
- `public/notes-art/`: the research drawings.
- `vercel.json`: apex-to-www redirect, caching and security headers.

The statues were rendered in Blender from museum scans by SMK, the National Gallery of Denmark (CC0), and Three D Scans.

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
