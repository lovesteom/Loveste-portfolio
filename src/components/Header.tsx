"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, Phone, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PROFILE, SERVICES, t } from "@/data/portfolio";

export function Header() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdownOpen(false);
  }, [pathname]);

  const navItems = [
    { href: "/projets", label: { fr: "Réalisations", en: "Projects" } },
    { href: "/plugins", label: { fr: "Plugins WP", en: "WP Plugins" } },
    { href: "/a-propos", label: { fr: "À propos", en: "About" } },
    { href: "/blog", label: { fr: "Blog", en: "Blog" } },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#e4e4e7] bg-white/95 shadow-[0_4px_20px_rgba(9,9,11,0.06)] backdrop-blur-md"
            : "border-b border-[#e4e4e7]/80 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3.5 md:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Ouéziza SETANGNI - Accueil"
          >
            {scrolled ? (
              <span className="font-[family-name:var(--font-outfit)] text-2xl font-extrabold tracking-tight text-[#09090b]">
                OS<span className="text-[#f59e0b]">.</span>
              </span>
            ) : (
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-outfit)] text-xl font-extrabold tracking-tight text-[#09090b] sm:text-2xl">
                  Ouéziza SETANGNI<span className="text-[#f59e0b]">.</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#52525b]">
                  WordPress • Next.js • Mobile • SEO
                </span>
              </div>
            )}
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            <div
              className="relative"
              onMouseEnter={() => setDesktopDropdownOpen(true)}
              onMouseLeave={() => setDesktopDropdownOpen(false)}
            >
              <Link
                href="/services"
                className={`inline-flex items-center gap-1 py-2 text-[15px] font-medium transition-colors ${
                  isActive("/services")
                    ? "text-[#b45309] font-semibold"
                    : "text-[#09090b] hover:text-[#b45309]"
                }`}
              >
                {lang === "fr" ? "Expertises" : "Services"}
                <ChevronDown className="h-4 w-4 opacity-70" />
              </Link>
              {desktopDropdownOpen && (
                <div className="absolute left-0 top-full w-72 pt-2">
                  <div className="rounded-[12px] border border-[#e4e4e7] bg-white p-2 shadow-[0_14px_34px_rgba(9,9,11,0.1)]">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="block rounded-[8px] px-3.5 py-2.5 transition-colors hover:bg-[#fffbeb]"
                      >
                        <div className="text-sm font-semibold text-[#09090b]">
                          {t(service.title, lang)}
                        </div>
                        <div className="mt-0.5 line-clamp-1 text-xs text-[#52525b]">
                          {t(service.kicker, lang)}
                        </div>
                      </Link>
                    ))}
                    <div className="mt-1 border-t border-[#e4e4e7] pt-1">
                      <Link
                        href="/services"
                        className="flex items-center justify-between rounded-[8px] px-3.5 py-2 text-xs font-semibold text-[#b45309] hover:bg-[#fffbeb]"
                      >
                        <span>
                          {lang === "fr" ? "Voir toutes les expertises" : "View all services"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-2 text-[15px] font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-[#b45309] font-semibold"
                    : "text-[#09090b] hover:text-[#b45309]"
                }`}
              >
                {t(item.label, lang)}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <div
              className="flex items-center rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] p-0.5 text-xs font-semibold"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("fr")}
                className={`rounded-[6px] px-2.5 py-1.5 transition-colors ${
                  lang === "fr"
                    ? "bg-[#f59e0b] text-[#09090b]"
                    : "text-[#52525b] hover:text-[#09090b]"
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-[6px] px-2.5 py-1.5 transition-colors ${
                  lang === "en"
                    ? "bg-[#f59e0b] text-[#09090b]"
                    : "text-[#52525b] hover:text-[#09090b]"
                }`}
              >
                EN
              </button>
            </div>

            <Link href="/contact" className="yu-btn-primary yu-btn-sm">
              {lang === "fr" ? "Me contacter" : "Contact me"}
            </Link>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => setLang(lang === "fr" ? "en" : "fr")}
              className="rounded-[8px] border border-[#e4e4e7] bg-[#faf9f6] px-2.5 py-1.5 text-xs font-semibold text-[#09090b]"
            >
              {lang.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#e4e4e7] bg-white text-[#09090b] transition-colors hover:border-[#f59e0b]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed right-0 top-0 flex h-full w-full max-w-xs flex-col justify-between bg-[#09090b] p-6 text-white shadow-2xl">
            <div className="overflow-y-auto">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-[family-name:var(--font-outfit)] text-xl font-extrabold text-white">
                  OS<span className="text-[#f59e0b]">.</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fermer le menu"
                  className="rounded-[8px] border border-white/15 p-2 text-white/80 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 space-y-1">
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-3 text-left text-base font-medium text-white"
                  >
                    <span>{lang === "fr" ? "Expertises" : "Services"}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="mb-2 space-y-1 border-l border-white/15 pl-4">
                      <Link
                        href="/services"
                        className="block py-1.5 text-sm text-white/75 hover:text-[#f59e0b]"
                      >
                        {lang === "fr" ? "Toutes les expertises" : "All services"}
                      </Link>
                      {SERVICES.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="block py-1.5 text-sm text-white/75 hover:text-[#f59e0b]"
                        >
                          {t(s.title, lang)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-3 text-base font-medium text-white/90 hover:text-[#f59e0b]"
                  >
                    {t(item.label, lang)}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <Link href="/contact" className="yu-btn-primary w-full">
                {lang === "fr" ? "Me contacter" : "Contact me"}
              </Link>
              <a href={PROFILE.phoneHref} className="yu-btn-secondary w-full">
                <Phone className="h-4 w-4 text-[#b45309]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
