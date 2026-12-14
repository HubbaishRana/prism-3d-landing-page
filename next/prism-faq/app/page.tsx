/*! FAQ · Next.js page · Motionmart · Prism pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PrismFaq.tsx and prism-faq.ts in components/prism/ and run npm i three.
// PrismFaq starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PrismFaq from '@/components/prism/PrismFaq';

export default function Page() {
  return (
    <main>
      <PrismFaq />
    </main>
  );
}
