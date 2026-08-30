import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Check } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ApplicationCTA() {
  return (
    <section className="py-20 sm:py-24 bg-gradient-to-b from-[#08080a] via-[#0f0c18] to-[#08080a] relative overflow-hidden border-t border-zinc-800/80">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/60 border border-purple-800/50 text-purple-300 text-xs font-mono uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Talent Scouting & Modell Felvétel</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
          Legyél a TwoFrame Agency <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-white to-purple-200">
            következő arca.
          </span>
        </h2>

        <p className="text-base sm:text-xl text-zinc-300 font-light max-w-2xl mx-auto mb-8 leading-relaxed">
          Nem tökéletességet keresünk. Karaktert, jelenlétet és lehetőséget. A jelentkezéshez nem szükséges profi fotósorozat.
        </p>

        {/* Quick Highlights */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-zinc-400 mb-10">
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-purple-400" />
            Természetes fényű fotók
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-purple-400" />
            Filterek nélkül
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-4 h-4 text-purple-400" />
            Gyors, online beküldés
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/jelentkezes" variant="purple" size="lg" className="w-full sm:w-auto">
            <Sparkles className="w-4 h-4" />
            <span>Jelentkezési űrlap kitöltése</span>
          </Button>
          <Button href="/rolunk" variant="outline" size="lg" className="w-full sm:w-auto">
            <span>Rólunk és a filozófiánkról</span>
            <ArrowRight className="w-4 h-4 text-purple-400" />
          </Button>
        </div>

      </div>
    </section>
  );
}
