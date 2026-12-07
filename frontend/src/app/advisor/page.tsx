"use client";

import { useSession } from "next-auth/react";
import { ChatBox } from "@/components/ChatBox";
import { DEMO_ADVISOR_QUESTIONS } from "@/lib/demoExamples";
import { useLanguage } from "@/lib/i18n";

export default function AdvisorPage() {
  const { data: session } = useSession();
  const { t } = useLanguage();

  return (
    <div className="app-page">
      <div className="mx-auto max-w-4xl">
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {t("advisor")}
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            {t("advisorSimpleSubtitle")}
          </p>
        </div>

        <ChatBox
          lockedMode="rag"
          token={session?.user?.accessToken}
          examples={DEMO_ADVISOR_QUESTIONS}
        />
      </div>
    </div>
  );
}
