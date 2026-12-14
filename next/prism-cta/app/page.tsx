/*! Call to action + footer · Next.js page · Motionmart · Prism pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PrismCta.tsx and prism-cta.ts in components/prism/ and run npm i three.
// PrismCta starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PrismCta from '@/components/prism/PrismCta';

export default function Page() {
  return (
    <main>
      <PrismCta />
    </main>
  );
}
