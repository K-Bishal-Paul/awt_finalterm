"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

/**
 * Static version of the header. Next.js shows it while the real Navbar
 * (which reads usePathname, i.e. the current URL) is being rendered.
 */
export function NavbarFallback() {
  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          Product Inventory
        </Link>
        <nav className={styles.links} aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function Navbar() {
  // usePathname only works in a Client Component, so this file starts with "use client".
  const pathname = usePathname();

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          Product Inventory
        </Link>

        <nav className={styles.links} aria-label="Main navigation">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? `${styles.link} ${styles.active}` : styles.link}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
