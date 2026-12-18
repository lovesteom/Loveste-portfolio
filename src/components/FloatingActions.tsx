"use client";

import { Phone } from "lucide-react";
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
        <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.81 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.19-4.96-4.39-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.03.96.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
        </svg>
      </a>
    </div>
  );
}
