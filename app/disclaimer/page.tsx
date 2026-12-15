import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Health & Physiotherapy Disclaimer',
  description:
    'Clinical assessment notice, physiotherapy scope, and realistic fitness expectations for Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio.',
  path: '/disclaimer',
});

export default function DisclaimerPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Safety &amp; Transparency
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
            Health &amp; Fitness Disclaimer
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            {SITE_CONFIG.legalName} · Dahisar East, Mumbai
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            1. Educational Website Content
          </h2>
          <p>
            All workout programs, journal articles, mobility pointers, and general nutrition
            suggestions shared on {SITE_CONFIG.domain} are strictly for general educational
            purposes. Personalized clinical physiotherapy recommendations are provided only after an
            in-person evaluation with Dr. Siddhesh Patekar at our Dahisar East studio.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            2. Share Full Medical History Before Starting
          </h2>
          <p>
            Before beginning any new resistance training, functional conditioning, or rehabilitation
            protocol — especially if you have pre-existing cardiovascular, blood-pressure,
            respiratory, orthopedic, post-surgical, or pregnancy-related considerations — please
            disclose your full medical history and obtain physician clearance where required. Stop
            exercising immediately if you experience dizziness, chest discomfort, or sharp pain.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            3. Individual Results Vary
          </h2>
          <p>
            Pain-recovery timelines, fat loss, muscle strength, stamina, and body-recomposition
            outcomes vary significantly between individuals depending on adherence, nutrition,
            sleep, injury history, and baseline fitness. Dr. Siddhesh Patekar’s Sweat N Heal
            Fitness Studio makes zero guaranteed weight-loss or overnight cure claims. Sample
            progression entries shown on this preview are illustrative examples; verified member
            stories are published only with explicit written consent.
          </p>
        </section>
      </div>
    </article>
  );
}
