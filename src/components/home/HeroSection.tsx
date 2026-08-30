import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Compass, ShieldCheck } from 'lucide-react';
import Button from '@/components/ui/Button';
import { getAssetPath } from '@/lib/utils';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[450px] bg-purple-900/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-purple-950/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text & CTA Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Subtle Brand Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-purple-500/30 text-purple-300 text-xs font-medium mb-6 shadow-sm shadow-purple-950/30">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              <span>TwoFrame Agency — by TwoFrame Studio</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6">
              Arcok. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-white to-purple-200">
                Karakterek.
              </span> <br />
              Lehetőségek.
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed max-w-2xl mb-8">
              Modell- és talent képviselet a <strong className="font-semibold text-white">TwoFrame Studio</strong> kreatív hátterével. Összekapcsoljuk a talentumokat a legújabb divat-, reklám- és digitális kampányokkal.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-10">
              <Button href="/jelentkezes" variant="purple" size="lg">
                <Sparkles className="w-4 h-4" />
                <span>Jelentkezem modellnek</span>
              </Button>
              <Button href="/modellek" variant="outline" size="lg">
                <span>Modellek megtekintése</span>
                <ArrowRight className="w-4 h-4 text-purple-400" />
              </Button>
            </div>

            {/* Quick Metrics / Value Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-800/80 w-full">
              <div>
                <div className="text-xs font-mono uppercase text-zinc-400 mb-0.5">Képviselet</div>
                <div className="text-sm font-semibold text-white">Fashion & Commercial</div>
              </div>
              <div>
                <div className="text-xs font-mono uppercase text-zinc-400 mb-0.5">Produkció</div>
                <div className="text-sm font-semibold text-white">TwoFrame Studio</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-xs font-mono uppercase text-zinc-400 mb-0.5">Bázis</div>
                <div className="text-sm font-semibold text-white">Budapest</div>
              </div>
            </div>

          </div>

          {/* Right Visual Area: Editorial Hero Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Editorial Card */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl shadow-purple-950/20 group">
                <Image
                  src={getAssetPath('/agency/editorial/hero-editorial.svg')}
                  alt="TwoFrame Agency Editorial Look"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent opacity-90" />

                {/* Floating Comp Card Card Overlay */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-purple-400 uppercase tracking-wider">
                      TALENT & MODEL DIVISION
                    </div>
                    <div className="text-sm font-bold text-white">
                      TwoFrame Agency Portfolio
                    </div>
                  </div>
                  <Link
                    href="/modellek"
                    className="p-2 rounded-xl bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white transition-colors border border-purple-500/30"
                    aria-label="Modellek megtekintése"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Decorative Corner Badge */}
              <div className="absolute -top-4 -right-4 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#14141a] border border-purple-800/40 text-xs text-zinc-300 shadow-lg">
                <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                <span className="font-medium">Studio Verified Faces</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
