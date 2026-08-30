import React from 'react';
import { Metadata } from 'next';
import ApplicationForm from '@/components/forms/ApplicationForm';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Jelentkezés | TwoFrame Agency — by TwoFrame Studio',
  description:
    'Legyél a TwoFrame Agency következő arca. Nem tökéletességet keresünk, hanem karaktert és lehetőséget. Jelentkezz online egyszerű fotókkal.',
  keywords: [
    'modell jelentkezés Budapest',
    'talent jelentkezés',
    'modell felvétel',
    'TwoFrame Agency casting',
    'fotózás modelleknek',
  ],
};

export default function ApplicationPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open Call & Scouting</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-5 leading-tight">
            Legyél a TwoFrame Agency <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-white to-purple-200">
              következő arca.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light leading-relaxed">
            Nem tökéletességet keresünk. Karaktert, jelenlétet és lehetőséget.
          </p>
        </div>

        {/* Application Form */}
        <ApplicationForm />

      </div>
    </div>
  );
}
