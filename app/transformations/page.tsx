import React from 'react';
import Link from 'next/link';
import { TransformationShowcase } from '@/components/sections/TransformationShowcase';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Patient Rehab & Member Transformation Stories',
  description:
    'Illustrative member and physiotherapy recovery stories for Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio in Dahisar East, Mumbai.',
  path: '/transformations',
});

export default function TransformationsPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Transformations', path: '/transformations' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-6 lg:pt-32">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              CLINICAL REHAB &amp; FAT LOSS · ILLUSTRATIVE DOSSIER
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
              Pain-free strength &amp; sustainable{' '}
              <em className="italic font-normal text-[var(--accent)]">results</em>.
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Clinical physiotherapy combined with biomechanical lifting and realistic home-food
              nutrition builds lasting recovery and physique gains. Review our{' '}
              <Link href="/disclaimer" className="text-[var(--accent)] underline underline-offset-2">
                Health &amp; Fitness Disclaimer
              </Link>{' '}
              for full medical clearance guidance.
            </p>
          </div>
        </div>
      </section>

      <TransformationShowcase compact={false} />
      <FinalCtaBand />
    </>
  );
}
