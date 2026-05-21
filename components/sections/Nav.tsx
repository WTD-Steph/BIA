import Link from "next/link";
import { Logo } from "../Logo";
import { NAV_LINKS, ROUTES, TOKOPEDIA_STORE_URL } from "@/lib/links";

export function Nav() {
  return (
    <nav className="sticky top-0 z-30 border-b border-steel-light/60 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={ROUTES.home} aria-label="BIA — Berkat Import Asia" className="shrink-0">
          <Logo height={28} variant="navy" />
        </Link>
        <div className="hidden gap-7 text-sm font-medium md:flex">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-ink hover:text-navy">
              {l.label}
            </Link>
          ))}
        </div>
        <a
          href={TOKOPEDIA_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-deep"
        >
          Toko Tokopedia
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
