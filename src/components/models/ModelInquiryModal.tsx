'use client';

import React, { useState } from 'react';
import { Model } from '@/data/models';
import { X, Send, CheckCircle2, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

interface ModelInquiryModalProps {
  model: Model;
  isOpen: boolean;
  onClose: () => void;
}

export default function ModelInquiryModal({ model, isOpen, onClose }: ModelInquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'campaign',
    projectDate: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate clean dispatch
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0e0e13] border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/40">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors"
          aria-label="Bezárás"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-full bg-purple-950/80 border border-purple-600/50 flex items-center justify-center mx-auto text-purple-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              Érdeklődés elküldve!
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mx-auto">
              Köszönjük megkeresésedet <strong className="text-zinc-200">{model.name}</strong> kapcsán. A TwoFrame Agency csapata hamarosan felveszi veled a kapcsolatot a megadott email címen.
            </p>
            <div className="pt-4">
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
              >
                Ablak bezárása
              </Button>
            </div>
          </div>
        ) : (
          <div>
            {/* Modal Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-400 uppercase tracking-widest mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Modell Érdeklődés & Casting</span>
              </div>
              <h2 className="text-2xl font-bold text-white">
                Érdeklődés: {model.name}
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Kérjük, add meg a projekted részleteit az elérhetőség és ajánlat egyeztetéséhez.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Kapcsolattartó neve *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Teljes név"
                    className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Cég / Márka neve
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Márka / Ügynökség"
                    className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Email cím *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@pelda.hu"
                    className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Telefonszám
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+36 ..."
                    className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Projekt típusa
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white border border-zinc-800 focus:outline-none focus:border-purple-500 cursor-pointer"
                  >
                    <option value="campaign">Kampányfotózás / Lookbook</option>
                    <option value="commercial">Reklámfilm / Videó</option>
                    <option value="fashion">Divatbemutató / Kifutó</option>
                    <option value="editorial">Editorial magazin</option>
                    <option value="other">Egyéb együttműködés</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1">
                    Tervezett dátum / időszak
                  </label>
                  <input
                    type="text"
                    value={formData.projectDate}
                    onChange={(e) => setFormData({ ...formData, projectDate: e.target.value })}
                    placeholder="pl. 2026. október eleje"
                    className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1">
                  Projekt rövid leírása / üzenet
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Projekt célja, helyszíne, felhasználás terjedelme..."
                  className="w-full px-3.5 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="purple"
                  size="md"
                  disabled={loading}
                  className="w-full justify-center"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Küldés folyamatban...' : 'Érdeklődés elküldése'}</span>
                </Button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
