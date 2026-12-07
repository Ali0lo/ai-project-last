"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/[0.08] bg-[#090a15]/90 backdrop-blur-xl text-slate-300">
      <div className="site-container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-sans text-lg font-bold tracking-tight text-white">AUSA</p>
          <p className="mt-1 text-xs text-slate-400">{t("footerDisclaimer")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <Link className="text-slate-300 transition-colors hover:text-orange-400" href="/dim-calculator">
            {t("dimCalculator")}
          </Link>
          <Link className="text-slate-300 transition-colors hover:text-orange-400" href="/advisor">
            {t("advisor")}
          </Link>
          <span className="text-xs text-slate-500">{t("footerCopyright")}</span>
        </div>
      </div>
    </footer>
  );
}
