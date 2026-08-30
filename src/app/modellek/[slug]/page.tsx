import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllModelSlugs, getModelBySlug, MODELS_DATA } from '@/data/models';
import ModelProfileView from '@/components/models/ModelProfileView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllModelSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelBySlug(slug);

  if (!model) {
    return {
      title: 'Modell Nem Található | TwoFrame Agency',
    };
  }

  return {
    title: `${model.name} — ${model.category} | TwoFrame Agency`,
    description: `${model.name} (${model.height} cm, ${model.location}) — TwoFrame Agency modell- és talent profil. Portfólió és casting megkeresés a TwoFrame Studióval.`,
    openGraph: {
      title: `${model.name} | TwoFrame Agency — by TwoFrame Studio`,
      description: `${model.name} — ${model.category} (${model.location}). TwoFrame Agency modell adatlap.`,
      images: [
        {
          url: model.coverImage,
          width: 800,
          height: 1000,
          alt: `${model.name} — TwoFrame Agency modell`,
        },
      ],
    },
  };
}

export default async function ModelDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const model = getModelBySlug(slug);

  if (!model) {
    notFound();
  }

  const currentIndex = MODELS_DATA.findIndex((m) => m.slug === slug);
  const prevSlug = currentIndex > 0 ? MODELS_DATA[currentIndex - 1].slug : undefined;
  const nextSlug = currentIndex < MODELS_DATA.length - 1 ? MODELS_DATA[currentIndex + 1].slug : undefined;

  return (
    <ModelProfileView
      model={model}
      prevSlug={prevSlug}
      nextSlug={nextSlug}
    />
  );
}
