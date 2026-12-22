"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ADMIN_LANGUAGE_COOKIE,
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function AdminLanguageToggle({
  language,
  onLanguageChange,
}: {
  language: AdminLanguage;
  onLanguageChange?: (language: AdminLanguage) => void;
}) {
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState(language);

  useEffect(() => {
    setSelectedLanguage(language);
  }, [language]);

  function selectLanguage(nextLanguage: AdminLanguage) {
    if (nextLanguage === selectedLanguage) {
      return;
    }

    document.cookie = `${ADMIN_LANGUAGE_COOKIE}=${nextLanguage}; Path=/; Max-Age=31536000; SameSite=Lax`;
    setSelectedLanguage(nextLanguage);
    if (onLanguageChange) {
      onLanguageChange(nextLanguage);
    } else {
      router.refresh();
    }
  }

  return (
    <div
      aria-label={translateAdminText(language, "Admin interface language")}
      className="inline-flex rounded-sm border border-brand-border p-0.5"
      role="group"
    >
      {(["de", "en"] as const).map((option) => (
        <button
          aria-pressed={selectedLanguage === option}
          className={`min-w-9 rounded-sm px-2 py-1 text-[10px] font-semibold transition-colors ${
            selectedLanguage === option
              ? "bg-brand-navy text-white"
              : "text-brand-muted hover:text-brand-navy"
          }`}
          key={option}
          onClick={() => selectLanguage(option)}
          type="button"
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
