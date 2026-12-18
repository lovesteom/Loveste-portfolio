"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PROFILE } from "@/data/portfolio";

interface MidPageCtaProps {
  kicker?: { fr: string; en: string };
  title: { fr: string; en: string };
  description: { fr: string; en: string };
  variant?: "dark" | "warm";
  sectionBg?: "white" | "alt";
}

export function MidPageCta({
  kicker = { fr: "Travaillons ensemble", en: "Let's work together" },
  title,
  description,
  variant = "dark",
  sectionBg = "white",
}: MidPageCtaProps) {
  const { lang } = useLang();

  const isDark = variant === "dark";
  const bgClass = sectionBg === "alt" ? "bg-[#faf9f6]" : "bg-white";

  return (
    <section className={`${bgClass} py-10 md:py-14`}>
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div
          className={`flex flex-col items-start justify-between gap-6 rounded-[12px] p-7 sm:p-10 md:flex-row md:items-center ${
            isDark
              ? "border border-[#27272a] bg-[#09090b] text-white shadow-[0_14px_34px_rgba(9,9,11,0.12)]"
              : "border border-[#fde68a] bg-[#fffbeb] text-[#09090b] shadow-[0_8px_24px_rgba(245,158,11,0.1)]"
          }`}
        >
          <div className="max-w-xl">
            <span
              className={`inline-block border-b-2 border-dotted pb-0.5 font-[family-name:var(--font-outfit)] text-xs font-bold uppercase tracking-[0.08em] ${
                isDark
                  ? "border-[#f59e0b] text-[#f59e0b]"
                  : "border-[#f59e0b] text-[#b45309]"
              }`}
            >
              {kicker[lang]}
            </span>
            <h2
              className={`mt-2.5 text-xl font-bold sm:text-2xl ${
                isDark ? "text-white" : "text-[#09090b]"
              }`}
            >
              {title[lang]}
            </h2>
            <p
              className={`mt-2 text-sm sm:text-base ${
                isDark ? "text-[#d4d4d8]" : "text-[#52525b]"
              }`}
            >
              {description[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/contact" className="yu-btn-primary">
              <span>{lang === "fr" ? "Travaillons ensemble" : "Let's work together"}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={PROFILE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="yu-btn-secondary"
            >
              <Calendar className="h-4 w-4 text-[#b45309]" />
              <span>{lang === "fr" ? "Appel 30 min" : "30-min call"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
