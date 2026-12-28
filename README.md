# Prism: free 3D landing page template for React, Next.js, Vue and HTML

[![Prism demo: Prism Hero](media/prism.jpg)](https://motionmart.store/p/prism/prism-hero)

Prism is a free 3D landing page template, MIT licensed. One complete landing page in eight sections. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, and needs three.

**[Open the live demo](https://motionmart.store/p/prism)**

A complete landing page in eight sections. The hero is a live Three.js glass prism with true dispersion: a beam of light enters and fans out into a spectrum you steer with the mouse. Then a logo strip lit by a passing band of spectrum, features that catch the light, a how-it-works diagram where one ray splits into every angle and folds back into a brief, a drifting wall of quotes with a cursor-lit edge, pricing framed by a turning ring of light, an FAQ, and a closing call to action with footer. Pauses off screen, responsive, keyboard ready.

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

Every section is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the section folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder, then npm i three. |
| `next/` Next.js (App Router) | Put both component files in components/, then npm i three. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder, then npm i three. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step; Three.js loads from a CDN. |
| `tailwind/` Tailwind CSS v4 | Copy the files, then npm i three, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion three. |

Or let the shadcn CLI copy the React files for you, one section at a time or all 8 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/prism-hero.json
npx motionmart add prism
```

### With an AI coding agent

Claude Code can add Prism for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Prism sections to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#b9a6ff`. Set `--prism-accent` (and `--prism-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --prism-accent: #7fe7ff;
}
```

## Questions

### Which 3D library does it use?

Three.js. The hero is a glass prism with true dispersion, and the beam follows the pointer.

### Does the 3D scene keep running while I read the rest of the page?

No. It pauses when it is off screen.

### Does Prism work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Can I use Prism in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free website templates

- [Halo](https://github.com/HubbaishRana/halo-portfolio-website-template): portfolio website template
- [Mise](https://github.com/HubbaishRana/mise-restaurant-website-template): restaurant website template
- [Vow](https://github.com/HubbaishRana/vow-wedding-website-template): wedding planner and photographer website template
- [Negative](https://github.com/HubbaishRana/negative-photography-portfolio-website): photography portfolio website template
- [Morrow](https://github.com/HubbaishRana/morrow-design-studio-website-template): design studio website template
- [Studio](https://github.com/HubbaishRana/studio-website-template): agency and freelancer website template
- [Feedline](https://github.com/HubbaishRana/feedline-social-media-agency-website): social media agency website template
- [Signpost](https://github.com/HubbaishRana/signpost-link-in-bio-template): link-in-bio page template

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Prism is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
