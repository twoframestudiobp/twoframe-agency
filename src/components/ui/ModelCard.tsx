import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Model } from '@/data/models';
import { ArrowRight, MapPin } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { getAssetPath } from '@/lib/utils';

interface ModelCardProps {
  model: Model;
  priority?: boolean;
}

export default function ModelCard({ model, priority = false }: ModelCardProps) {
  return (
    <Link
      href={`/modellek/${model.slug}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#101014] border border-zinc-800/90 hover:border-purple-600/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-950/20"
    >
      {/* Image Container with 4:5 Portrait Aspect Ratio */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-zinc-900">
        <Image
          src={getAssetPath(model.coverImage)}
          alt={`${model.name} — TwoFrame Agency modell`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradient Overlay for Editorial Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-black/20 opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Category & Height Badge Top Row */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <Badge variant="purple" size="sm">
            {model.gender === 'women' ? 'Nő' : model.gender === 'men' ? 'Férfi' : 'Talent'}
          </Badge>
          <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-zinc-300 border border-white/10">
            {model.height} cm
          </span>
        </div>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <span className="px-4 py-2 rounded-full bg-zinc-900/90 backdrop-blur-md text-xs font-semibold text-white border border-purple-500/40 shadow-xl flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <span>Profil megtekintése</span>
            <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
          </span>
        </div>
      </div>

      {/* Model Information Area */}
      <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow bg-gradient-to-b from-[#101014] to-[#0d0d10]">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
              {model.name}
            </h3>
            <span className="text-xs text-zinc-400 flex items-center gap-1 shrink-0">
              <MapPin className="w-3 h-3 text-purple-400" />
              <span>{model.location}</span>
            </span>
          </div>

          <p className="text-xs text-zinc-400 font-medium tracking-wide mb-3">
            {model.category}
          </p>
        </div>

        {/* Tags Row */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800/80">
          {model.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-zinc-400 font-mono uppercase bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-800"
            >
              {tag}
            </span>
          ))}
          {model.shoeSize && (
            <span className="text-[10px] text-zinc-400 font-mono bg-zinc-900/80 px-2 py-0.5 rounded border border-zinc-800">
              EU {model.shoeSize}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
