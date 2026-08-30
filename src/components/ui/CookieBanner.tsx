'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Cookie, Check, X, Sliders, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const STORAGE_KEY = 'twoframe_agency_cookie_consent_v1';

export default function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        // Small delay for smooth entry
        const timer = setTimeout(() => setIsVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // LocalStorage access fallback
      setIsVisible(true);
    }
  }, []);

  const saveConsent = (prefs: CookiePreferences) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {
      console.error(e);
    }
    setIsVisible(false);
    setIsModalOpen(false);
  };

  const handleAcceptAll = () => {
    saveConsent({
      essential: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    });
  };

  const handleRejectNonEssential = () => {
    saveConsent({
      essential: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    });
  };

  const handleSaveCustom = () => {
    saveConsent({
      essential: true,
      analytics,
      marketing,
      timestamp: new Date().toISOString(),
    });
  };

  const reopenSettings = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setAnalytics(parsed.analytics ?? true);
        setMarketing(parsed.marketing ?? false);
      }
    } catch {}
    setIsModalOpen(true);
  };

  if (!mounted) return null;

  return (
    <>
      {/* Floating trigger button in bottom-left to reopen preferences */}
      {!isVisible && (
        <button
          type="button"
          onClick={reopenSettings}
          className="fixed bottom-4 left-4 z-40 p-2.5 rounded-full bg-zinc-900/90 hover:bg-zinc-800 text-zinc-400 hover:text-purple-300 border border-zinc-800 shadow-xl backdrop-blur-md transition-all duration-200 cursor-pointer group"
          aria-label="Süti beállítások megnyitása"
          title="Süti beállítások módosítása"
        >
          <Cookie className="w-4 h-4 text-purple-400 group-hover:rotate-12 transition-transform" />
        </button>
      )}

      {/* Main Cookie Banner at the bottom */}
      {isVisible && !isModalOpen && (
        <aside
          role="region"
          aria-label="Süti (cookie) értesítés és választás"
          className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-[#09090d]/95 backdrop-blur-xl border-t border-zinc-800/90 shadow-2xl animate-in slide-in-from-bottom duration-300"
        >
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            
            {/* Text & Icon */}
            <div className="flex items-start gap-3.5 max-w-3xl">
              <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/50 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                <Cookie className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white tracking-tight">
                    Sütik (Cookie-k) használata a TwoFrame Agency weboldalán
                  </h3>
                  <span className="text-[10px] font-mono text-purple-400 uppercase bg-purple-950/50 px-2 py-0.5 rounded border border-purple-800/40">
                    GDPR
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Weboldalunk sütiket használ a zavartalan működés biztosításához, a felhasználói élmény javításához és statisztikai elemzésekhez. A nem elengedhetetlen sütiket bármikor testreszabhatod.{' '}
                  <Link
                    href="/adatkezeles"
                    className="text-purple-300 hover:text-purple-200 underline decoration-purple-500/40 underline-offset-2"
                  >
                    Adatkezelési tájékoztató
                  </Link>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-300 border border-zinc-800 hover:border-zinc-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5 text-purple-400" />
                <span>Testreszabás</span>
              </button>

              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-300 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
              >
                Csak a szükségesek
              </button>

              <Button
                variant="purple"
                size="sm"
                onClick={handleAcceptAll}
                className="text-xs px-4 py-2"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Összes elfogadása</span>
              </Button>
            </div>

          </div>
        </aside>
      )}

      {/* Detailed Cookie Settings Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-[#0e0e14] border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-purple-950/60 border border-purple-800/40 flex items-center justify-center text-purple-400">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Süti (Cookie) Beállítások
                  </h3>
                  <p className="text-xs text-zinc-400">
                    Válaszd ki, milyen kategóriájú adatkezeléshez járulsz hozzá.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  if (localStorage.getItem(STORAGE_KEY)) {
                    setIsVisible(false);
                  }
                }}
                className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                aria-label="Bezárás"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cookie Categories */}
            <div className="space-y-4">
              
              {/* Essential */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      Szükséges Sütik
                    </h4>
                    <span className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                      Mindig aktív
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Ezek a sütik a weboldal alapvető funkcióihoz (biztonság, navigáció, űrlap állapotok) elengedhetetlenek.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={true}
                  disabled
                  className="mt-1 w-4 h-4 rounded text-purple-600 cursor-not-allowed opacity-70"
                />
              </div>

              {/* Analytics */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Analitikai Sütik
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Névtelen látogatottsági statisztikákat gyűjtenek, segítve a felhasználói élmény és a sebesség optimalizálását.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded bg-zinc-900 border-zinc-700 text-purple-600 focus:ring-purple-500 cursor-pointer"
                />
              </div>

              {/* Marketing */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800/80 flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Marketing & Kampány Sütik
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Segítenek a releváns kampányok és casting felhívások megjelenítésében külső felületeken.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded bg-zinc-900 border-zinc-700 text-purple-600 focus:ring-purple-500 cursor-pointer"
                />
              </div>

            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-semibold text-zinc-300 border border-zinc-800 transition-colors"
              >
                Mindent engedélyezek
              </button>

              <Button
                variant="purple"
                size="sm"
                onClick={handleSaveCustom}
                className="w-full sm:w-auto text-xs px-5 py-2.5"
              >
                <span>Beállítások mentése</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
