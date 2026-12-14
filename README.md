# Prism: A 3D landing page where light splits through real glass

[![Prism demo: Prism Hero](media/prism.jpg)](https://motionmart.store/p/prism/prism-hero)

A complete landing page in eight sections. The hero is a live Three.js glass prism with true dispersion: a beam of light enters and fans out into a spectrum you steer with the mouse. Then a logo strip lit by a passing band of spectrum, features that catch the light, a how-it-works diagram where one ray splits into every angle and folds back into a brief, a drifting wall of quotes with a cursor-lit edge, pricing framed by a turning ring of light, an FAQ, and a closing call to action with footer. Pauses off screen, responsive, keyboard ready.

Live demos of every component, with a colour picker: **[motionmart.store/p/prism](https://motionmart.store/p/prism)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Needs three. MIT licensed.

## Sections

| Section | What it does |
|---|---|
| [Prism Hero](https://motionmart.store/p/prism/prism-hero) | A real glass prism splits a beam of white light into a spectrum that follows your cursor. |
| [Logo strip](https://motionmart.store/p/prism/prism-logos) | A band of spectrum light crosses the customer logos and follows your cursor. |
| [Features](https://motionmart.store/p/prism/prism-features) | Hover a card and its edge of white light splits into the spectrum and sweeps across. |
| [How it works](https://motionmart.store/p/prism/prism-how) | One ray enters the prism and splits into every angle of your question, then folds back into one brief. |
| [Testimonials](https://motionmart.store/p/prism/prism-testimonials) | Two rows of quotes drift in opposite directions and stop under your cursor, which lights the card edge with spectrum. |
| [Pricing](https://motionmart.store/p/prism/prism-pricing) | The recommended plan is framed by a turning ring of light, and switching to yearly sends a refracted shimmer across each plan. |
| [FAQ](https://motionmart.store/p/prism/prism-faq) | Opening a question splits its white rule into the spectrum while the answer rises in. |
| [Call to action + footer](https://motionmart.store/p/prism/prism-cta) | A slow spectrum glow turns behind the call to action, with inline email validation. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder, then npm i three. |
| `next/` Next.js (App Router) | Put both component files in components/, then npm i three. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder, then npm i three. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. Three.js loads from a CDN. |
| `tailwind/` Tailwind CSS v4 | Copy the files, then npm i three, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion three. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/prism-hero.json
```

## Colour

The default accent is `#b9a6ff`. Set `--prism-accent` (and `--prism-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --prism-accent: #7fe7ff;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Prism is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
