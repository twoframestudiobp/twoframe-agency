'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08080a]/90 backdrop-blur-md border-b border-zinc-800/80 py-3.5 shadow-xl shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Signature */}
          <Link href="/" className="group flex flex-col items-start focus:outline-none">
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                TwoFrame
              </span>
              <span className="text-xl sm:text-2xl font-light tracking-wide text-purple-400">
                Agency
              </span>
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.2em] text-zinc-400 group-hover:text-zinc-300 transition-colors uppercase -mt-0.5">
              by TwoFrame Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-md relative ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-purple-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="https://twoframe.hu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-zinc-400 hover:text-purple-300 transition-colors flex items-center gap-1 px-2.5 py-1.5 rounded border border-zinc-800/80 hover:border-purple-800/50 bg-zinc-900/40"
              title="TwoFrame Studio kreatív produkció"
            >
              <span>TwoFrame Studio</span>
              <ArrowUpRight className="w-3 h-3 text-purple-400" />
            </Link>

            <Button href="/jelentkezes" variant="purple" size="sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Jelentkezés</span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <Button href="/jelentkezes" variant="purple" size="sm" className="sm:hidden text-xs px-2.5 py-1.5">
              Jelentkezés
            </Button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-zinc-800/80 focus:outline-none"
              aria-label={isOpen ? 'Menü bezárása' : 'Menü megnyitása'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-[60px] bg-[#08080a]/98 backdrop-blur-xl border-b border-zinc-800 px-5 pt-4 pb-8 shadow-2xl transition-all animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2">
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 text-base font-medium rounded-lg transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-purple-950/30 text-purple-300 border border-purple-800/40'
                      : 'text-zinc-300 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-zinc-800/80 flex flex-col gap-3">
              <a
                href="https://twoframe.hu"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-lg text-xs font-medium text-zinc-400 bg-zinc-900/60 border border-zinc-800"
              >
                <span>TwoFrame Studio — Főoldal</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-purple-400" />
              </a>

              <Button href="/jelentkezes" variant="purple" size="md" className="w-full justify-center">
                <Sparkles className="w-4 h-4" />
                <span>Modell Jelentkezés</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
