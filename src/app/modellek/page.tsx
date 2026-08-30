import React from 'react';
import { Metadata } from 'next';
import ModelDirectoryView from '@/components/models/ModelDirectoryView';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Modellek | TwoFrame Agency — by TwoFrame Studio',
  description:
    'Fedezd fel a TwoFrame Agency modell- és talent adatbázisát. Divat, commercial, editorial és kifutó modellek közvetítése a TwoFrame Studio kreatív hátterével.',
  keywords: [
    'TwoFrame modellek',
    'modellügynökség Budapest',
    'divatmodellek',
    'commercial modellek',
    'kreatív talentek',
    'casting Budapest',
  ],
};

export default function ModelsPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TwoFrame Talent Directory</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4">
            Modellek & Talentek
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
            Válogatott arcok és karakterek divat-, kampány- és vizuális projektekhez. Minden portfólió mögött a TwoFrame Studio produkciós színvonala áll.
          </p>
        </div>

        {/* Directory View */}
        <ModelDirectoryView />

      </div>
    </div>
  );
}
