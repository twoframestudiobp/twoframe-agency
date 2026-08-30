import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import {
  Users,
  Camera,
  Film,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Sliders,
  Layers,
} from 'lucide-react';
import ClientInquiryForm from '@/components/forms/ClientInquiryForm';
import Button from '@/components/ui/Button';
import { getAssetPath } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Ügyfeleknek & Casting | TwoFrame Agency — by TwoFrame Studio',
  description:
    'A megfelelő arc a megfelelő projekthez. Modellközvetítés, casting és kreatív tartalomgyártás a TwoFrame Studio támogatásával.',
  keywords: [
    'casting ügynökség Budapest',
    'modell bérlés kampányhoz',
    'reklámmodell casting',
    'fashion lookbook modellek',
    'TwoFrame Studio casting',
  ],
};

export default function ClientsPage() {
  const servicesList = [
    {
      title: 'Modellközvetítés & Képviselet',
      description: 'Fashion, commercial, lookbook és kampányfotózásokhoz közvetítünk professzionálisan felkészített modelleket.',
      icon: Users,
    },
    {
      title: 'Célzott Casting & Pre-szűrés',
      description: 'A brief pontos elemzése után összeállítjuk a projektre legalkalmasabb arcok comp-card válogatását.',
      icon: Sliders,
    },
    {
      title: 'Commercial & Reklámfilmes Talentek',
      description: 'Karakteres, színészi affinitással és kameraérzékkel rendelkező tehetségek TV és online reklámokhoz.',
      icon: Film,
    },
    {
      title: 'Editorial & Fashion Runway',
      description: 'Kiemelkedő testalkatú és mozgáskultúrájú modellek divatbemutatókra, magazinokba és divathetekre.',
      icon: Sparkles,
    },
    {
      title: 'Event & Rendezvény Talent',
      description: 'Megbízható, reprezentatív hostess és rendezvényi arcok exkluzív márkaeseményekre és gálákra.',
      icon: Layers,
    },
    {
      title: 'Egyedi Casting Igények',
      description: 'Különleges karakterek, extrém lookok vagy speciális képességekkel rendelkező talentek felkutatása.',
      icon: Camera,
    },
  ];

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        
        {/* Page Hero */}
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Márkáknak, Ügynökségeknek & Produkcióknak</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            A megfelelő arc. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-white to-purple-200">
              A megfelelő projekthez.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-zinc-300 font-light leading-relaxed mb-8 max-w-2xl">
            A TwoFrame Agency leveszi a casting terhét a válladról. Naprakész portfóliókkal, azonnali elérhetőségi adatokkal és a TwoFrame Studio produkciós hátterével segítünk a megvalósításban.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href="#casting-form" variant="purple" size="lg">
              <Sparkles className="w-4 h-4" />
              <span>Casting ajánlatkérés</span>
            </Button>
            <Button href="/modellek" variant="outline" size="lg">
              <span>Modellek megtekintése</span>
            </Button>
          </div>
        </div>

        {/* Services Grid */}
        <section>
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2 block">
              Szolgáltatások
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Casting & Képviseleti Megoldások
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesList.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="p-6 sm:p-8 rounded-3xl bg-[#0f0f14] border border-zinc-800 hover:border-purple-600/40 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-800/50 flex items-center justify-center mb-6 group-hover:bg-purple-900/50 transition-colors">
                    <Icon className="w-6 h-6 text-purple-400 group-hover:text-purple-300 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-purple-200 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed font-light">
                    {srv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Kreatív Produkció Egy Helyen — TwoFrame Studio Connection */}
        <section className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-[#13111c] via-[#0e0e13] to-[#08080a] border border-purple-900/40 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-purple-300 text-xs font-mono uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Powered by TwoFrame Studio</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                Kreatív produkció egy helyen.
              </h2>

              <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
                Nemcsak az arcot biztosítjuk, hanem igény szerint a teljes kreatív megvalósítást is. A <strong className="text-white font-semibold">TwoFrame Studio</strong> infrastruktúráján keresztül egy kézből kapod meg a castingot és a komplett képalkotást:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                <div className="flex items-center gap-2 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Stúdió- és szabadtéri fotózás</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Kampányvideók & Reklámfilmek</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Social media & Lookbook anyagok</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Kreatív vizuális rendezés & utómunka</span>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href="https://twoframe.hu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-100 text-zinc-950 hover:bg-white font-semibold text-sm transition-all shadow-lg shadow-white/5"
                >
                  <span>TwoFrame Studio portfólió megtekintése</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-video sm:aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
                <Image
                  src={getAssetPath('/agency/editorial/studio-production.svg')}
                  alt="TwoFrame Studio Produkció"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

          </div>
        </section>

        {/* Pricing / Árazási Tájékoztató */}
        <section className="p-6 sm:p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-1">
              Transzparens, Projekt-Alapú Árazás
            </h3>
            <p className="text-sm text-zinc-400 max-w-xl">
              A modell díjazása a felhasználási jogoktól (usage), felületektől és időtartamtól függ. Nincsenek rejtett költségek: minden ajánlatot egyedileg, a pontos brief alapján kalkulálunk.
            </p>
          </div>
          <span className="px-4 py-2 rounded-xl bg-purple-950/50 border border-purple-800/50 text-purple-300 text-xs font-mono uppercase tracking-wider shrink-0">
            Egyedi ajánlat alapján
          </span>
        </section>

        {/* Casting Form Section Anchor */}
        <div id="casting-form">
          <ClientInquiryForm />
        </div>

      </div>
    </div>
  );
}
