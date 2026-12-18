"use client";

import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { PROFILE } from "@/data/portfolio";

export function PreFooterCta() {
  const { lang } = useLang();

  return (
    <section className="bg-[#faf9f6] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[12px] border border-[#e4e4e7] bg-white p-8 shadow-[0_8px_24px_rgba(9,9,11,0.05)] md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <span className="section-kicker">
              {lang === "fr" ? "Travaillons ensemble" : "Let's work together"}
            </span>
            <h2 className="text-2xl font-bold text-[#09090b] sm:text-3xl">
              {lang === "fr" ? "Un projet ? Parlons-en." : "Have a project? Let's talk."}
            </h2>
            <p className="mt-2.5 text-base text-[#52525b]">
              {lang === "fr"
                ? "Site WordPress, boutique WooCommerce, application Next.js ou app mobile : échangeons sur vos objectifs et recevez un plan d'action clair."
                : "WordPress website, WooCommerce store, Next.js web app, or mobile application: let's discuss your goals and map out a clear action plan."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link href="/contact" className="yu-btn-primary">
              <span>{lang === "fr" ? "Me contacter" : "Contact me"}</span>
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
