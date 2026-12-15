import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ManifestoInterlude } from '@/components/sections/ManifestoInterlude';
import { ValueGrid } from '@/components/sections/ValueGrid';
import { IronForgeSection } from '@/components/three/IronForgeSection';
import { ShiftAtmosphereScroll } from '@/components/effects/ShiftAtmosphereScroll';
import { PricingPreview } from '@/components/sections/PricingPreview';
import { BookFlipDossier } from '@/components/effects/BookFlipDossier';
import { PhotoTrailStage } from '@/components/effects/PhotoTrailStage';
import { BranchLocatorTeaser } from '@/components/sections/BranchLocatorTeaser';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { FinalCtaBand } from '@/components/sections/FinalCtaBand';
import { EditorialChapterRail } from '@/components/effects/AtelierMotion';
import { StructuredData } from '@/components/seo/StructuredData';
import { HOMEPAGE_FAQS } from '@/lib/config/site';
import { buildFaqJsonLd, buildOrganizationJsonLd, buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Dr. Siddhesh Patekar’s Sweat N Heal Fitness Studio — Dahisar East, Mumbai',
  description:
    'Dahisar East’s 4.9★ doctor-led fitness & clinical physiotherapy studio in Kokanipada, Ekata Nagar. Biomechanical strength training, injury rehab, posture correction & personal coaching from ₹2,000/month.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <StructuredData data={[buildOrganizationJsonLd(), buildFaqJsonLd(HOMEPAGE_FAQS)]} />
      <EditorialChapterRail />
      <HeroSection />
      <ManifestoInterlude />
      <ValueGrid />
      <IronForgeSection />
      <ShiftAtmosphereScroll />
      <PricingPreview />
      <BookFlipDossier />
      <PhotoTrailStage />
      <BranchLocatorTeaser />
      <TestimonialCarousel />
      <FaqAccordion items={HOMEPAGE_FAQS} showSeeAllLink />
      <FinalCtaBand />
    </>
  );
}
