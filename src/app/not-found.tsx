import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16 bg-[#08080a] px-4 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/50 border border-purple-800/40 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>404 — Oldal Nem Található</span>
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white font-serif">
          404
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 font-light">
          A keresett oldal nem található vagy áthelyezésre került.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href="/" variant="purple" size="md">
            <ArrowLeft className="w-4 h-4" />
            <span>Vissza a főoldalra</span>
          </Button>
          <Button href="/modellek" variant="outline" size="md">
            <span>Modellek böngészése</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
