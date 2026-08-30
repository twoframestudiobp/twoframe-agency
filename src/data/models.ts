export interface ModelMeasurements {
  bust?: number;
  waist?: number;
  hips?: number;
  chest?: number;
}

export type ModelGender = 'women' | 'men' | 'talent';

export type ModelCategoryType = 'fashion' | 'commercial' | 'editorial' | 'talent' | 'lifestyle';

export interface Model {
  slug: string;
  name: string;
  category: string;
  categoryType: ModelCategoryType;
  gender: ModelGender;
  location: string;
  height: number; // in cm
  measurements?: ModelMeasurements;
  shoeSize?: number; // EU size
  hairColor?: string;
  eyeColor?: string;
  coverImage: string;
  images: string[];
  featured: boolean;
  instagram?: string;
  bio?: string;
  availability?: string;
  tags: string[];
}

export const MODELS_DATA: Model[] = [
  {
    slug: 'laura-b',
    name: 'Laura B.',
    category: 'Fashion & Editorial',
    categoryType: 'fashion',
    gender: 'women',
    location: 'Budapest',
    height: 179,
    measurements: {
      bust: 84,
      waist: 61,
      hips: 89,
    },
    shoeSize: 39,
    hairColor: 'Sötétbarna',
    eyeColor: 'Zöld',
    coverImage: '/agency/models/laura-b-1.svg',
    images: [
      '/agency/models/laura-b-1.svg',
      '/agency/models/laura-b-2.svg',
      '/agency/models/laura-b-3.svg',
    ],
    featured: true,
    bio: 'Karakteres, határozott jelenlét és finom gesztusok. Erős editorial fókusz, magabiztos stúdió- és lookbook tapasztalat.',
    availability: 'Elérhető divat- és kampányprojektekre',
    tags: ['High Fashion', 'Editorial', 'Lookbook', 'Runway'],
  },
  {
    slug: 'milan-k',
    name: 'Milán K.',
    category: 'Commercial & Editorial',
    categoryType: 'editorial',
    gender: 'men',
    location: 'Budapest / Bécs',
    height: 187,
    measurements: {
      chest: 98,
      waist: 79,
      hips: 95,
    },
    shoeSize: 44,
    hairColor: 'Fekete',
    eyeColor: 'Barna',
    coverImage: '/agency/models/milan-k-1.svg',
    images: [
      '/agency/models/milan-k-1.svg',
      '/agency/models/milan-k-2.svg',
      '/agency/models/milan-k-3.svg',
    ],
    featured: true,
    bio: 'Modern, urbánus karakter kiemelkedő kameraérzékkel. Reklámkampányokban és editorial anyagokban egyaránt sokoldalú.',
    availability: 'Elérhető belföldi és nemzetközi projektekre',
    tags: ['Commercial', 'Editorial', 'Campaign', 'Urban'],
  },
  {
    slug: 'sophie-v',
    name: 'Sophie V.',
    category: 'High Fashion & Campaign',
    categoryType: 'fashion',
    gender: 'women',
    location: 'Budapest',
    height: 177,
    measurements: {
      bust: 82,
      waist: 59,
      hips: 88,
    },
    shoeSize: 38,
    hairColor: 'Világosszőke',
    eyeColor: 'Kék',
    coverImage: '/agency/models/sophie-v-1.svg',
    images: [
      '/agency/models/sophie-v-1.svg',
      '/agency/models/sophie-v-2.svg',
      '/agency/models/sophie-v-3.svg',
    ],
    featured: true,
    bio: 'Klasszikus és kortárs divat találkozása. Finom arcvonalak, kiemelkedő mozgáskultúra és magazin szintű vizuális jelenlét.',
    availability: 'Elérhető divatbemutatókra és lookbookokra',
    tags: ['High Fashion', 'Campaign', 'Beauty', 'Minimal'],
  },
  {
    slug: 'david-r',
    name: 'Dávid R.',
    category: 'Commercial & Fitness',
    categoryType: 'commercial',
    gender: 'men',
    location: 'Budapest',
    height: 185,
    measurements: {
      chest: 102,
      waist: 81,
      hips: 97,
    },
    shoeSize: 43,
    hairColor: 'Sötétszőke',
    eyeColor: 'Kék',
    coverImage: '/agency/models/david-r-1.svg',
    images: [
      '/agency/models/david-r-1.svg',
      '/agency/models/david-r-2.svg',
      '/agency/models/david-r-3.svg',
    ],
    featured: false,
    bio: 'Dinamikus, sportos és energikus kisugárzás. Ideális aktív életmód, sportmárkák és modern kereskedelmi kampányok számára.',
    availability: 'Elérhető reklámfilmekre és fotózásokra',
    tags: ['Commercial', 'Athletic', 'Lifestyle', 'Campaign'],
  },
  {
    slug: 'emma-t',
    name: 'Emma T.',
    category: 'Talent & Content',
    categoryType: 'talent',
    gender: 'talent',
    location: 'Budapest',
    height: 173,
    measurements: {
      bust: 85,
      waist: 64,
      hips: 91,
    },
    shoeSize: 38,
    hairColor: 'Vörösesbarna',
    eyeColor: 'Mogyoróbarna',
    coverImage: '/agency/models/emma-t-1.svg',
    images: [
      '/agency/models/emma-t-1.svg',
      '/agency/models/emma-t-2.svg',
      '/agency/models/emma-t-3.svg',
    ],
    featured: true,
    bio: 'Kreatív előadó, természetes közvetlenség és digitális tartalomkészítési affinitás. Erős személyes jelenlét.',
    availability: 'Elérhető tartalomgyártási és márka-együttműködésekre',
    tags: ['Talent', 'Content Creator', 'Lifestyle', 'Gen-Z'],
  },
  {
    slug: 'bence-m',
    name: 'Bence M.',
    category: 'Fashion & Runway',
    categoryType: 'fashion',
    gender: 'men',
    location: 'Budapest / Milánó',
    height: 189,
    measurements: {
      chest: 96,
      waist: 77,
      hips: 93,
    },
    shoeSize: 45,
    hairColor: 'Barna',
    eyeColor: 'Szürke',
    coverImage: '/agency/models/bence-m-1.svg',
    images: [
      '/agency/models/bence-m-1.svg',
      '/agency/models/bence-m-2.svg',
      '/agency/models/bence-m-3.svg',
    ],
    featured: false,
    bio: 'Kifejező arccsont, határozott kifutó-járás és konceptuális divatérzék. Avantgárd és prémium márkák kedvelt karaktere.',
    availability: 'Elérhető kifutóra és nemzetközi divathetekre',
    tags: ['Runway', 'High Fashion', 'Avantgarde', 'Editorial'],
  },
  {
    slug: 'nora-s',
    name: 'Nóra S.',
    category: 'Commercial & Beauty',
    categoryType: 'commercial',
    gender: 'women',
    location: 'Budapest',
    height: 175,
    measurements: {
      bust: 86,
      waist: 62,
      hips: 90,
    },
    shoeSize: 38.5,
    hairColor: 'Gesztenyebarna',
    eyeColor: 'Zöldesbarna',
    coverImage: '/agency/models/nora-s-1.svg',
    images: [
      '/agency/models/nora-s-1.svg',
      '/agency/models/nora-s-2.svg',
      '/agency/models/nora-s-3.svg',
    ],
    featured: false,
    bio: 'Kiváló bőrkép, természetes mosoly és közvetlen kameraélmény. Szépségipari, natúrkozmetikai és lifestyle kampányok ideális arca.',
    availability: 'Elérhető szépség- és reklámfotózásokra',
    tags: ['Beauty', 'Commercial', 'Skin', 'Lifestyle'],
  },
  {
    slug: 'alex-p',
    name: 'Alex P.',
    category: 'Talent & Character',
    categoryType: 'talent',
    gender: 'talent',
    location: 'Budapest',
    height: 181,
    measurements: {
      chest: 95,
      waist: 78,
      hips: 92,
    },
    shoeSize: 42,
    hairColor: 'Platinaszőke',
    eyeColor: 'Kék',
    coverImage: '/agency/models/alex-p-1.svg',
    images: [
      '/agency/models/alex-p-1.svg',
      '/agency/models/alex-p-2.svg',
      '/agency/models/alex-p-3.svg',
    ],
    featured: false,
    bio: 'Egyedi stílus, színészi érzékenység és karakteres arckifejezések. Videóklipek, művészeti projektek és narratív kampányok talentje.',
    availability: 'Elérhető kreatív és előadói projektekre',
    tags: ['Character', 'Acting', 'Creative', 'Alternative'],
  },
];

export function getFeaturedModels(): Model[] {
  return MODELS_DATA.filter((model) => model.featured);
}

export function getModelBySlug(slug: string): Model | undefined {
  return MODELS_DATA.find((model) => model.slug === slug);
}

export function getAllModelSlugs(): string[] {
  return MODELS_DATA.map((model) => model.slug);
}
