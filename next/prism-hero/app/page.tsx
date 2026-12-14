/*! Prism Hero · Next.js page · Motionmart · Prism pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PrismHero.tsx and prism-hero.ts in components/prism/ and run npm i three.
// PrismHero starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PrismHero from '@/components/prism/PrismHero';

export default function Page() {
  return (
    <main>
      <PrismHero />
    </main>
  );
}
