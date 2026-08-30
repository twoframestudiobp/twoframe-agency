import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Sparkles, Shield, Camera, Users, Target } from 'lucide-react';
import Button from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Rólunk | TwoFrame Agency — by TwoFrame Studio',
  description:
    'A TwoFrame Agency a TwoFrame Studio modell- és talent képviseleti divíziója. Tehetségek képviselete professzionális vizuális háttérrel.',
  keywords: [
    'TwoFrame Agency rólunk',
    'TwoFrame Studio kapcsolat',
    'modellügynökség filozófia Budapest',
    'kreatív casting stúdió',
  ],
};

export default function AboutPage() {
  const values = [
    {
      icon: Camera,
      title: 'Vizuális Színvonal',
      description: 'Nem csupán közvetítünk: a TwoFrame Studio stábjával folyamatosan gondoskodunk arról, hogy minden modellünk portfóliója nemzetközi színvonalat képviseljen.',
    },
    {
      icon: Users,
      title: 'Személyes Figyelem',
      description: 'Hiszünk az egyéni karakterekben. Minden talentünk fejlődését, stílusát és karrierútját egyéni fókusszal és odafigyeléssel kísérjük.',
    },
    {
      icon: Target,
      title: 'Transzparens Együttműködés',
      description: 'Ügyfeleink és modelljeink számára is egyértelmű, korrekt feltételeket és professzionális munkakörnyezetet biztosítunk minden projekt során.',
    },
    {
      icon: Shield,
      title: 'Biztonság & Felelősség',
      description: 'Kiemelt figyelmet fordítunk a biztonságos casting folyamatokra, a szerződéses védelemre és a fiatalkorúak jogi képviseletére.',
    },
  ];

  // Reusable management structure placeholders (cleanly labeled as structural placeholders)
  const teamPositions = [
    {
      role: 'Agency Management',
      focus: 'Stratégiai vezetés, nemzetközi kapcsolatok és tehetséggondozás',
    },
    {
      role: 'Booking & Casting Desk',
      focus: 'Ügyfélkapcsolatok, projekt-egyeztetés és casting koordináció',
    },
    {
      role: 'Creative Direction',
      focus: 'Kreatív koncepciók, stílustanácsadás és vizuális irányítás',
    },
    {
      role: 'Studio Production Lead',
      focus: 'TwoFrame Studio technikai és produkciós összehangolás',
    },
  ];

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        
        {/* Hero / Brand Story */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>A TwoFrame Agency Története</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            Képviselet, amit a tartalomgyártás <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-white to-purple-200">
              és a vizuális kultúra inspirál.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light leading-relaxed mb-6">
            A <strong className="text-white font-semibold">TwoFrame Agency</strong> a TwoFrame Studio modell- és talent képviseleti divíziója. Azért jött létre, hogy a tehetségek felkutatását, fejlesztését és közvetítését szorosan összekapcsolja a professzionális vizuális tartalomgyártással.
          </p>

          <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
            A TwoFrame Studio vizuális tartalmak és kreatív produkciók készítéséből indult. A TwoFrame Agency ezt a szemléletet bővíti ki a modellképviselet területére: így egy olyan rendszert hozunk létre, ahol a tehetséggondozás és a vizuális produkció kölcsönösen támogatják egymást.
          </p>
        </div>

        {/* Philosophy & Values */}
        <section>
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
              Értékeink
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Amiben hiszünk
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="p-6 sm:p-7 rounded-3xl bg-[#0f0f14] border border-zinc-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-purple-950/50 border border-purple-800/40 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Powered by TwoFrame Studio Section */}
        <section className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-[#141022] via-[#0d0d12] to-[#08080a] border border-purple-900/40 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-purple-300 text-xs font-mono uppercase tracking-wider">
                <span>Márkakapcsolat</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Powered by TwoFrame Studio
              </h2>

              <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
                Az Agency mögött ugyanaz a kreatív háttér áll, amely fotó-, videó- és vizuális tartalmakat készít előadóknak, eseményeknek és márkáknak.
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                Ez a szinergia biztosítja, hogy a hozzánk érkező modellek professzionális stúdiókörnyezetben fejlődhessenek, az ügyfelek pedig a casting mellett a teljes vizuális megvalósítást egy kézből kapják meg.
              </p>

              <div className="pt-2">
                <a
                  href="https://twoframe.hu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-100 text-zinc-950 hover:bg-white font-semibold text-sm transition-all shadow-lg"
                >
                  <span>TwoFrame Studio megnyitása</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800 text-center space-y-4">
              <div className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                KREATÍV HÁLÓZAT
              </div>
              <div className="text-2xl font-bold text-white">
                Studio + Agency
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Fotó · Videó · Casting · Kampányok · Modellmenedzsment
              </p>
            </div>
          </div>
        </section>

        {/* Agency Desk & Team Architecture */}
        <section>
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
              Struktúra & Működés
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ügynökségi Csapat & Divíziók
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl font-light">
              Minden megkeresést dedikált szakterületi koordinációval kezelünk.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamPositions.map((item, idx) => (
              <div
                key={item.role}
                className="p-6 rounded-2xl bg-[#0f0f14] border border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-mono text-purple-400 mb-2">
                    DIVÍZIÓ 0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {item.role}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">
                    {item.focus}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-800/60 text-[10px] text-zinc-500 font-mono">
                  TwoFrame Agency Desk
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTAs */}
        <section className="text-center pt-8 border-t border-zinc-800/80">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Csatlakozz vagy dolgozz velünk
          </h3>
          <p className="text-sm text-zinc-400 mb-8 max-w-lg mx-auto">
            Akár új arcként jelentkeznél, akár a következő kampányodhoz keresel karaktert, a TwoFrame Agency nyitva áll.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/jelentkezes" variant="purple" size="lg">
              <Sparkles className="w-4 h-4" />
              <span>Jelentkezés modellnek</span>
            </Button>
            <Button href="/kapcsolat" variant="outline" size="lg">
              <span>Kapcsolatfelvétel</span>
            </Button>
          </div>
        </section>

      </div>
    </div>
  );
}
