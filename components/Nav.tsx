"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Today" },
  { href: "/log", label: "+ Log" },
  { href: "/entries", label: "Entries" },
  { href: "/participants", label: "People" },
  { href: "/weekly", label: "Weekly" },
  { href: "/tags", label: "Tags" },
  { href: "/notes", label: "Notes" },
];

export function Nav() {
  const path = usePathname();
  if (path === "/login") return null;
  const isActive = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand">
          HRITVI
        </Link>
        <nav className="nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} data-active={isActive(l.href)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
