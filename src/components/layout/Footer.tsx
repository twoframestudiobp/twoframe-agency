import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Globe } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050507] border-t border-zinc-800/80 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="group inline-flex flex-col items-start focus:outline-none mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                    TwoFrame
                  </span>
                  <span className="text-2xl font-light tracking-wide text-purple-400">
                    Agency
                  </span>
                </div>
                <span className="text-xs font-medium tracking-[0.2em] text-zinc-400 group-hover:text-zinc-300 transition-colors uppercase">
                  by TwoFrame Studio
                </span>
              </Link>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mb-6">
                Modell- és talent képviselet a TwoFrame Studio kreatív hátterével. Karakterek és tehetségek professzionális vizuális produkcióval támogatva.
              </p>
            </div>

            {/* Studio Ecosystem Box */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 max-w-sm">
              <div className="text-xs font-semibold text-white uppercase tracking-wider mb-1 flex items-center justify-between">
                <span>TwoFrame Ökoszisztéma</span>
                <span className="text-[10px] text-purple-400 font-mono">STUDIO + AGENCY</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                Kreatív fotó-, videó- és kampányprodukció a TwoFrame Studio bázisán.
              </p>
              <a
                href="https://twoframe.hu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-purple-300 hover:text-purple-200 transition-colors"
              >
                <span>TwoFrame Studio megnyitása</span>
                <ArrowUpRight className="w-3 h-3 text-purple-400" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-widest mb-4">
              Navigáció
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 hover:text-white transition-colors text-sm inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Inquiries & Contact */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-widest mb-4">
                Elérhetőség & Casting
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2.5 text-zinc-300">
                  <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Budapest, Magyarország</span>
                </li>
                <li className="flex items-center gap-2.5 text-zinc-300">
                  <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-purple-300 transition-colors">
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-zinc-300">
                  <svg className="w-4 h-4 text-purple-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                  <a
                    href="https://instagram.com/twoframe"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-purple-300 transition-colors"
                  >
                    @twoframe
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-800/60">
              <p className="text-xs text-zinc-500">
                Budapest idózóna (CET/CEST) · Megkeresések fogadása munkanapokon
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <span>© {currentYear} TwoFrame Agency — by TwoFrame Studio.</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-zinc-400">Minden jog fenntartva.</span>
          </div>

          <div className="flex items-center gap-5">
            <Link href="/adatkezeles" className="hover:text-zinc-200 transition-colors">
              Adatkezelési tájékoztató
            </Link>
            <span className="text-zinc-600">·</span>
            <Link href="/aszf" className="hover:text-zinc-200 transition-colors">
              ÁSZF
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
