// Central link constants. Replace placeholders when the founder confirms.

export const TOKOPEDIA_STORE_URL = "https://www.tokopedia.com/berkatimport";
export const TOKOPEDIA_PRODUCT_LIST_URL =
  "https://www.tokopedia.com/berkatimport/product";

// TODO(founder): real WhatsApp number for the shop. Falls back to wa.me homepage.
export const WA_NUMBER = ""; // e.g. "6281234567890"
export const WA_URL = WA_NUMBER
  ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
      "Halo BIA, saya mau tanya sparepart"
    )}`
  : "https://wa.me/";

// TODO(founder): confirm contact email.
export const CONTACT_EMAIL = "hello@berkatimportasia.com";

export const ROUTES = {
  home: "/",
  kategori: "/kategori",
  kategoriDetail: (slug: string) => `/kategori/${slug}`,
  mobil: "/mobil",
  mobilDetail: (slug: string) => `/mobil/${slug}`,
  produk: "/produk",
  produkDetail: (slug: string) => `/produk/${slug}`,
  tentang: "/tentang",
  kontak: "/kontak",
} as const;

export const NAV_LINKS = [
  { label: "Cari per Mobil", href: ROUTES.mobil },
  { label: "Cari per Kategori", href: ROUTES.kategori },
  { label: "Tentang", href: ROUTES.tentang },
  { label: "Kontak", href: ROUTES.kontak },
];

export const tokopediaEtalaseUrl = (alias: string) =>
  `https://www.tokopedia.com/berkatimport/etalase/${alias}`;
