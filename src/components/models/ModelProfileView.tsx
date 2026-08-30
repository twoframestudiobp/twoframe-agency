'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Model } from '@/data/models';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  MapPin,
  MessageSquare,
  Sparkles,
  ChevronLeft,
  Share2,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ModelInquiryModal from '@/components/models/ModelInquiryModal';
import { getAssetPath } from '@/lib/utils';

interface ModelProfileViewProps {
  model: Model;
  prevSlug?: string;
  nextSlug?: string;
}

export default function ModelProfileView({
  model,
  prevSlug,
  nextSlug,
}: ModelProfileViewProps) {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-12">
          <Link
            href="/modellek"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-purple-400" />
            <span>Vissza a modellekhez</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors text-xs flex items-center gap-1.5 cursor-pointer"
              title="Profil link másolása"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{copied ? 'Másolva!' : 'Megosztás'}</span>
            </button>

            {prevSlug && (
              <Link
                href={`/modellek/${prevSlug}`}
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                aria-label="Előző modell"
              >
                <ChevronLeft className="w-4 h-4" />
              </Link>
            )}
            {nextSlug && (
              <Link
                href={`/modellek/${nextSlug}`}
                className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
                aria-label="Következő modell"
              >
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Main Profile Grid: Images on Left, Specifications on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Gallery Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Primary Main Visual */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
              <Image
                src={getAssetPath(model.images[selectedImageIndex] || model.coverImage)}
                alt={`${model.name} — TwoFrame Agency portfólió`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-all duration-300"
              />

              <div className="absolute top-4 left-4">
                <Badge variant="purple" size="md">
                  {model.category}
                </Badge>
              </div>

              <div className="absolute bottom-4 right-4 px-3 py-1 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-xs font-mono text-zinc-300">
                LOOK {selectedImageIndex + 1} / {model.images.length}
              </div>
            </div>

            {/* Thumbnail Selectors */}
            {model.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {model.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-900 border transition-all cursor-pointer ${
                      selectedImageIndex === idx
                        ? 'border-purple-500 ring-2 ring-purple-500/30'
                        : 'border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={getAssetPath(img)}
                      alt={`${model.name} fotó ${idx + 1}`}
                      fill
                      sizes="20vw"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Portfolio Studio Note */}
            <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-xs text-zinc-400 flex items-center justify-between">
              <span>Produkció: TwoFrame Studio</span>
              <span className="font-mono text-purple-400/80">BUDAPEST COMP-CARD</span>
            </div>
          </div>

          {/* Model Meta / Card Column (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Header & Category */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-purple-400">
                  TwoFrame Representation
                </span>
                <span className="text-zinc-600">·</span>
                <span className="text-xs text-zinc-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  {model.location}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
                {model.name}
              </h1>

              <p className="text-base text-zinc-400 font-light">
                {model.category}
              </p>
            </div>

            {/* CTA Buttons Box */}
            <div className="p-5 rounded-2xl bg-[#0f0f14] border border-purple-900/30 shadow-xl space-y-3">
              <Button
                variant="purple"
                size="lg"
                onClick={() => setInquiryModalOpen(true)}
                className="w-full justify-center"
              >
                <Sparkles className="w-4 h-4" />
                <span>Érdeklődöm róla</span>
              </Button>

              <Button
                href="/ugyfeleknek"
                variant="outline"
                size="md"
                className="w-full justify-center"
              >
                <MessageSquare className="w-4 h-4 text-purple-400" />
                <span>Casting / együttműködés</span>
              </Button>

              {model.availability && (
                <div className="pt-2 text-center text-xs text-zinc-400 flex items-center justify-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{model.availability}</span>
                </div>
              )}
            </div>

            {/* Key Measurements & Physical Characteristics */}
            <div className="p-6 rounded-2xl bg-[#111116] border border-zinc-800">
              <h2 className="text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-4">
                Paraméterek & Méretek
              </h2>

              <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                <div className="border-b border-zinc-800/80 pb-2">
                  <span className="text-zinc-500 text-xs block font-mono">MAGASSÁG</span>
                  <span className="text-white font-semibold">{model.height} cm</span>
                </div>

                {model.measurements?.bust && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">MELL</span>
                    <span className="text-white font-semibold">{model.measurements.bust} cm</span>
                  </div>
                )}

                {model.measurements?.chest && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">MELLKAS</span>
                    <span className="text-white font-semibold">{model.measurements.chest} cm</span>
                  </div>
                )}

                {model.measurements?.waist && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">DERÉK</span>
                    <span className="text-white font-semibold">{model.measurements.waist} cm</span>
                  </div>
                )}

                {model.measurements?.hips && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">CSÍPŐ</span>
                    <span className="text-white font-semibold">{model.measurements.hips} cm</span>
                  </div>
                )}

                {model.shoeSize && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">CIPŐMÉRET</span>
                    <span className="text-white font-semibold">EU {model.shoeSize}</span>
                  </div>
                )}

                {model.hairColor && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">HAJSZÍN</span>
                    <span className="text-white font-semibold">{model.hairColor}</span>
                  </div>
                )}

                {model.eyeColor && (
                  <div className="border-b border-zinc-800/80 pb-2">
                    <span className="text-zinc-500 text-xs block font-mono">SZEMSZÍN</span>
                    <span className="text-white font-semibold">{model.eyeColor}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bio / Description */}
            {model.bio && (
              <div className="p-6 rounded-2xl bg-[#111116] border border-zinc-800">
                <h2 className="text-xs font-semibold text-zinc-300 uppercase tracking-widest mb-3">
                  Karakter & Tapasztalat
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed font-light">
                  {model.bio}
                </p>
              </div>
            )}

            {/* Tags / Style Chips */}
            <div className="flex flex-wrap gap-2">
              {model.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 font-mono"
                >
                  #{tag}
                </span>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* Direct Inquiry Modal */}
      <ModelInquiryModal
        model={model}
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
      />
    </div>
  );
}
