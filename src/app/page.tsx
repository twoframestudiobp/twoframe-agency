import React from 'react';
import { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import FeaturedModels from '@/components/home/FeaturedModels';
import AgencyConcept from '@/components/home/AgencyConcept';
import ForClientsSection from '@/components/home/ForClientsSection';
import ApplicationCTA from '@/components/home/ApplicationCTA';

export const metadata: Metadata = {
  title: 'TwoFrame Agency — by TwoFrame Studio | Arcok. Karakterek. Lehetőségek.',
  description:
    'Modell- és talent képviselet a TwoFrame Studio kreatív hátterével. Fedezd fel kiemelt modelljeinket vagy jelentkezz a TwoFrame Agencyhez.',
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturedModels />
      <AgencyConcept />
      <ForClientsSection />
      <ApplicationCTA />
    </div>
  );
}
