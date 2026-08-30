'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Mail,
  MapPin,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Building2,
  UserCheck,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import Button from '@/components/ui/Button';
import ClientInquiryForm from '@/components/forms/ClientInquiryForm';

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<'client' | 'talent'>('client');
  const [talentContactSent, setTalentContactSent] = useState(false);
  const [talentForm, setTalentForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleTalentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTalentContactSent(true);
  };

  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Elérhetőség & Kapcsolat</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4">
            Kapcsolatfelvétel
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-light leading-relaxed">
            Válaszd ki a megkeresésed típusát, hogy közvetlenül az illetékes csapathoz juthasson az üzeneted.
          </p>
        </div>

        {/* 2-Way Route Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Option 1: Ügyfél / Casting megkeresés */}
          <button
            type="button"
            onClick={() => setActiveTab('client')}
            className={`p-6 sm:p-8 rounded-3xl text-left transition-all duration-300 border flex flex-col justify-between cursor-pointer ${
              activeTab === 'client'
                ? 'bg-[#12121a] border-purple-500 shadow-xl shadow-purple-950/30 ring-1 ring-purple-500/40'
                : 'bg-[#0e0e13] border-zinc-800 hover:border-zinc-700'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-950/60 border border-purple-800/60 flex items-center justify-center mb-6 text-purple-300">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-1">
                MÁRKÁK & ÜGYNÖKSÉGEK
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Casting & Modell Ajánlatkérés
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                Kampányhoz, fotózáshoz vagy rendezvényhez keresel modellt? Töltsd ki a casting briefet az azonnali egyeztetéshez.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center gap-2 text-xs font-semibold text-purple-300">
              <span>{activeTab === 'client' ? 'Űrlap megnyitva' : 'Kiválasztás és űrlap megnyitása'}</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>

          {/* Option 2: Modell / Talent jelentkezés */}
          <div
            className={`p-6 sm:p-8 rounded-3xl text-left transition-all duration-300 border flex flex-col justify-between ${
              activeTab === 'talent'
                ? 'bg-[#12121a] border-purple-500 shadow-xl shadow-purple-950/30'
                : 'bg-[#0e0e13] border-zinc-800'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 text-purple-300">
                <UserCheck className="w-6 h-6" />
              </div>
              <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1">
                LEENDŐ ÉS MEGLÉVŐ TALENTEK
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Modell Jelentkezés & Kérdések
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed font-light mb-6">
                Szeretnél a TwoFrame Agency modellje lenni? Töltsd ki a dedikált jelentkezési űrlapot a fotóid feltöltésével.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-zinc-800">
              <Button href="/jelentkezes" variant="purple" size="md" className="w-full sm:w-auto">
                <Sparkles className="w-4 h-4" />
                <span>Ugrás a Modell Jelentkezésre</span>
              </Button>
              <button
                type="button"
                onClick={() => setActiveTab('talent')}
                className="px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-300 border border-zinc-800 transition-colors"
              >
                Egyéb kérdésem van
              </button>
            </div>
          </div>

        </div>

        {/* Dynamic Form Area Based on Selected Tab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Main Form (8 cols) */}
          <div className="lg:col-span-8">
            {activeTab === 'client' ? (
              <ClientInquiryForm />
            ) : (
              <div className="p-6 sm:p-10 rounded-3xl bg-[#0e0e13] border border-zinc-800 shadow-2xl">
                {talentContactSent ? (
                  <div className="text-center py-10 space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-purple-400 mx-auto" />
                    <h3 className="text-2xl font-bold text-white">Üzenet elküldve!</h3>
                    <p className="text-sm text-zinc-400 max-w-sm mx-auto">
                      Hamarosan válaszolunk a megadott elérhetőségen.
                    </p>
                    <button
                      type="button"
                      onClick={() => setTalentContactSent(false)}
                      className="px-4 py-2 bg-zinc-800 text-xs text-white rounded-lg"
                    >
                      Új üzenet
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleTalentSubmit} className="space-y-5">
                    <div className="border-b border-zinc-800 pb-4">
                      <h3 className="text-xl font-bold text-white">
                        Általános Talent Üzenetküldés
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1">
                        Ha nem jelentkezési lapot küldesz, hanem kérdésed van a képviseletről vagy folyamatokról.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-300 mb-1">Név *</label>
                        <input
                          type="text"
                          required
                          value={talentForm.name}
                          onChange={(e) => setTalentForm({ ...talentForm, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-zinc-950 rounded-xl text-sm text-white border border-zinc-800 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-300 mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={talentForm.email}
                          onChange={(e) => setTalentForm({ ...talentForm, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-zinc-950 rounded-xl text-sm text-white border border-zinc-800 focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Tárgy</label>
                      <input
                        type="text"
                        value={talentForm.subject}
                        onChange={(e) => setTalentForm({ ...talentForm, subject: e.target.value })}
                        placeholder="pl. Kérdés a casting folyamatról"
                        className="w-full px-3.5 py-2.5 bg-zinc-950 rounded-xl text-sm text-white border border-zinc-800 focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1">Üzenet *</label>
                      <textarea
                        required
                        rows={4}
                        value={talentForm.message}
                        onChange={(e) => setTalentForm({ ...talentForm, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-zinc-950 rounded-xl text-sm text-white border border-zinc-800 focus:outline-none focus:border-purple-500 resize-none"
                      />
                    </div>

                    <Button type="submit" variant="purple" size="md" className="w-full justify-center">
                      <Send className="w-4 h-4" />
                      <span>Üzenet elküldése</span>
                    </Button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Contact Details Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0f0f14] border border-zinc-800 space-y-6">
              <h3 className="text-lg font-bold text-white">
                Közvetlen Kapcsolat
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Iroda & Stúdió Bázis</strong>
                    <span className="text-zinc-400">Budapest, Magyarország</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-medium">Email</strong>
                    <a href={`mailto:${siteConfig.contact.email}`} className="text-purple-300 hover:text-purple-200">
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                  <div>
                    <strong className="text-white block font-medium">Instagram</strong>
                    <a
                      href="https://instagram.com/twoframe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white"
                    >
                      @twoframe
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 text-xs text-zinc-500">
                Időzóna: Europe/Budapest (CET/CEST) <br />
                Megkeresések feldolgozása: 24–48 órán belül
              </div>
            </div>

            {/* TwoFrame Studio Quick Box */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-950/30 to-zinc-900/60 border border-purple-800/30 space-y-3">
              <div className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                PRODUKCIÓS HÁTTÉR
              </div>
              <h4 className="text-base font-bold text-white">
                TwoFrame Studio
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Fotó-, videó- és kreatív produkciós szolgáltatások a TwoFrame Studióval.
              </p>
              <a
                href="https://twoframe.hu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 hover:text-purple-200 pt-1"
              >
                <span>twoframe.hu megnyitása</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
