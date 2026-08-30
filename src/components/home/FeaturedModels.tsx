import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { getFeaturedModels } from '@/data/models';
import ModelCard from '@/components/ui/ModelCard';
import Button from '@/components/ui/Button';

export default function FeaturedModels() {
  const featuredModels = getFeaturedModels();

  return (
    <section className="py-20 sm:py-28 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-purple-400 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>TwoFrame Válogatás</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Kiemelt arcok
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-sm text-zinc-400 max-w-sm hidden lg:block">
              Divat-, kampány- és reklámprojektekre elérhető, naprakész portfólióval rendelkező modelljeink.
            </p>
            <Button href="/modellek" variant="outline" size="md">
              <span>Összes modell ({featuredModels.length}+)</span>
              <ArrowRight className="w-4 h-4 text-purple-400" />
            </Button>
          </div>
        </div>

        {/* Model Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredModels.map((model, index) => (
            <ModelCard key={model.slug} model={model} priority={index < 2} />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-10 text-center sm:hidden">
          <Button href="/modellek" variant="outline" size="md" className="w-full">
            <span>Összes modell megtekintése</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

      </div>
    </section>
  );
}
