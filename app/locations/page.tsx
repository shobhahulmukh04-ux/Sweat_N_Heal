import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { ADDITIONAL_NETWORK_AREAS, LOCATIONS } from '@/lib/config/location-data';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { StructuredData } from '@/components/seo/StructuredData';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Studio & Physiotherapy Clinic — Dahisar East, Mumbai',
  description:
    'Visit Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio & Physiotherapy Rehab Clinic in Kokanipada, Ekata Nagar, Dahisar East. Explore zones, timings, directions & book your slot.',
  path: '/locations',
});

export default function LocationsIndexPage() {
  return (
    <>
      <StructuredData
        data={[
          buildOrganizationJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Studio & Clinic', path: '/locations' },
          ]),
        ]}
      />

      <section className="bg-[var(--surface-950)] pt-28 pb-16 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
              DAHISAR EAST · INTEGRATED STRENGTH &amp; REHAB
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-5xl leading-[1.02]">
              Two specialized wings, one{' '}
              <em className="italic font-normal text-[var(--accent)]">doctor-led</em> roof.
            </h1>
            <p className="mt-4 text-base text-[var(--text-secondary)] leading-relaxed">
              Dr. Siddhesh Patekar’s Sweat N Heal unites a full biomechanical strength studio with a
              clinical physiotherapy &amp; sports rehab practice in Kokanipada, Ekata Nagar, Dahisar
              East.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {LOCATIONS.map((loc, idx) => (
              <article
                key={loc.slug}
                className="overflow-hidden border border-white/12 bg-[#1E1317] flex flex-col justify-between"
              >
                <div>
                  <div className="liquid-glass-card relative aspect-[16/10] w-full">
                    <Image
                      src={loc.heroImage}
                      alt={loc.heroAlt}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1E1317] via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-5 z-20 font-mono text-xs font-semibold text-[var(--accent)]">
                      {loc.area} · {loc.rating}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-3">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                      {loc.shortName}
                    </h2>
                    <p className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{loc.address}</span>
                    </p>
                    <p className="flex items-center gap-2 text-xs font-mono text-[var(--text-primary)] tabular-nums">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>{loc.hoursWeekday}</span>
                    </p>
                    <p className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] tabular-nums">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <span>{loc.phoneDisplay}</span>
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2 flex items-center gap-3">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 bg-[var(--accent)] text-xs font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <span>Explore Wing Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      loc.mapsQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get Google Maps directions to ${loc.shortName}`}
                    className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Concierge Desks & Western Suburbs Catchment Note */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/12">
            {ADDITIONAL_NETWORK_AREAS.map((area) => (
              <div
                key={area.name}
                className="border-r border-b border-white/12 bg-[#1E1317] p-6 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {area.name}
                  </h2>
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {area.status}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{area.address}</p>
                <p className="text-xs font-mono text-[var(--text-secondary)]">
                  {area.hours} · {area.phone}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-white/12 bg-[#1E1317]/70 p-6 text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">
              Visiting from Kokanipada, Borivali East, Kandivali East, or Mira Road?
            </strong>{' '}
            Sweat N Heal sits at Wing-D, G-Wing, Shiv Vallabh Cross Road, Near Shree Suryodaya
            Building, Ekata Nagar, Dahisar East — just 5 minutes from Ovaripada Metro (Line 7) and
            3 minutes off the Western Express Highway.
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </>
  );
}
