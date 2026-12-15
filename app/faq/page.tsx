import React from 'react';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { EXTENDED_FAQS } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers on Sweat N Heal Fitness Studio memberships (from ₹2,000/month), physiotherapy assessments with Dr. Siddhesh Patekar, free studio trials, and Dahisar East timings.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <StructuredData
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          buildFaqJsonLd(EXTENDED_FAQS),
        ]}
      />
      <section className="bg-[var(--surface-950)] pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              Studio &amp; Clinic Desk · Help &amp; Policies
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
              Frequently asked <em className="italic font-normal text-[var(--accent)]">questions</em>.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)]">
              Everything you need to know about memberships, physiotherapy consultations with Dr.
              Siddhesh Patekar, timings, and free trials in Dahisar East.
            </p>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={EXTENDED_FAQS}
        eyebrow="01. All Studio Answers"
        heading="Memberships, physiotherapy rehab, timings & onboarding."
      />
      <FinalCtaBand />
    </>
  );
}
