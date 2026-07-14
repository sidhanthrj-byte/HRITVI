"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const WORLDS = [
  { href: "/", label: "Home" },
  { href: "/talk", label: "Talk" },
  { href: "/atlas", label: "Atlas" },
  { href: "/journey", label: "Journey" },
  { href: "/mind", label: "Mind" },
  { href: "/memory", label: "Memory" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <nav className="float">
      {WORLDS.map((w) => (
        <Link
          key={w.href}
          href={w.href}
          className={path === w.href ? "active" : ""}
        >
          {w.label}
        </Link>
      ))}
    </nav>
  );
}
