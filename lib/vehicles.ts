// Vehicle taxonomy derived from the product slugs observed on the live store.
// Search-by-vehicle is the killer feature the Tokopedia etalase view can't do.

export interface Vehicle {
  slug: string;
  brand: VehicleBrand;
  model: string;
  /** Engine/trim variants seen in product slugs. */
  variants?: string[];
  /** Vehicle class for filtering. */
  segment: "truk-ringan" | "pickup" | "suv" | "mpv" | "city-car" | "sedan";
  /** Short note shown on vehicle card. */
  blurb?: string;
}

export type VehicleBrand =
  | "Isuzu"
  | "Mitsubishi"
  | "Hino"
  | "Toyota"
  | "Daihatsu"
  | "Suzuki"
  | "Nissan";

export const BRANDS: VehicleBrand[] = [
  "Isuzu",
  "Mitsubishi",
  "Hino",
  "Toyota",
  "Daihatsu",
  "Suzuki",
  "Nissan",
];

export const VEHICLES: Vehicle[] = [
  // Isuzu — commercial light truck workhorses.
  {
    slug: "isuzu-elf",
    brand: "Isuzu",
    model: "Elf",
    variants: ["NKR66", "NHR-55", "NLR-55"],
    segment: "truk-ringan",
    blurb: "Truk ringan paling banyak dicari di pasar Indonesia.",
  },
  { slug: "isuzu-d-max", brand: "Isuzu", model: "D-Max", segment: "pickup" },

  // Mitsubishi.
  {
    slug: "mitsubishi-canter",
    brand: "Mitsubishi",
    model: "Colt Diesel / Canter",
    variants: ["PS110", "PS120", "PS125", "PS136"],
    segment: "truk-ringan",
    blurb: "Colt Diesel / Canter — bagian rem & bahan bakar lengkap.",
  },
  {
    slug: "mitsubishi-triton",
    brand: "Mitsubishi",
    model: "Triton",
    variants: ["HDX", "All New 2016+"],
    segment: "pickup",
  },
  {
    slug: "mitsubishi-pajero-sport",
    brand: "Mitsubishi",
    model: "Pajero Sport",
    variants: ["Dakar"],
    segment: "suv",
  },

  // Hino.
  {
    slug: "hino-dutro",
    brand: "Hino",
    model: "Dutro",
    variants: ["HT130"],
    segment: "truk-ringan",
  },

  // Toyota — passenger heavy hitters.
  {
    slug: "toyota-hilux",
    brand: "Toyota",
    model: "Hilux",
    variants: ["Single Cabin", "Double Cabin", "Vigo", "Revo 2.5"],
    segment: "pickup",
  },
  {
    slug: "toyota-innova",
    brand: "Toyota",
    model: "Innova / Reborn",
    variants: ["2.0 Bensin", "Diesel"],
    segment: "mpv",
  },
  {
    slug: "toyota-fortuner",
    brand: "Toyota",
    model: "Fortuner",
    variants: ["VRZ"],
    segment: "suv",
  },
  {
    slug: "toyota-avanza",
    brand: "Toyota",
    model: "Avanza",
    segment: "mpv",
    blurb: "MPV paling laris se-Indonesia.",
  },
  {
    slug: "toyota-kijang",
    brand: "Toyota",
    model: "Kijang",
    variants: ["Super 5K KF40", "Grand 5K 1.5cc", "Grand 5K 1.8cc", "Kapsul 7K"],
    segment: "mpv",
  },
  {
    slug: "toyota-calya-sigra",
    brand: "Toyota",
    model: "Calya / Sigra",
    variants: ["Manual"],
    segment: "mpv",
  },
  {
    slug: "toyota-agya-ayla",
    brand: "Toyota",
    model: "Agya / Ayla",
    variants: ["Manual", "1.2 Matic"],
    segment: "city-car",
  },
  {
    slug: "toyota-vios-yaris",
    brand: "Toyota",
    model: "Vios / Yaris",
    variants: ["All New"],
    segment: "sedan",
  },
  {
    slug: "toyota-rush-terios",
    brand: "Toyota",
    model: "Rush / Terios",
    segment: "suv",
  },

  // Daihatsu.
  {
    slug: "daihatsu-xenia",
    brand: "Daihatsu",
    model: "Xenia",
    segment: "mpv",
  },
  {
    slug: "daihatsu-taft",
    brand: "Daihatsu",
    model: "Taft / Rocky / Feroza / Hiline",
    variants: ["GT", "F70"],
    segment: "suv",
  },

  // Suzuki.
  {
    slug: "suzuki-apv",
    brand: "Suzuki",
    model: "APV / Mega Carry",
    segment: "mpv",
  },
  {
    slug: "suzuki-futura",
    brand: "Suzuki",
    model: "Futura / T120SS",
    segment: "pickup",
  },
  {
    slug: "suzuki-carry",
    brand: "Suzuki",
    model: "Carry",
    variants: ["ST100 Extra"],
    segment: "pickup",
  },
  {
    slug: "suzuki-ertiga-xl7",
    brand: "Suzuki",
    model: "Ertiga / XL7",
    variants: ["All New"],
    segment: "mpv",
  },

  // Nissan.
  {
    slug: "nissan-march",
    brand: "Nissan",
    model: "March",
    variants: ["K13"],
    segment: "city-car",
  },
];

export const getVehicle = (slug: string) =>
  VEHICLES.find((v) => v.slug === slug);

export const vehiclesByBrand = (): Record<VehicleBrand, Vehicle[]> => {
  const out = Object.fromEntries(BRANDS.map((b) => [b, [] as Vehicle[]])) as
    Record<VehicleBrand, Vehicle[]>;
  for (const v of VEHICLES) out[v.brand].push(v);
  return out;
};

export const SEGMENT_LABEL: Record<Vehicle["segment"], string> = {
  "truk-ringan": "Truk Ringan",
  pickup: "Pickup",
  suv: "SUV",
  mpv: "MPV",
  "city-car": "City Car",
  sedan: "Sedan",
};
