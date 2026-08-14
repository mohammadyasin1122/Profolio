<<<<<<< HEAD
# Profolio
=======
# Mohammad Yasin — Portfolio

A single-page portfolio for an iOS developer, built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**. Editorial, Portavia-inspired layout on a dark stage, with a WebGL tube cursor behind every section, scroll-driven motion and a filterable project grid.

---

## How to open the website

### 1. Install the dependencies (only needed once)

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Then open **http://localhost:3000** in your browser. Edits to any file reload the page automatically.

### 3. Run the production version locally

The site is configured as a **static export** (`output: "export"` in `next.config.mjs`), so `next start` does not apply. Build, then serve the `out/` folder with any static server:

```bash
npm run build && npx serve out
```

Every route is prerendered to plain HTML, so the site runs on any static host with no server runtime.

---

## Putting it online

### Cloudflare Pages

```bash
npm run build && npx wrangler@latest pages deploy out --project-name=mohammadyasin --branch=main
```

The first run opens a browser to sign into Cloudflare. The project name becomes the URL — `mohammadyasin` gives `https://mohammadyasin.pages.dev`. Re-run the same command to publish updates.

You can also skip the CLI: **dash.cloudflare.com → Workers & Pages → Create → Pages → Upload assets**, then drag in the `out` folder.

### Vercel

```bash
npx vercel --prod
```

Works unchanged — Vercel serves the static export directly.

### A note on `*.vercel.app`

Some networks block the `vercel.app` domain outright (connections are reset at the TLS handshake). If the site loads for others but not for you, that is the cause, and it is not fixable from the app side. Attaching a custom domain — any hostname that isn't `*.vercel.app` — resolves it, as does deploying to a host with a different default domain.

---

## Where to edit your content

Almost everything on the page is driven by one file:

**`lib/data.ts`** — name, role, contact details, summary, stats, services, experience, projects, skills, education, languages and FAQ. Change the text there and the whole site follows.

Other files worth knowing:

| Path | What it holds |
| --- | --- |
| `app/layout.tsx` | Page metadata, SEO tags, fonts, structured data |
| `app/globals.css` | Design tokens (colors, fonts, shadows), dark palette, utilities |
| `app/page.tsx` | Section order on the page |
| `components/` | One file per section — hero, about, services, experience, projects, skills, faq, contact |
| `components/ui/` | Reusable pieces — motion wrappers, buttons, section headers, tubes cursor |
| `app/tubes/page.tsx` | Standalone full-screen demo of the cursor effect at `/tubes` |
| `public/yasin.jpeg` | Your portrait |
| `public/Mohammad-Yasin-CV.pdf` | The CV served by the "Download CV" buttons |

### Swapping the photo or CV

Drop a replacement file into `public/` and update the `avatar` / `cv` paths in `lib/data.ts`.

### Changing the accent color

In `app/globals.css`, edit `--accent` under `:root`. Everything — buttons, timeline rail, highlights, progress bar — follows that one variable.

---

## What's on the page

Hero with parallax portrait and tech marquee → About with animated counters → Services (4 cards) → Experience timeline with a scroll-linked progress rail → Projects with category filters and animated re-layout → Skills grid → FAQ accordion → Contact CTA and footer.

## The tubes cursor

`components/ui/tubes-cursor.tsx` renders a WebGL tube trail that follows the pointer. It is mounted once in `app/page.tsx` as a fixed, viewport-sized layer behind the entire page, so the trail follows the cursor through every section.

The effect paints on opaque black, which is why the site is dark throughout — there is no blend mode that shows a neon glow on a light background. Surfaces use translucent tokens (`--bg-elev`, `--bg-inset`) so the glow reads through cards instead of being boxed out by them.

```tsx
<TubesCursor
  colors={["#5aa9ff", "#8965e0", "#f5365c"]}
  lightColors={["#21d4fd", "#b721ff", "#f4d03f", "#11cdef"]}
  className="pointer-events-none fixed inset-0 -z-10"
/>
```

- The renderer (three.js, ~760 KB) is **code-split** — dynamically imported at runtime, so it never enters the initial bundle.
- Skipped entirely on touch devices (`pointer: coarse`) and under `prefers-reduced-motion`.
- `randomizeOnClick` rerolls the palette on click; used on the `/tubes` demo page.
- The renderer sizes its drawing buffer from its **parent element**, so the canvas ships inside a wrapper div. Positioning a bare canvas directly on `<body>` makes it size to the full document height — a 57-megapixel buffer instead of 5.
- A `bg-[#08080a]/45` layer sits between the canvas and the content to keep body copy readable without hiding the glow.

To remove the effect, delete the `<TubesCursor />` block from `app/page.tsx`.

## Design decisions

- **Palette** — near-black `#08080A` / ink `#F6F4F0` / muted `#9D988F` / iOS-blue accent `#5AA9FF`, with translucent surfaces so the tube glow shows through.
- **Type** — Space Grotesk for display, Inter for body, Instrument Serif italic for editorial accents.
- **Motion** — scroll-triggered reveals, staggered lists, word-by-word hero, layout animations on the project filter. Every animation is disabled automatically when the visitor has `prefers-reduced-motion` enabled.
- **Accessibility** — skip link, visible focus rings, `aria-expanded`/`aria-controls` on the accordion and menu, 44px minimum touch targets, labelled icon-only buttons, semantic landmarks.
- **SEO** — Open Graph and Twitter cards, JSON-LD `Person` schema, descriptive metadata.

Responsive and verified at 375px, 768px, 1024px and 1440px.
>>>>>>> ad4c5e1 (Initial commit)
