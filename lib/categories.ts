// Etalase (showcase) categories scraped from the live Tokopedia store.
// Source: tokopedia.com/berkatimport/product (May 2026 snapshot).

export type CategoryGroup =
  | "suspensi-kemudi"
  | "rem"
  | "bahan-bakar"
  | "starter"
  | "roda"
  | "alat-bantu"
  | "aksesoris"
  | "lainnya";

export const GROUP_LABEL: Record<CategoryGroup, string> = {
  "suspensi-kemudi": "Suspensi & Kemudi",
  rem: "Sistem Rem",
  "bahan-bakar": "Bahan Bakar",
  starter: "Starter & Engine",
  roda: "Roda & Mur",
  "alat-bantu": "Alat Bantu",
  aksesoris: "Aksesoris",
  lainnya: "Lainnya",
};

export interface Category {
  /** Slug used on our site. */
  slug: string;
  /** Display name as listed on Tokopedia. */
  name: string;
  /** Etalase alias on Tokopedia (used to deep-link to the showcase). */
  tokopediaAlias: string;
  /** Number of products in this etalase. */
  count: number;
  /** Functional group on our site. */
  group: CategoryGroup;
  /** Optional one-liner shown on category cards. */
  blurb?: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "stabilizer-link",
    name: "Stabilizer Link",
    tokopediaAlias: "stabilizer-link-link-stabil",
    count: 58,
    group: "suspensi-kemudi",
    blurb: "Link stabil untuk kontrol body roll dan handling.",
  },
  {
    slug: "tie-rod-end",
    name: "Tie Rod End",
    tokopediaAlias: "tie-rod-end",
    count: 49,
    group: "suspensi-kemudi",
    blurb: "Ujung tie rod untuk sistem kemudi yang presisi.",
  },
  {
    slug: "ball-joint",
    name: "Ball Joint",
    tokopediaAlias: "ball-joint",
    count: 47,
    group: "suspensi-kemudi",
    blurb: "Sendi peluru kaki-kaki, original-equivalent.",
  },
  {
    slug: "rack-end",
    name: "Rack End / Long Tie Rod End",
    tokopediaAlias: "rack-end-long-tie-rod-end",
    count: 35,
    group: "suspensi-kemudi",
    blurb: "Rack end & long tie rod untuk rack and pinion.",
  },
  {
    slug: "bushing",
    name: "Bushing",
    tokopediaAlias: "bushing",
    count: 10,
    group: "suspensi-kemudi",
  },
  {
    slug: "support-shock",
    name: "Support Shock",
    tokopediaAlias: "support-shock",
    count: 3,
    group: "suspensi-kemudi",
  },
  {
    slug: "idler-arm-assy",
    name: "Idler Arm Assy",
    tokopediaAlias: "idler-arm-assy",
    count: 6,
    group: "suspensi-kemudi",
  },

  {
    slug: "piston-kaliper",
    name: "Piston Kaliper",
    tokopediaAlias: "piston-kaliper",
    count: 40,
    group: "rem",
    blurb: "Piston caliper rem cakram, depan & belakang.",
  },

  {
    slug: "pompa-bensin",
    name: "Pompa Bensin / Solar / Filter Bensin",
    tokopediaAlias: "pompa-bensin-pompa-solar-filter-bensin",
    count: 38,
    group: "bahan-bakar",
    blurb: "Pompa & filter untuk sistem bensin dan diesel.",
  },
  {
    slug: "separator",
    name: "Separator",
    tokopediaAlias: "separator",
    count: 25,
    group: "bahan-bakar",
  },
  {
    slug: "body-fuel-filter",
    name: "Body Fuel Filter",
    tokopediaAlias: "body-fuel-filter",
    count: 7,
    group: "bahan-bakar",
  },

  {
    slug: "bendix-starter",
    name: "Bendix Starter",
    tokopediaAlias: "bendix-starter",
    count: 44,
    group: "starter",
    blurb: "Bendix dinamo starter untuk berbagai tipe mesin.",
  },

  {
    slug: "mur-roda",
    name: "Mur Roda",
    tokopediaAlias: "mur-roda",
    count: 9,
    group: "roda",
  },
  {
    slug: "baut-roda",
    name: "Baut Roda",
    tokopediaAlias: "baut-roda",
    count: 9,
    group: "roda",
  },
  {
    slug: "kunci-roda",
    name: "Kunci Roda",
    tokopediaAlias: "kunci-roda",
    count: 3,
    group: "roda",
  },

  {
    slug: "dongkrak",
    name: "Dongkrak",
    tokopediaAlias: "dongkrak",
    count: 21,
    group: "alat-bantu",
    blurb: "Dongkrak hidrolik & ulir untuk bengkel dan jalanan.",
  },
  {
    slug: "pompa-gemuk",
    name: "Pompa Gemuk / Grease Gun",
    tokopediaAlias: "pompa-gemuk-grease-gun",
    count: 2,
    group: "alat-bantu",
  },
  {
    slug: "gantungan-ban",
    name: "Gantungan Ban Serep",
    tokopediaAlias: "gantungan-ban",
    count: 14,
    group: "aksesoris",
    blurb: "Bracket gantungan ban serep untuk truk ringan.",
  },

  {
    slug: "filter-air-purifier",
    name: "Filter Air Purifier",
    tokopediaAlias: "filter-air-purifier",
    count: 4,
    group: "lainnya",
  },
  {
    slug: "selfie-stick",
    name: "Selfie Stick / Tripod / Lanyard",
    tokopediaAlias: "selfie-stick-tripod-lanyard",
    count: 3,
    group: "lainnya",
  },
  {
    slug: "nota-meja-elektrik",
    name: "Nota Meja Elektrik",
    tokopediaAlias: "nota-meja-elektrik",
    count: 2,
    group: "lainnya",
  },
];

export const getCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);

export const categoriesByGroup = (): Record<CategoryGroup, Category[]> => {
  const out = Object.fromEntries(
    (Object.keys(GROUP_LABEL) as CategoryGroup[]).map((g) => [g, [] as Category[]])
  ) as Record<CategoryGroup, Category[]>;
  for (const c of CATEGORIES) out[c.group].push(c);
  return out;
};
