'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles, Building2, Calendar, FileText } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ClientInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'commercial',
    projectDate: '',
    location: '',
    modelRequirements: '',
    description: '',
    budget: '',
    studioProductionNeeded: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="p-6 sm:p-10 rounded-3xl bg-[#0e0e13] border border-zinc-800 shadow-2xl">
      {submitted ? (
        <div className="text-center py-10 space-y-5 animate-in zoom-in-95 duration-200">
          <div className="w-16 h-16 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Köszönjük megkeresésedet!
          </h3>

          <p className="text-sm sm:text-base text-zinc-300 max-w-md mx-auto leading-relaxed font-light">
            A casting brief megérkezett hozzánk. Csapatunk 24-48 órán belül áttekinti az igényeket, és elküldi a projektjavaslatot vagy a válogatott modellcsomagot.
          </p>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData({
                  name: '',
                  company: '',
                  email: '',
                  phone: '',
                  projectType: 'commercial',
                  projectDate: '',
                  location: '',
                  modelRequirements: '',
                  description: '',
                  budget: '',
                  studioProductionNeeded: false,
                });
              }}
              className="px-5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              Új casting megkeresés küldése
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="border-b border-zinc-800 pb-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-400 uppercase tracking-widest mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Casting & Projekt Brief</span>
            </div>
            <h3 className="text-2xl font-bold text-white">
              Casting & Modell Ajánlatkérés
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Add meg a projekted részleteit, és személyre szabott casting válogatást állítunk össze.
            </p>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Kapcsolattartó neve *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Teljes név"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Cég / Márka neve *
              </label>
              <input
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Márka / Ügynökség / Produkció"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Email cím *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@ugyfel.hu"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Telefonszám
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+36 ..."
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          {/* Project Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Projekt típusa *
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white border border-zinc-800 focus:outline-none focus:border-purple-500 cursor-pointer"
              >
                <option value="commercial">Reklámkampány / Commercial</option>
                <option value="fashion">Divatfotózás / Lookbook</option>
                <option value="runway">Kifutó / Divatbemutató</option>
                <option value="video">Videóklip / Filmprodukció</option>
                <option value="event">Esemény / Host & Hostess talent</option>
                <option value="content">Digitális tartalomgyártás</option>
                <option value="other">Egyéb egyedi casting</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Tervezett dátum / időszak
              </label>
              <input
                type="text"
                value={formData.projectDate}
                onChange={(e) => setFormData({ ...formData, projectDate: e.target.value })}
                placeholder="pl. 2026. október közepe"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Helyszín
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="pl. Budapest stúdió / Külső helyszín"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          {/* Model Requirements & Project Brief */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Keresett modell(ek) / Karakter leírás
              </label>
              <input
                type="text"
                value={formData.modelRequirements}
                onChange={(e) => setFormData({ ...formData, modelRequirements: e.target.value })}
                placeholder="pl. 1 női modell (175+ cm, szőke) és 1 férfi karakter (25-30 év, szakáll)"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Rövid projektleírás & Felhasználás *
              </label>
              <textarea
                required
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="A kampány koncepciója, tervezett felhasználási felületek (online, print, billboard), forgatási napok száma..."
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Tervezett költségkeret (opcionális)
              </label>
              <input
                type="text"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="pl. Egyedi ajánlat / 500k - 1M HUF / Egyeztetés szerint"
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
          </div>

          {/* TwoFrame Studio Cross-Sell Checkbox */}
          <div className="p-4 rounded-2xl bg-purple-950/20 border border-purple-900/40">
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.studioProductionNeeded}
                onChange={(e) => setFormData({ ...formData, studioProductionNeeded: e.target.checked })}
                className="mt-1 w-4 h-4 rounded bg-zinc-950 border-zinc-800 text-purple-600 focus:ring-purple-500 cursor-pointer"
              />
              <div>
                <span className="text-sm font-semibold text-white block">
                  TwoFrame Studio kreatív produkció bevonása (Fotó / Videó / Stúdió)
                </span>
                <span className="text-xs text-zinc-400">
                  Jelöld be, ha a modellközvetítésen túl a fotózást, forgatást vagy utómunkát is a TwoFrame csapattal szeretnéd megvalósítani.
                </span>
              </div>
            </label>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-zinc-400 font-mono">
              Árképzés: Egyedi ajánlat alapján.
            </span>
            <Button
              type="submit"
              variant="purple"
              size="lg"
              disabled={loading}
              className="w-full sm:w-auto min-w-[220px]"
            >
              <Send className="w-4 h-4" />
              <span>{loading ? 'Küldés folyamatban...' : 'Casting kérés elküldése'}</span>
            </Button>
          </div>

        </form>
      )}
    </div>
  );
}
