// Featured products — pulled from the live Tokopedia store as a starter set.
// When the catalogue is wired to a real PIM, replace this constant.

export interface Product {
  slug: string;
  name: string;
  /** Indonesian rupiah, integer. */
  priceIdr: number;
  /** Number sold (Tokopedia "terjual" count at scrape time). */
  sold: number;
  /** Category slug — must match an entry in [[categories]]. */
  category: string;
  /** Vehicle slugs this part fits — must match entries in [[vehicles]]. */
  vehicles: string[];
  /** Deep link to the product page on Tokopedia. */
  tokopediaUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: "brake-pad-front-triton-pajero-sport",
    name: "Brake Pad Front Kampas Rem Depan Triton Pajero Sport",
    priceIdr: 138000,
    sold: 3,
    category: "piston-kaliper",
    vehicles: ["mitsubishi-triton", "mitsubishi-pajero-sport"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/brake-pad-front-kampas-rem-depan-triton-pajero-sport-1733717033503851739",
  },
  {
    slug: "gantungan-ban-serep-elf-nkr66",
    name: "Gantungan Ban Serep Isuzu Elf NKR66",
    priceIdr: 300000,
    sold: 0,
    category: "gantungan-ban",
    vehicles: ["isuzu-elf"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/gantungan-ban-serep-elf-nkr66-1735695233306887387",
  },
  {
    slug: "gantungan-ban-serep-canter-double",
    name: "Gantungan Ban Serep Canter PS110/PS125/PS136 Double",
    priceIdr: 300000,
    sold: 0,
    category: "gantungan-ban",
    vehicles: ["mitsubishi-canter"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/gantungan-ban-serep-canter-ps110-ps125-ps136-double-1735694982101566683",
  },
  {
    slug: "gantungan-ban-serep-hino-dutro-ht130",
    name: "Gantungan Ban Serep Hino Dutro HT130 Double",
    priceIdr: 300000,
    sold: 0,
    category: "gantungan-ban",
    vehicles: ["hino-dutro"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/gantungan-ban-serep-hino-dutro-ht130-double-1735694588846245083",
  },
  {
    slug: "piston-caliper-hilux-innova-2-0-bensin",
    name: "Piston Caliper Cakram Rem Depan Hilux Innova 2.0 Bensin",
    priceIdr: 60000,
    sold: 0,
    category: "piston-kaliper",
    vehicles: ["toyota-hilux", "toyota-innova"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/piston-caliper-cakram-rem-depan-hilux-innova-2-0-bensin-1735244888211424475",
  },
  {
    slug: "tank-unit-pelampung-carry-st100",
    name: "Tank Unit Pelampung Bensin Carry ST100 Extra",
    priceIdr: 85000,
    sold: 0,
    category: "pompa-bensin",
    vehicles: ["suzuki-carry"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/tank-unit-pelampung-bensin-fuel-tank-gauge-carry-st-100-extra-1735244765171320027",
  },
  {
    slug: "lower-arm-futura-t120ss-apv",
    name: "Lower Arm Assy Sayap Bawah Futura T120SS / APV",
    priceIdr: 125000,
    sold: 2,
    category: "ball-joint",
    vehicles: ["suzuki-futura", "suzuki-apv"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/lower-arm-assy-sayap-bawah-futura-t120ss-apv-1735244737628964059",
  },
  {
    slug: "tank-unit-pelampung-apv-futura-injeksi",
    name: "Tank Unit Pelampung Bensin APV / Futura Injeksi",
    priceIdr: 85000,
    sold: 0,
    category: "pompa-bensin",
    vehicles: ["suzuki-apv", "suzuki-futura"],
    tokopediaUrl:
      "https://www.tokopedia.com/berkatimport/tank-unit-pelampung-bensin-fuel-tank-gauge-apv-futura-injeksi-1735244588688442587",
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const productsByCategory = (categorySlug: string) =>
  PRODUCTS.filter((p) => p.category === categorySlug);

export const productsByVehicle = (vehicleSlug: string) =>
  PRODUCTS.filter((p) => p.vehicles.includes(vehicleSlug));

export const formatIdr = (n: number) =>
  "Rp" + n.toLocaleString("id-ID");
