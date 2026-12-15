'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp, ArrowUpRight, Instagram, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';
import { LOCATIONS } from '@/lib/config/location-data';
import { getMumbaiSanctuaryClock, type SanctuaryClockState } from '@/lib/sanctuary-clock';
import { useConcierge } from '@/components/providers/ConciergeProvider';

export function Footer() {
  const { openConcierge } = useConcierge();
  const [clock, setClock] = useState<SanctuaryClockState | null>(null);

  useEffect(() => {
    const sync = () => setClock(getMumbaiSanctuaryClock(new Date()));
    sync();
    const timer = window.setInterval(sync, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[var(--surface-950)] text-[var(--text-secondary)] pb-24 lg:pb-10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-8 lg:px-12">
        {/* Live Mumbai IST Operational Ribbon */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.20em] text-[#F4EFE6]/82 tabular-nums">
            <span className="text-[var(--accent)]">Dahisar East Studio Time</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span>{clock ? `${clock.dayName} ${clock.formattedTime}` : 'IST · UTC+5:30'}</span>
            <span aria-hidden="true" className="opacity-35">
              ·
            </span>
            <span className="text-[#F4EFE6]">
              {clock ? clock.statusLabel : 'Mon–Sat 06:00–23:00'}
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#F4EFE6]/20 px-4 font-mono text-[10px] uppercase tracking-[0.20em] text-[#F4EFE6]/85 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Studio Credentials */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="group inline-flex items-center gap-3.5">
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#150D10] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/syro-monogram-2026.jpg"
                  alt="Sweat N Heal monogram crest"
                  width={48}
                  height={48}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl sm:text-[26px] font-light uppercase tracking-[0.20em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  SWEAT N HEAL
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-[var(--text-secondary)] mt-1">
                  Dr. Siddhesh Patekar · Dahisar East
                </span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Dahisar East&apos;s doctor-led fitness &amp; clinical physiotherapy sanctuary.
              Joint-safe biomechanical strength, sports injury rehab, posture correction, and
              sustainable fat loss in Kokanipada, Ekata Nagar.
            </p>
            <div className="border-t border-white/10 pt-4 text-xs space-y-1.5">
              <div className="flex items-center gap-2 font-medium text-[var(--text-primary)]">
                <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>4.9★ Rated Doctor-Led Studio &amp; Clinic</span>
              </div>
              <p className="text-[var(--text-secondary)]">
                {SITE_CONFIG.clubStandard.locationsSummary}
              </p>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent)] hover:underline"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Integrated Wings */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-5">
              Dahisar East Wings
            </h2>
            <ul className="space-y-4 text-sm">
              {LOCATIONS.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="group block hover:text-[var(--text-primary)] transition-colors"
                  >
                    <span className="font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {loc.shortName}
                    </span>
                    <span className="block text-xs text-[var(--text-secondary)] mt-0.5">
                      {loc.landmark}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View studio &amp; directions</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-[var(--text-primary)] mb-5">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Book Physio / Trial', href: '/free-trial' },
                { label: 'Studio Memberships', href: '/pricing' },
                { label: 'Dr. Siddhesh & Team', href: '/trainers' },
                { label: 'Studio Lookbook', href: '/gallery' },
                { label: 'Rehab & Member Stories', href: '/transformations' },
                { label: 'Clinical Philosophy', href: '/about' },
                { label: 'Journal & Guides', href: '/blog' },
                { label: 'FAQ', href: '/faq' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Desk & Hours */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Direct Desk &amp; Hours
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.primaryPhoneHref}
                  className="inline-flex items-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent)] font-mono tabular-nums transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[var(--text-primary)] break-all transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="text-xs leading-relaxed pt-1 font-mono tabular-nums text-[var(--text-secondary)]">
                {SITE_CONFIG.hoursSummary}
              </li>
            </ul>

            <button
              type="button"
              onClick={() => openConcierge({ source: 'footer_cta' })}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#F4EFE6]/25 px-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book Physio / Trial</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Monumental Architectural Signature Banner */}
        <div className="mt-16 border-t border-white/10 pt-10 pb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="font-display font-light uppercase leading-[0.86] tracking-[0.12em] text-[clamp(2.5rem,7.2vw,6.8rem)] text-[#F4EFE6]">
            SWEAT N HEAL
          </div>
          <div className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[var(--accent)] sm:pb-2 sm:text-right">
            <div>Kokanipada · Dahisar East</div>
            <div className="mt-1 text-[var(--text-secondary)]">
              Dr. Siddhesh Patekar · Strength &amp; Physiotherapy
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-[var(--text-primary)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[var(--text-primary)] transition-colors">
              Terms of Use
            </Link>
            <Link href="/disclaimer" className="hover:text-[var(--text-primary)] transition-colors">
              Health Disclaimer
            </Link>
            <Link href="/contact" className="hover:text-[var(--text-primary)] transition-colors">
              Contact Desk
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
