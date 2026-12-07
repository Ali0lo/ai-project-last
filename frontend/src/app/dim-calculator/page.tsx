"use client";

import { DimScoreSimulator } from "@/components/DimScoreSimulator";
import { useLanguage } from "@/lib/i18n";

export default function DimCalculatorPage() {
  const { t } = useLanguage();

  return (
    <div className="app-page">
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {t("dimCalcHeading")}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          {t("dimCalcSubtitle")}
        </p>
      </div>

      <DimScoreSimulator />
    </div>
  );
}
