import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms of Use',
  description:
    'Website terms of use, membership fee transparency, and studio etiquette for Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <article className="bg-[var(--surface-950)] pt-28 pb-20 lg:pt-32 lg:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 space-y-8">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.02] text-[var(--text-primary)] sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
            Effective Date: December 2026 · {SITE_CONFIG.legalName}
          </p>
        </div>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            1. Website &amp; Studio Trial Bookings
          </h2>
          <p>
            Submitting a booking request reserves a guided introductory strength trial or
            physiotherapy consultation slot at Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio
            (Kokanipada, Ekata Nagar, Dahisar East) subject to studio hours and doctor availability.
            Complimentary studio trials are limited to one visit per first-time guest.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            2. Membership Tiers &amp; Pricing
          </h2>
          <p>
            Published studio fees (Monthly ₹3,500, Quarterly ₹9,000, Half-Yearly ₹15,000, and
            Annual ₹24,000) reflect indicative flagship studio plans. Final enrollment agreements,
            standalone clinical physiotherapy packages, 1-on-1 Personal Training plans, and formal
            receipts are confirmed directly at our Dahisar East reception desk.
          </p>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            3. Studio Floor &amp; Rehab Etiquette
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Clean indoor athletic footwear is mandatory on the strength and functional floor.</li>
            <li>Please disclose any acute pain, recent surgery, or dizziness to your coach or Dr. Siddhesh immediately.</li>
            <li>Harassment, unsafe equipment misuse, or filming other members without explicit consent is strictly prohibited.</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            4. Intellectual Property
          </h2>
          <p>
            &ldquo;{SITE_CONFIG.brandName}&rdquo;, &ldquo;{SITE_CONFIG.legalName}&rdquo;, and all
            original visual identity elements, photography, and editorial copy on this site are
            proprietary to {SITE_CONFIG.legalName}. Unauthorized commercial reproduction is
            prohibited.
          </p>
        </section>
      </div>
    </article>
  );
}
