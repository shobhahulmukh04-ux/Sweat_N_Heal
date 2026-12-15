'use client';

import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { AnimatedCounter, Reveal } from '@/components/motion/MotionPrimitives';

const TICKER_ITEMS = [
  'DAHISAR EAST FLAGSHIP STUDIO',
  'DR. SIDDHESH PATEKAR · PHYSIOTHERAPIST',
  '4.9★ VERIFIED RATING',
  'BIOMECHANICAL STRENGTH FLOOR',
  'SPORTS INJURY & POST-OP REHAB',
  'POSTURE & SPINE ASSESSMENT',
  'CERTIFIED PERSONAL TRAINING',
  'OPEN MON–SAT 6 AM – 11 PM',
  'PLANS FROM ₹2,000/MO',
  'COMPLIMENTARY STUDIO TRIAL',
];

export function TrustStrip() {
  return (
    <div aria-label="Brand ticker and proof ledger">
      {/* Kinetic Obsidian Architectural Marquee Band */}
      <div className="overflow-hidden border-y border-white/10 bg-[var(--surface-900)] py-3.5">
        <div className="animate-gym-marquee" aria-hidden="true">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {TICKER_ITEMS.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="mx-6 inline-flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 bg-[var(--accent)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Warm Architectural Limestone Tonal Contrast Chapter — Proof Ledger */}
      <section
        aria-label="Key milestones and trust indicators"
        className="bg-[var(--paper-100)] text-[var(--paper-ink)] border-b border-[var(--paper-rule)]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-end pb-12 border-b border-[var(--paper-rule)]">
            <Reveal className="lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--paper-muted)]">
                01. DOCTOR-LED STRENGTH &amp; PHYSIOTHERAPY · DAHISAR EAST
              </div>
              <h2 className="mt-4 font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-[-0.02em] text-[var(--paper-ink)] sm:text-6xl">
                Designed for members who outgrew{' '}
                <span className="text-[var(--accent-ink)]">ordinary</span> commercial gyms.
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[var(--paper-muted)]">
                At <strong className="text-[var(--paper-ink)]">Shiv Vallabh Cross Road, Kokanipada, Dahisar East</strong>,
                Dr. Siddhesh Patekar&apos;s <strong className="text-[var(--paper-ink)]">Sweat N Heal Fitness Studio</strong> unites
                biomechanical strength training, clinical physiotherapy, injury rehab, and structured fat-loss coaching
                under one calm roof.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--paper-rule)] pt-10">
            {SITE_CONFIG.trustStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="py-6 lg:py-2 lg:px-8 first:lg:pl-0 last:lg:pr-0 odd:pr-4 even:pl-4 lg:odd:pr-8 lg:even:pl-8"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--paper-muted)] mb-2">
                  0{idx + 1}
                </div>
                <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[var(--paper-ink)] tabular-nums leading-none">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={'decimals' in stat ? stat.decimals : 0}
                  />
                </div>
                <div className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--paper-ink)]">
                  {stat.label}
                </div>
                <p className="mt-1 text-xs text-[var(--paper-muted)]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
