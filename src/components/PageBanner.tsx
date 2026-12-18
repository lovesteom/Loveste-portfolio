"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({ title, subtitle, breadcrumbs }: PageBannerProps) {
  const { lang } = useLang();

  return (
    <section className="relative overflow-hidden bg-[#09090b] py-16 text-white md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #f59e0b 0%, transparent 50%), radial-gradient(circle at 85% 80%, #d97706 0%, transparent 45%)",
        }}
      />
      <div className="relative mx-auto max-w-[1200px] px-5 text-center md:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center justify-center gap-1.5 text-xs font-medium text-[#a1a1aa]"
        >
          <Link href="/" className="hover:text-[#f59e0b]">
            {lang === "fr" ? "Accueil" : "Home"}
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#f59e0b]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.75rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-3.5 max-w-4xl text-base text-[#d4d4d8] sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
