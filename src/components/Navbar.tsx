"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Button from "./Button";
import { ChevronDownIcon, MenuIcon, CloseIcon } from "./icons";

export const NAV_LINKS = [
  { label: "Xəbərlər", href: "/" },
  { label: "Poçt", href: "/poct" },
  { label: "Bulud", href: "/" },
  { label: "Təqvim", href: "/" },
  { label: "Dəstək", href: "/destek" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="relative z-20 w-full bg-white shadow-[0px_2px_20px_0px_rgba(214,214,214,0.25)]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 md:h-[76px] md:px-20 md:py-0">
      <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
        <Image src="/images/logo.svg" alt="Amail.az" width={147} height={36} priority className="h-7 w-auto sm:h-9" />
      </Link>

      <nav className="hidden items-center gap-8 lg:flex">
        {NAV_LINKS.map((link) => {
          const isActive = link.href !== "/" && pathname.startsWith(link.href);
          return (
            <Link
              key={link.label}
              href={link.href}
              className={`relative font-poppins text-base font-medium ${
                isActive ? "text-brand-green-accent" : "text-text-primary hover:text-brand-green"
              }`}
            >
              {link.label}
              {isActive && (
                <span className="absolute -bottom-1 left-0 h-[1.5px] w-full bg-brand-green-accent" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="hidden items-center gap-5 sm:flex">
        <Link href="/giris">
          <Button variant="filled">Daxil ol</Button>
        </Link>
        <Link href="/qeydiyyat/ad-soyad">
          <Button variant="outline">Qeydiyyat</Button>
        </Link>
        <button
          type="button"
          className="flex items-center gap-1 font-poppins text-base font-normal text-text-primary"
        >
          AZ <ChevronDownIcon />
        </button>
      </div>

      <button
        type="button"
        onClick={() => setMenuOpen((o) => !o)}
        aria-label={menuOpen ? "Menyunu bağla" : "Menyunu aç"}
        className="text-text-primary sm:hidden"
      >
        {menuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon />}
      </button>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full flex flex-col gap-1 border-t border-border-light bg-white px-4 py-4 shadow-md sm:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 font-poppins text-base font-medium text-text-primary hover:bg-section-bg"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-3 border-t border-border-light pt-3">
            <Link href="/giris" onClick={() => setMenuOpen(false)}>
              <Button variant="filled" fullWidth>
                Daxil ol
              </Button>
            </Link>
            <Link href="/qeydiyyat/ad-soyad" onClick={() => setMenuOpen(false)}>
              <Button variant="outline" fullWidth>
                Qeydiyyat
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
