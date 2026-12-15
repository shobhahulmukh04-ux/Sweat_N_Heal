import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, MapPin, Users } from 'lucide-react';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Philosophy & Clinical Approach — Sweat N Heal',
  description:
    'Discover the doctor-led philosophy behind Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio — Dahisar East’s 4.9★ strength training and physiotherapy sanctuary.',
  path: '/about',
});

const TIMELINE = [
  {
    year: '01 · Clinical',
    title: 'Physiotherapy-First Assessment',
    detail:
      'Every journey starts with understanding your spine, knees, shoulders, and movement history — led directly by Dr. Siddhesh Patekar before heavy loading begins.',
  },
  {
    year: '02 · Strength',
    title: 'Joint-Safe Biomechanical Iron',
    detail:
      'Calibrated strength stations, Olympic bars, and structured progressive overload engineered to build real lean muscle without aggravating old injuries.',
  },
  {
    year: '03 · Rehab',
    title: 'Pain Relief to Athletic Resilience',
    detail:
      'We bridge the gap where conventional physio clinics stop — guiding slip-disc, knee, shoulder, and post-surgical patients smoothly back to confident lifting.',
  },
  {
    year: '04 · Community',
    title: '4.9★ Dahisar East Family Trust',
    detail:
      'An uncrowded, respectful studio culture in Kokanipada, Ekata Nagar where beginners, busy professionals, and senior citizens train safely side by side.',
  },
];

export default function AboutPage() {
  return (
    <>
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About Sweat N Heal', path: '/about' },
          ]),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                PHILOSOPHY · DOCTOR-LED FITNESS &amp; REHAB
              </p>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
                Dahisar East&apos;s{' '}
                <em className="italic font-normal text-[var(--accent)]">doctor-led</em> strength
                sanctuary.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                For years, Dahisar and Borivali residents had to choose between overcrowded
                commercial gyms that ignored posture and pain, or passive physiotherapy clinics
                that never rebuilt lasting strength.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">{SITE_CONFIG.legalName}</strong>{' '}
                unites both worlds — pairing Dr. Siddhesh Patekar’s clinical physiotherapy
                expertise with calibrated biomechanical strength equipment, functional conditioning,
                and sustainable nutrition coaching under one roof in Kokanipada, Ekata Nagar.
              </p>

              <div className="mt-7 grid grid-cols-2 border-t border-l border-white/12">
                <div className="border-r border-b border-white/12 bg-[#1E1317] p-5">
                  <Award className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    4.9★ Google Rating
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    180+ verified reviews across Dahisar &amp; Borivali
                  </div>
                </div>
                <div className="border-r border-b border-white/12 bg-[#1E1317] p-5">
                  <ShieldCheck className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                  <div className="mt-2 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    2 Integrated Wings
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Strength Floor · Clinical Physiotherapy &amp; Rehab
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="liquid-glass-card relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#1E1317]">
                <Image
                  src="/images/syro-hero-club.jpg"
                  alt="Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio strength floor in Dahisar East"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Four Pillars Timeline */}
          <div className="mt-20 border-t border-white/10 pt-14">
            <h2 className="font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl mb-10">
              Four pillars of the Sweat N Heal clinical training standard
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/12">
              {TIMELINE.map((step) => (
                <div
                  key={step.year}
                  className="border-r border-b border-white/12 bg-[#1E1317] p-6"
                >
                  <div className="font-mono text-sm uppercase tracking-[0.16em] font-semibold text-[var(--accent)]">
                    {step.year}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Values Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/12">
            <div className="border-r border-b border-white/12 bg-[#1E1317] p-6 flex items-start gap-4">
              <Users className="h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Uncrowded floor etiquette &amp; women-welcoming culture
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Zero ego, attentive form coaching, clinical hygiene standards, and a calm space
                  trusted by women, busy executives, and senior citizens alike.
                </p>
              </div>
            </div>
            <div className="border-r border-b border-white/12 bg-[#1E1317] p-6 flex items-start gap-4">
              <MapPin className="h-6 w-6 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Heart of Kokanipada, Dahisar East
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya Building, Ekata
                  Nagar — minutes from Ovaripada Metro and Western Express Highway.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
