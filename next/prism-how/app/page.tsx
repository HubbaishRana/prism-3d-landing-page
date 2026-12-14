/*! How it works · Next.js page · Motionmart · Prism pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put PrismHow.tsx and prism-how.ts in components/prism/ and run npm i three.
// PrismHow starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import PrismHow from '@/components/prism/PrismHow';

export default function Page() {
  return (
    <main>
      <PrismHow />
    </main>
  );
}
