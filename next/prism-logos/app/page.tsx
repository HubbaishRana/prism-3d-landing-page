/*! Logo strip · Next.js page · Motionmart · Prism pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PrismLogos.tsx and prism-logos.ts in components/prism/ and run npm i three.
// PrismLogos starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PrismLogos from '@/components/prism/PrismLogos';

export default function Page() {
  return (
    <main>
      <PrismLogos />
    </main>
  );
}
