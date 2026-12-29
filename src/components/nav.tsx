"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/respirer", label: "Respirer" },
  { href: "/parler", label: "Parler" },
  { href: "/humeur", label: "Humeur" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigation principale" className="barre efface">
      {LINKS.map((l) => {
        const active = pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className="barre-lien"
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
