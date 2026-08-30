'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Upload,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Info,
  Camera,
  Sun,
  Shield,
  X,
  FileCheck,
} from 'lucide-react';
import Button from '@/components/ui/Button';

interface PhotoSlot {
  id: 'portrait' | 'fullbody' | 'profile' | 'extra';
  label: string;
  sublabel: string;
  required: boolean;
}

export default function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [age, setAge] = useState<string>('');
  
  // Local state for photo uploads (UI state / client preview)
  const [photos, setPhotos] = useState<{ [key: string]: { name: string; previewUrl: string } | null }>({
    portrait: null,
    fullbody: null,
    profile: null,
    extra: null,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    height: '',
    hairColor: '',
    eyeColor: '',
    instagram: '',
    tiktok: '',
    experience: '',
    bio: '',
    acceptedTerms: false,
  });

  const photoSlots: PhotoSlot[] = [
    {
      id: 'portrait',
      label: 'Közeli Portré (Arckép)',
      sublabel: 'Természetes fény, szemkontaktus a kamerával',
      required: true,
    },
    {
      id: 'fullbody',
      label: 'Teljes Alak',
      sublabel: 'Egyenes testtartás, egyszerű szabású ruha',
      required: true,
    },
    {
      id: 'profile',
      label: 'Profil / Oldalnézet',
      sublabel: 'Az arcél és arccsont bemutatása',
      required: true,
    },
    {
      id: 'extra',
      label: 'Opcionális Extra Fotó',
      sublabel: 'Mosolygós, kreatív vagy korábbi tesztkép',
      required: false,
    },
  ];

  const handlePhotoSelect = (slotId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotos((prev) => ({
        ...prev,
        [slotId]: { name: file.name, previewUrl: url },
      }));
    }
  };

  const removePhoto = (slotId: string) => {
    setPhotos((prev) => ({
      ...prev,
      [slotId]: null,
    }));
  };

  const parsedAge = parseInt(age, 10);
  const isMinor = !isNaN(parsedAge) && parsedAge < 18 && parsedAge > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptedTerms) {
      alert('Kérjük, fogadd el a jelentkezési nyilatkozatot a folytatáshoz.');
      return;
    }

    setLoading(true);

    // Mock clean async submission (in production this posts to API route)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 100, behavior: 'smooth' });
    }, 700);
  };

  return (
    <div className="space-y-16">
      
      {/* 1. Natural Photo Guidance Banner ("Nem kell profi fotó") */}
      <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#121218] via-[#0f0f14] to-[#0a0a0e] border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Camera className="w-3.5 h-3.5" />
            <span>Fotózási Útmutató</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Nem kell profi fotó.
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-8">
            A jelentkezéshez elegendő egy egyszerű okostelefonnal készített fotósorozat. Nem a drága stúdióképeket keressük, hanem a természetes karakteredet.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
              <Sun className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Természetes fény</h3>
                <p className="text-xs text-zinc-400">Ablak felé fordulva, vaku és direkt napfény nélkül.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Filter nélkül</h3>
                <p className="text-xs text-zinc-400">Kérjük, ne használj arcszépítő vagy torzító effekteket.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
              <Camera className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Egyszerű háttér</h3>
                <p className="text-xs text-zinc-400">Sima fehér, szürke vagy egyszínű háttér előtt fotózva.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-start gap-3">
              <Shield className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1">Minimális smink</h3>
                <p className="text-xs text-zinc-400">Természetes arcbőr, smink nélkül vagy enyhe sminkben.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Application Form or Success State */}
      {submitted ? (
        <div className="p-8 sm:p-14 rounded-3xl bg-[#0f0f14] border border-purple-900/40 text-center max-w-2xl mx-auto space-y-6 shadow-2xl animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h3 className="text-3xl font-bold text-white">
            Köszönjük a jelentkezésedet!
          </h3>

          <p className="text-base text-zinc-300 leading-relaxed font-light">
            A jelentkezési adatlapod sikeresen beérkezett a TwoFrame Agency casting csapatához. Minden beküldött profilt egyedileg értékelünk. Amennyiben a portfóliód illeszkedik a futó projektekhez, hamarosan felvesszük veled a kapcsolatot.
          </p>

          <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 max-w-md mx-auto">
            Fontos: A jelentkezés elküldése nem jelent automatikus felvételt vagy szerződéskötést.
          </div>

          <div className="pt-4">
            <Button href="/modellek" variant="purple" size="md">
              <span>Modellek megtekintése</span>
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-12">
          
          {/* Section 1: Alapadatok (Required Basic Information) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0f0f14] border border-zinc-800 space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h3 className="text-lg font-bold text-white">1. Személyes Alapadatok</h3>
              <p className="text-xs text-zinc-400">Kérjük, töltsd ki a kötelező mezőket.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Teljes név *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="pl. Kiss Anna"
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
                  placeholder="anna@pelda.hu"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Telefonszám *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+36 30 123 4567"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Életkor *
                </label>
                <input
                  type="number"
                  required
                  min={14}
                  max={70}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="pl. 21"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Lakóhely / Város *
                </label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="pl. Budapest"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Magasság (cm) *
                </label>
                <input
                  type="number"
                  required
                  min={140}
                  max={215}
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  placeholder="pl. 178"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            {/* Minor Notice if age < 18 */}
            {isMinor && (
              <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 flex items-start gap-3 text-xs text-amber-200">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold block mb-0.5">Kiskorú jelentkezőkre vonatkozó tájékoztatás:</strong>
                  18 év alatti jelentkezők esetén a későbbi képviselethez és munkákhoz szülői vagy törvényes gondviselői hozzájárulás és jelenlét szükséges.
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Kép és Fotó Feltöltés (Photo Slots) */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0f0f14] border border-zinc-800 space-y-6">
            <div className="border-b border-zinc-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-white">2. Jelentkezési Fotók</h3>
                <p className="text-xs text-zinc-400">Töltsd fel a 3 alapkészletű fotót (természetes fény, filter nélkül).</p>
              </div>
              <span className="text-[11px] font-mono text-purple-400 bg-purple-950/50 px-2.5 py-1 rounded-md border border-purple-800/40">
                PNG / JPG (max. 10MB)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {photoSlots.map((slot) => {
                const photo = photos[slot.id];
                return (
                  <div
                    key={slot.id}
                    className="relative flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 overflow-hidden group hover:border-purple-700/50 transition-colors"
                  >
                    {/* Visual Area */}
                    <div className="relative aspect-[3/4] w-full bg-zinc-900 flex flex-col items-center justify-center p-4 text-center">
                      {photo ? (
                        <>
                          <Image
                            src={photo.previewUrl}
                            alt={slot.label}
                            fill
                            className="object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(slot.id)}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/70 text-zinc-300 hover:text-white transition-colors"
                            aria-label="Kép eltávolítása"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <div className="absolute bottom-2 left-2 right-2 p-1 rounded bg-black/60 backdrop-blur-sm text-[10px] font-mono text-emerald-400 flex items-center justify-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Kép kiválasztva</span>
                          </div>
                        </>
                      ) : (
                        <label
                          htmlFor={`file-${slot.id}`}
                          className="flex flex-col items-center justify-center w-full h-full cursor-pointer p-4 hover:bg-zinc-900/50 transition-colors"
                        >
                          <Upload className="w-7 h-7 text-zinc-500 group-hover:text-purple-400 transition-colors mb-2" />
                          <span className="text-xs font-semibold text-zinc-200 block mb-1">
                            {slot.label}
                          </span>
                          <span className="text-[10px] text-zinc-500 leading-tight">
                            {slot.sublabel}
                          </span>
                          {slot.required && (
                            <span className="text-[10px] text-purple-400 font-mono mt-2">
                              * Kötelező
                            </span>
                          )}
                          <input
                            id={`file-${slot.id}`}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handlePhotoSelect(slot.id, e)}
                            className="sr-only"
                          />
                        </label>
                      )}
                    </div>

                    <div className="p-2.5 bg-zinc-900/80 border-t border-zinc-800 text-[11px] text-zinc-400 text-center font-medium">
                      {slot.label}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800 text-xs text-zinc-400 flex items-center gap-2">
              <Info className="w-4 h-4 text-purple-400 shrink-0" />
              <span>
                A feltöltött képek a jelentkezés elbírálásához szükségesek. Nem publikáljuk őket nyilvánosan.
              </span>
            </div>
          </div>

          {/* Section 3: Opcionális Paraméterek & Bemutatkozás */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0f0f14] border border-zinc-800 space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h3 className="text-lg font-bold text-white">3. Megjelenés & Tapasztalat</h3>
              <p className="text-xs text-zinc-400">Opcionális kiegészítő adatok a pontosabb profilozáshoz.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Hajszín (opcionális)
                </label>
                <input
                  type="text"
                  value={formData.hairColor}
                  onChange={(e) => setFormData({ ...formData, hairColor: e.target.value })}
                  placeholder="pl. Sötétbarna"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Szemszín (opcionális)
                </label>
                <input
                  type="text"
                  value={formData.eyeColor}
                  onChange={(e) => setFormData({ ...formData, eyeColor: e.target.value })}
                  placeholder="pl. Kék"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Instagram profil (opcionális)
                </label>
                <input
                  type="text"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  placeholder="@felhasznalonev"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  TikTok profil (opcionális)
                </label>
                <input
                  type="text"
                  value={formData.tiktok}
                  onChange={(e) => setFormData({ ...formData, tiktok: e.target.value })}
                  placeholder="@felhasznalonev"
                  className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Korábbi modell / színészi / tartalomgyártói tapasztalat (opcionális)
              </label>
              <input
                type="text"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                placeholder="pl. Kisebb fotózások, videóklip, teljesen kezdő..."
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Rövid bemutatkozás *
              </label>
              <textarea
                required
                rows={4}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Pár mondat magadról: érdeklődési körök, sport, nyelvtudás, miért szeretnél a TwoFrame Agencyhez csatlakozni..."
                className="w-full px-4 py-3 bg-zinc-950 rounded-xl text-sm text-white placeholder-zinc-600 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
            </div>
          </div>

          {/* Section 4: Nyilatkozat & Beküldés */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0f0f14] border border-zinc-800 space-y-6">
            
            {/* Disclaimer */}
            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={formData.acceptedTerms}
                  onChange={(e) => setFormData({ ...formData, acceptedTerms: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded bg-zinc-950 border-zinc-800 text-purple-600 focus:ring-purple-500 cursor-pointer"
                />
                <span className="text-xs text-zinc-300 leading-relaxed">
                  Kijelentem, hogy a megadott adatok a valóságnak megfelelnek. Megértettem, hogy{' '}
                  <strong className="text-white">a jelentkezés elküldése nem jelent automatikus felvételt vagy szerződéskötést</strong>, és a beküldött anyagokat a TwoFrame Agency kizárólag szakmai elbírálásra használja fel.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-zinc-400 font-mono">
                * A csillaggal jelölt mezők kitöltése kötelező
              </span>
              <Button
                type="submit"
                variant="purple"
                size="lg"
                disabled={loading}
                className="w-full sm:w-auto min-w-[240px]"
              >
                <Sparkles className="w-4 h-4" />
                <span>{loading ? 'Jelentkezés küldése...' : 'Jelentkezés beküldése'}</span>
              </Button>
            </div>

          </div>

        </form>
      )}

    </div>
  );
}
