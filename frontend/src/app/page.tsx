"use client";

import { ArrowRight, Calculator, MessageSquareText } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

const team = [
  "Sayali Guliyeva",
  "Ali Abdulov",
  "Alinur Zamanli",
  "Nezrin Burziyeva",
  "Ali Iskandarli"
];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="site-container py-16 sm:py-24">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="font-sans text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
          {t("heroHeading")}{" "}
          <span className="text-orange-400">
            {t("heroHeadingHighlight")}
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          {t("heroSubtitle")}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link className="button-primary min-h-12 px-7 text-base" href="/dim-calculator">
            {t("dimCalculator")}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link className="button-secondary min-h-12 px-7 text-base" href="/advisor">
            {t("advisor")}
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-2" aria-label={t("product")}>
        <Link
          href="/dim-calculator"
          className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#13152c]/80 p-6 transition-colors hover:border-orange-500/40"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-orange-400">
              <Calculator size={22} aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-sans text-xl font-bold text-white">{t("dimCalculator")}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{t("dimCalcCardDesc")}</p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 group-hover:translate-x-0.5 transition-transform">
            {t("open")}
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>

        <Link
          href="/advisor"
          className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#13152c]/80 p-6 transition-colors hover:border-orange-500/40"
        >
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-orange-400">
              <MessageSquareText size={22} aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-sans text-xl font-bold text-white">{t("advisor")}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{t("aiAdvisorCardDesc")}</p>
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400 group-hover:translate-x-0.5 transition-transform">
            {t("open")}
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>
      </section>

      <section id="about" className="mx-auto mt-16 max-w-4xl border-t border-white/[0.08] pt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          {t("projectTeam")}
        </p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {team.map((member) => (
            <li
              key={member}
              className="rounded-xl border border-white/10 bg-[#13152c]/70 px-4 py-2.5 text-sm font-medium text-slate-200"
            >
              {member}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
