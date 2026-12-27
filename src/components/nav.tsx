"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/parler", label: "Parler" },
  { href: "/respirer", label: "Respirer" },
  { href: "/humeur", label: "Humeur" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigation principale" className="flex items-center gap-0.5 sm:gap-1 text-sm sm:text-[15px]">
      {LINKS.map((l) => {
        const active = pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`px-1.5 min-[375px]:px-2.5 sm:px-3 py-1.5 rounded-full transition-colors ${
              active ? "bg-ink text-paper" : "text-ink-soft hover:text-ink hover:bg-mist"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
      <Link
        href="/urgence"
        aria-current={pathname === "/urgence" ? "page" : undefined}
        className="ml-0.5 sm:ml-1 px-1.5 min-[375px]:px-2.5 sm:px-3 py-1.5 rounded-full border border-clay/50 text-clay hover:bg-clay-soft transition-colors"
      >
        Urgence
      </Link>
    </nav>
  );
}
