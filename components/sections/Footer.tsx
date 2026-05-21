import Link from "next/link";
import { Logo } from "../Logo";
import {
  CONTACT_EMAIL,
  NAV_LINKS,
  ROUTES,
  TOKOPEDIA_STORE_URL,
  WA_URL,
} from "@/lib/links";
import { SHOP_STATS } from "@/lib/shop";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo height={28} variant="white" />
          <p className="mt-4 max-w-sm text-sm text-white/70">
            {SHOP_STATS.tagline} Kirim dari {SHOP_STATS.location}, sejak{" "}
            {SHOP_STATS.openSince}.
          </p>
        </div>
        <FooterCol
          h="Jelajah"
          items={NAV_LINKS.map((l) => ({ label: l.label, href: l.href }))}
        />
        <FooterCol
          h="Kontak"
          items={[
            { label: "WhatsApp", href: WA_URL, external: true },
            { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
            { label: "Lokasi & jam buka", href: ROUTES.kontak },
          ]}
        />
        <FooterCol
          h="Marketplace"
          items={[
            { label: "Tokopedia", href: TOKOPEDIA_STORE_URL, external: true },
          ]}
        />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-white/50">
          <span>
            © {new Date().getFullYear()} Berkat Import Asia. Semua merek &amp;
            model kendaraan adalah milik pemiliknya.
          </span>
          <span>{SHOP_STATS.badge} · Tokopedia</span>
        </div>
      </div>
    </footer>
  );
}

interface Item {
  label: string;
  href: string;
  external?: boolean;
}

function FooterCol({ h, items }: { h: string; items: Item[] }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-wider text-white">{h}</h4>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((it) =>
          it.external ? (
            <li key={it.label}>
              <a
                href={it.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-white"
              >
                {it.label}
              </a>
            </li>
          ) : (
            <li key={it.label}>
              <Link href={it.href} className="text-white/70 hover:text-white">
                {it.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
