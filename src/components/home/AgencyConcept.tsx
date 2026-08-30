import React from 'react';
import { Camera, Film, Users, Sparkles, TrendingUp, Layers, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function AgencyConcept() {
  const pillars = [
    {
      icon: Camera,
      title: 'Professzionális Portfólió Gyártás',
      description: 'A TwoFrame Studio stábjával folyamatosan frissített, prémium tesztfotókat és lookbook anyagokat készítünk.',
    },
    {
      icon: Film,
      title: 'Kampánykész Vizuális Anyagok',
      description: 'Nem csupán nyers fotókat adunk: videós mozgáspróbák, casting videók és kampány-ready tartalmak támogatják a munkát.',
    },
    {
      icon: Users,
      title: 'Célzott Casting Támogatás',
      description: 'Márkák és ügynökségek számára pontosan a briefhez illeszkedő karaktereket és modelleket közvetítünk.',
    },
    {
      icon: Sparkles,
      title: 'Személyes Márkaépítés',
      description: 'A modelljeink és talentjeink digitális jelenlétét tudatosan és hosszú távon fejlesztjük.',
    },
    {
      icon: Layers,
      title: 'Tartalomgyártás & Szinergia',
      description: 'Együttműködés a TwoFrame Studio kreatív infrastruktúrájával: fények, stúdió, videós és vizuális rendezés egy helyen.',
    },
    {
      icon: TrendingUp,
      title: 'Hosszú Távú Tehetségfejlesztés',
      description: 'Útmutatás kezdőknek és fejlődési pálya a tapasztalt modelleknek a hazai és nemzetközi piacon.',
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#0c0c10] border-y border-zinc-800/80 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-3 block">
            A TwoFrame Megközelítés
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Nem csak közvetítünk. <br />
            <span className="text-zinc-400 font-light">
              Vizuális ökoszisztémát építünk.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-light">
            A TwoFrame Agency a modell- és talent képviseletet ötvözi a <strong className="font-semibold text-white">TwoFrame Studio</strong> kreatív produkciós hátterével. Így talentjeink azonnal felhasználható, professzionális portfólióval, ügyfeleink pedig komplex vizuális megoldásokkal dolgozhatnak.
          </p>
        </div>

        {/* 6 Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="p-6 sm:p-8 rounded-2xl bg-[#111116] border border-zinc-800/90 hover:border-purple-600/40 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-950/20 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-800/50 flex items-center justify-center mb-6 group-hover:bg-purple-900/50 transition-colors">
                    <Icon className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2.5 tracking-tight group-hover:text-purple-200 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-zinc-800/60 flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span>PILLÉR #{String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-purple-400/60">TWOFRAME</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner Connection to TwoFrame Studio */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-950/30 via-zinc-900/60 to-zinc-900/40 border border-purple-800/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono text-purple-400 uppercase tracking-wider mb-1">
              KREATÍV PRODUKCIÓS HÁTTÉR
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Fotó, videó és kampánytartalom a TwoFrame Studio bázisán
            </h4>
          </div>
          <a
            href="https://twoframe.hu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 text-zinc-950 hover:bg-white font-semibold text-sm transition-all shrink-0"
          >
            <span>TwoFrame Studio megnyitása</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
