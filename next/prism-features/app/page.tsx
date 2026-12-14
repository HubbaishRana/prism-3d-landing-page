/*! Features · Next.js page · Motionmart · Prism pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PrismFeatures.tsx and prism-features.ts in components/prism/ and run npm i three.
// PrismFeatures starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PrismFeatures from '@/components/prism/PrismFeatures';

export default function Page() {
  return (
    <main>
      <PrismFeatures />
    </main>
  );
}
