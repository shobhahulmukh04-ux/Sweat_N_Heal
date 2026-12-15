import React from 'react';
import { TrainersDirectory } from '@/components/sections/TrainersDirectory';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dr. Siddhesh Patekar & Clinical Coaching Team',
  description:
    'Meet Dr. Siddhesh Patekar and the physiotherapy, biomechanics, strength, and fat-loss specialists at Sweat N Heal Fitness Studio in Dahisar East, Mumbai.',
  path: '/trainers',
});

export default function TrainersPage() {
  return (
    <>
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Dr. Siddhesh & Team', path: '/trainers' },
        ])}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              CLINICAL FACULTY · PHYSIOTHERAPY &amp; STRENGTH
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
              Led by Dr. Siddhesh Patekar —{' '}
              <em className="italic font-normal text-[var(--accent)]">science</em> behind every rep.
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Day-1 posture screening and attentive floor supervision are built into every
              membership — with dedicated 1-on-1 clinical physiotherapy, sports rehab, and personal
              training available in Dahisar East.
            </p>
          </div>

          <TrainersDirectory />
        </div>
      </section>
      <FinalCtaBand
        headline="Meet Dr. Siddhesh Patekar & our team during your first visit"
        subhead="Walk into our Dahisar East studio for a posture assessment and a custom pain-free training roadmap."
      />
    </>
  );
}
