"use client";

import { Phone, MessageCircle } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-2.5">
      <a
        href={PROFILE.phoneHref}
        aria-label="Appeler Ouéziza SETANGNI"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f59e0b] text-[#09090b] shadow-[0_8px_22px_rgba(245,158,11,0.35)] transition-transform duration-200 hover:scale-107"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={PROFILE.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter sur WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_8px_22px_rgba(37,211,102,0.32)] transition-transform duration-200 hover:scale-107"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
