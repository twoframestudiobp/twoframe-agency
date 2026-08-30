'use client';

import React, { useState, useMemo } from 'react';
import { Model, MODELS_DATA } from '@/data/models';
import ModelCard from '@/components/ui/ModelCard';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';

type FilterType = 'all' | 'women' | 'men' | 'talent' | 'fashion' | 'commercial';

export default function ModelDirectoryView() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHeight, setSelectedHeight] = useState<string>('all');

  const filterTabs: { id: FilterType; label: string }[] = [
    { id: 'all', label: 'Összes Arc' },
    { id: 'women', label: 'Nő' },
    { id: 'men', label: 'Férfi' },
    { id: 'talent', label: 'Talent & Karakter' },
    { id: 'fashion', label: 'Fashion & Runway' },
    { id: 'commercial', label: 'Commercial & Beauty' },
  ];

  const filteredModels = useMemo(() => {
    return MODELS_DATA.filter((model) => {
      // Filter tab
      if (activeFilter === 'women' && model.gender !== 'women') return false;
      if (activeFilter === 'men' && model.gender !== 'men') return false;
      if (activeFilter === 'talent' && model.gender !== 'talent' && model.categoryType !== 'talent') return false;
      if (activeFilter === 'fashion' && model.categoryType !== 'fashion') return false;
      if (activeFilter === 'commercial' && model.categoryType !== 'commercial') return false;

      // Height filter
      if (selectedHeight === '170-175' && (model.height < 170 || model.height > 175)) return false;
      if (selectedHeight === '176-182' && (model.height < 176 || model.height > 182)) return false;
      if (selectedHeight === '183+' && model.height < 183) return false;

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = model.name.toLowerCase().includes(query);
        const matchesLocation = model.location.toLowerCase().includes(query);
        const matchesCategory = model.category.toLowerCase().includes(query);
        const matchesTags = model.tags.some((t) => t.toLowerCase().includes(query));
        if (!matchesName && !matchesLocation && !matchesCategory && !matchesTags) {
          return false;
        }
      }

      return true;
    });
  }, [activeFilter, searchQuery, selectedHeight]);

  return (
    <div className="space-y-10">
      
      {/* Control Bar: Filters & Search */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#0f0f14] border border-zinc-800/80 shadow-xl space-y-5">
        
        {/* Top row: Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/30 border border-purple-500'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Bottom row: Search & Height Dropdown */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-zinc-800/60">
          
          {/* Search Input */}
          <div className="relative flex-grow max-w-md">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Keresés név, kategória, stílus alapján..."
              className="w-full pl-10 pr-9 py-2.5 bg-zinc-950/80 rounded-xl text-xs sm:text-sm text-white placeholder-zinc-500 border border-zinc-800 focus:outline-none focus:border-purple-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
                aria-label="Keresés törlése"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Height Filter & Results Count */}
          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" />
              <select
                value={selectedHeight}
                onChange={(e) => setSelectedHeight(e.target.value)}
                className="bg-zinc-950/80 border border-zinc-800 text-zinc-300 rounded-lg px-2.5 py-2 text-xs focus:outline-none focus:border-purple-500 cursor-pointer"
                aria-label="Magasság szerinti szűrés"
              >
                <option value="all">Minden magasság</option>
                <option value="170-175">170 – 175 cm</option>
                <option value="176-182">176 – 182 cm</option>
                <option value="183+">183 cm felett</option>
              </select>
            </div>

            <div className="font-mono px-3 py-1.5 rounded bg-zinc-900 border border-zinc-800/80 text-zinc-300">
              <span>{filteredModels.length} találat</span>
            </div>
          </div>

        </div>

      </div>

      {/* Grid of Model Cards */}
      {filteredModels.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {filteredModels.map((model, idx) => (
            <ModelCard key={model.slug} model={model} priority={idx < 4} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-4 rounded-2xl bg-zinc-900/30 border border-zinc-800/80">
          <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-3 opacity-60" />
          <h3 className="text-lg font-bold text-white mb-1">
            Nincs találat a megadott feltételekkel
          </h3>
          <p className="text-xs text-zinc-400 max-w-sm mx-auto mb-5">
            Próbáld meg törölni a keresést vagy válassz másik kategóriát.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
              setSelectedHeight('all');
            }}
            className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Szűrők visszaállítása
          </button>
        </div>
      )}

    </div>
  );
}
