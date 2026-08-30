import React from 'react';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import { getAssetPath } from '@/lib/utils';

export default function ForClientsSection() {
  const targetAudience = [
    'Divat- és lifestyle márkák',
    'Kreatív- és reklámügynökségek',
    'Fotósok és vizuális rendezők',
    'Film- és videóprodukciók',
    'Esemény- és divatbemutató szervezők',
    'Digitális kampányok & lookbook projektek',
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#08080a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-6">
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-3 block">
              Márkáknak & Ügynökségeknek
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
              Arcot keresel a következő projektedhez?
            </h2>

            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed mb-8">
              Legyen szó lookbook fotózásról, reklámfilmről, kifutóról vagy digitális kampányról, a TwoFrame Agency segít megtalálni a tökéletes karaktert. Igény esetén a teljes vizuális produkciót lebonyolítjuk a TwoFrame Studióval.
            </p>

            {/* Target Audience List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-10">
              {targetAudience.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Button href="/ugyfeleknek" variant="purple" size="lg">
                <Sparkles className="w-4 h-4" />
                <span>Castingot indítok</span>
              </Button>
              <Button href="/kapcsolat" variant="outline" size="lg">
                <MessageSquare className="w-4 h-4 text-purple-400" />
                <span>Írj nekünk</span>
              </Button>
            </div>
          </div>

          {/* Right Column Banner Card */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl group">
              <Image
                src={getAssetPath('/agency/editorial/campaign-casting.svg')}
                alt="TwoFrame Agency Casting & Client Services"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-black/30 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-white/10">
                <div className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-1">
                  SZEMÉLYRE SZABOTT AJÁNLAT
                </div>
                <div className="text-sm font-semibold text-white mb-2">
                  Gyors casting feedback és transzparens együttműködés
                </div>
                <p className="text-xs text-zinc-400">
                  Küldd el a projekt brieffet, és 24-48 órán belül elküldjük a válogatott arcok listáját.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
