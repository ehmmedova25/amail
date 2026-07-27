"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { NAV_LINKS } from "./Navbar";
import { SearchIcon, MenuIcon, CloseIcon } from "./icons";
import { useFetch } from "@/lib/hooks/useFetch";
import { getCurrentUser } from "@/lib/api/auth";

export default function NavbarAfterLogin() {
  const { data: user, loading } = useFetch(getCurrentUser, []);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    setMenuOpen(false);
    const trimmed = query.trim();
    router.push(trimmed ? `/poct?q=${encodeURIComponent(trimmed)}` : "/poct");
  }

  return (
    <header className="relative z-20 w-full bg-white shadow-[0px_2px_20px_0px_rgba(214,214,214,0.25)]">
      <div className="mx-auto flex h-auto min-h-[72px] max-w-[1440px] items-center gap-4 px-4 py-3 sm:px-5 sm:py-4 md:h-[76px] md:py-0 lg:px-3 xl:gap-[93px] xl:px-5">
      <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
        <Image src="/images/logo.svg" alt="Amail.az" width={147} height={36} priority className="h-7 w-auto sm:h-9" />
      </Link>

      <nav className="hidden items-center gap-9 lg:flex">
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

      <form onSubmit={handleSearchSubmit} className="relative hidden w-full max-w-[600px] shrink md:block">
        <button
          type="submit"
          aria-label="Axtar"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-brand-green"
        >
          <SearchIcon />
        </button>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Axtar"
          className="h-12 w-full rounded-xl border border-text-muted pl-4 pr-11 font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-brand-green"
        />
      </form>

      <div className="ml-auto flex shrink-0 items-center gap-3">
        <Link href="/profil" className="flex shrink-0 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#BECAB9] bg-brand-green-hover sm:h-12 sm:w-12">
            {user?.avatarUrl ? (
              <Image src={user.avatarUrl} alt="" width={48} height={48} className="object-cover" />
            ) : (
              <span className="font-poppins text-sm font-semibold text-brand-green sm:text-base">
                {user ? `${user.firstName[0]}${user.lastName[0]}` : ""}
              </span>
            )}
          </div>
          <div className="hidden flex-col leading-tight lg:flex">
            <span className="font-poppins text-base font-medium text-text-primary">
              {loading ? "Yüklənir..." : user ? `${user.firstName} ${user.lastName}` : ""}
            </span>
            <span className="font-open-sans text-xs text-brand-green">{user?.email ?? ""}</span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Menyunu bağla" : "Menyunu aç"}
          className="text-text-primary lg:hidden"
        >
          {menuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon />}
        </button>
      </div>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full flex flex-col gap-3 border-t border-border-light bg-white px-4 py-4 shadow-md lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative md:hidden">
            <button
              type="submit"
              aria-label="Axtar"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-brand-green"
            >
              <SearchIcon />
            </button>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Axtar"
              className="h-12 w-full rounded-xl border border-text-muted pl-4 pr-11 font-open-sans text-base text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-brand-green"
            />
          </form>
          <nav className="flex flex-col gap-1">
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
            <Link
              href="/profil"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 font-poppins text-base font-medium text-text-primary hover:bg-section-bg"
            >
              Profil
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
