import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Általános Szerződési Feltételek | TwoFrame Agency — by TwoFrame Studio',
  description: 'TwoFrame Agency általános szerződési és együttműködési feltételek.',
};

export default function TermsPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-purple-400" />
          <span>Vissza a főoldalra</span>
        </Link>

        <div className="p-8 sm:p-12 rounded-3xl bg-[#0e0e13] border border-zinc-800 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/50 border border-purple-800/40 flex items-center justify-center text-purple-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-purple-400 tracking-wider">
                Jogi & Működési Feltételek
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Általános Szerződési Feltételek (ÁSZF)
              </h1>
            </div>
          </div>

          <div className="prose prose-invert max-w-none text-sm text-zinc-400 space-y-4 pt-4 border-t border-zinc-800 leading-relaxed">
            <p>
              A <strong>TwoFrame Agency</strong> a TwoFrame Studio modell- és talent képviseleti divíziójaként működik.
            </p>

            <h2 className="text-base font-semibold text-white pt-2">
              1. Jelentkezés és Képviselet
            </h2>
            <p>
              A weboldalon keresztül történő jelentkezés elküldése nem jelent automatikus felvételt, sem pedig kötelező érvényű képviseleti szerződés létrejöttét. A képviseleti feltételeket minden esetben egyedi, írásos szerződés rögzíti a felvételt nyert talentekkel.
            </p>

            <h2 className="text-base font-semibold text-white pt-2">
              2. Ügyfél Megbízások és Casting
            </h2>
            <p>
              A weboldalon keresztül indított ajánlatkérések nem minősülnek végleges megrendelésnek. A konkrét munkafeltételek, felhasználási jogok (buyout, run-time, médiafelületek) és díjazások egyedi árajánlat és megbízási szerződés formájában kerülnek elfogadásra.
            </p>

            <h2 className="text-base font-semibold text-white pt-2">
              3. Szellemi Tulajdon és Portfólió Anyagok
            </h2>
            <p>
              A weboldalon megjelenő fotók, vizuális anyagok és grafikai elemek a TwoFrame Studio és a TwoFrame Agency szellemi tulajdonát képezik, azok engedély nélküli másolása és kereskedelmi célú felhasználása tilos.
            </p>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 mt-6">
              <em>Megjegyzés: Jelen dokumentum struktúraként szolgál. A hatályos jogszabályoknak megfelelő teljes körű ÁSZF a végleges cégadatokkal a hivatalos induláskor kerül publikálásra.</em>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
