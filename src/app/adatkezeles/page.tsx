import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Adatkezelési Tájékoztató | TwoFrame Agency — by TwoFrame Studio',
  description: 'TwoFrame Agency adatkezelési tájékoztató és adatvédelmi elvek.',
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 bg-[#08080a] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-purple-400" />
          <span>Vissza a főoldalra</span>
        </Link>

        <div className="p-8 sm:p-12 rounded-3xl bg-[#0e0e13] border border-zinc-800 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/50 border border-purple-800/40 flex items-center justify-center text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-purple-400 tracking-wider">
                Jogi & Adatvédelmi Dokumentum
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Adatkezelési Tájékoztató
              </h1>
            </div>
          </div>

          <div className="prose prose-invert max-w-none text-sm text-zinc-400 space-y-4 pt-4 border-t border-zinc-800 leading-relaxed">
            <p>
              A <strong>TwoFrame Agency</strong> (a TwoFrame Studio modell- és talent képviseleti divíziója) elkötelezett a weboldal látogatói, a modellnek jelentkezők és az ügyfelek személyes adatainak védelme iránt a hatályos európai uniós (GDPR) és magyar jogszabályoknak megfelelően.
            </p>

            <h2 className="text-base font-semibold text-white pt-2">
              1. Kezelt Adatok Köre és Célja
            </h2>
            <p>
              A weboldalon keresztül történő modelljelentkezés (név, életkor, elérhetőségek, magasság, bemutatkozás és fotók) kizárólag a modellügynökségi szakmai alkalmasság megállapítására, valamint kapcsolatfelvételre kerül felhasználásra. Az ügyfél casting megkeresések adatai (név, cég, email, telefonszám, projekt részletei) a személyre szabott ajánlatadás célját szolgálják.
            </p>

            <h2 className="text-base font-semibold text-white pt-2">
              2. Kiskorúak Adatainak Védelme
            </h2>
            <p>
              18 év alatti jelentkezők esetén a TwoFrame Agency képviseleti szerződést vagy munkavégzést kizárólag a szülő vagy törvényes képviselő írásbeli hozzájárulásával és jóváhagyásával köt.
            </p>

            <h2 className="text-base font-semibold text-white pt-2">
              3. Adattovábbítás és Harmadik Felek
            </h2>
            <p>
              A jelentkezési fotók és személyes adatok nem kerülnek nyilvános publikálásra, és harmadik félnek kifejezett előzetes egyeztetés nélkül nem kerülnek átadásra.
            </p>

            <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs text-zinc-400 mt-6">
              <em>Megjegyzés: Jelen dokumentum a weboldal hivatalos indulásához előkészített tájékoztató struktúra. A végleges jogi szövegezés és az adatkezelő hivatalos cégadatai az élesítés során kerülnek rögzítésre.</em>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
