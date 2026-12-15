import React from 'react';
import Image from 'next/image';
import { Check, Clock, ShieldCheck, Star } from 'lucide-react';
import { FreeTrialForm } from '@/components/forms/FreeTrialForm';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Book Physio Assessment or Free Studio Trial',
  description:
    'Reserve a complimentary strength studio walkthrough or physiotherapy assessment with Dr. Siddhesh Patekar at Sweat N Heal Fitness Studio, Dahisar East, Mumbai.',
  path: '/free-trial',
});

export default function FreeTrialPage() {
  return (
    <div className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Book Trial / Physio', path: '/free-trial' },
        ])}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12 border-b border-white/10 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Dual-Intent Studio Booking · Under 60 Seconds
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[0.98] tracking-[-0.015em] text-[var(--text-primary)] sm:text-6xl">
            Experience the <em className="italic font-normal text-[var(--accent)]">studio</em>{' '}
            before choosing your plan.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--text-secondary)] leading-relaxed">
            Choose either our Strength &amp; Fitness Wing or the Physio &amp; Rehab Clinic with
            Dr. Siddhesh Patekar in Kokanipada, Dahisar East. Walk in for a guided posture screen,
            floor tour, and honest training roadmap.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Primary Single-Column Form */}
          <div className="lg:col-span-7">
            <FreeTrialForm />
          </div>

          {/* Desktop / Tablet Studio Trust Sidebar */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden border border-white/12 bg-[#1E1317]">
              <div className="liquid-glass-card relative aspect-[16/10] w-full">
                <Image
                  src="/images/syro-hero-club.jpg"
                  alt="Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio strength floor in Dahisar East"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1E1317] via-transparent to-transparent"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)] tabular-nums">
                  <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>4.9★ Rated · Kokanipada, Dahisar East</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  What happens during your first visit
                </h2>
                <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {[
                    'Walkthrough of our biomechanical strength floor, functional conditioning zone, and clinical physiotherapy suite.',
                    '15-minute posture, pain-history, and fitness goal briefing with Dr. Siddhesh’s team.',
                    'Guided introductory session — unhurried and zero high-pressure sales tactics.',
                    'Transparent memberships starting at ₹2,000/month effectively (₹3,500 monthly, ₹9,000/quarter).',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border border-white/12 bg-[#1E1317] p-6 space-y-3 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
                <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Open 7 Days a Week</span>
              </div>
              <p className="font-mono tabular-nums text-[var(--text-primary)]">
                {SITE_CONFIG.hoursSummary}
              </p>
              <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  DPDP-aligned privacy: your number is used strictly by Dr. Siddhesh’s Sweat N Heal
                  desk to confirm your appointment or trial.
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
