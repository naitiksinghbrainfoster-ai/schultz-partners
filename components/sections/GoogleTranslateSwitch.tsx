"use client";

import { useEffect, useRef, useState } from "react";

type PageLanguage = "de" | "en";
const languagePreferenceKey = "schultz-page-language";
const englishPathPrefix = "/en";
type GoogleTranslateConstructor = new (
  options: {
    pageLanguage: string;
    includedLanguages: string;
    autoDisplay: boolean;
  },
  elementId: string,
) => unknown;

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement?: GoogleTranslateConstructor;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

function hasEnglishPathPrefix(pathname: string) {
  return (
    pathname === englishPathPrefix ||
    pathname.startsWith(`${englishPathPrefix}/`)
  );
}

function getEnglishPath(pathname: string) {
  if (hasEnglishPathPrefix(pathname)) {
    return pathname;
  }

  return `${englishPathPrefix}${pathname === "/" ? "/" : pathname}`;
}

function getGermanPath(pathname: string) {
  if (pathname === englishPathPrefix) {
    return "/";
  }

  return hasEnglishPathPrefix(pathname)
    ? pathname.slice(englishPathPrefix.length) || "/"
    : pathname;
}

function navigateToPath(
  pathname: string,
  search = window.location.search,
  hash = window.location.hash,
) {
  window.location.assign(
    `${pathname}${search}${hash}`,
  );
}

function clearGoogleTranslateCookie() {
  document.cookie = "googtrans=; Max-Age=0; Path=/; SameSite=Lax";
}

export default function GoogleTranslateSwitch() {
  const [language, setLanguage] = useState<PageLanguage>("de");
  const [error, setError] = useState("");
  const requestedLanguage = useRef<PageLanguage>("de");
  const widgetInitialized = useRef(false);
  const storageFailed = useRef(false);
  const initializeWidgetRef = useRef<() => void>(() => {});
  const applyLanguageRef = useRef<() => boolean>(() => false);

  applyLanguageRef.current = () => {
    const selector =
      document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (!selector) {
      return false;
    }

    const hasLanguage = Array.from(selector.options).some(
      (option) => option.value === requestedLanguage.current,
    );
    if (!hasLanguage) {
      return false;
    }

    selector.value = requestedLanguage.current;
    selector.dispatchEvent(new Event("change", { bubbles: true }));
    if (!storageFailed.current) {
      setError("");
    }
    return true;
  };

  initializeWidgetRef.current = () => {
    const TranslateElement = window.google?.translate?.TranslateElement;
    if (!TranslateElement) {
      return;
    }

    if (!widgetInitialized.current) {
      new TranslateElement(
        {
          pageLanguage: "de",
          includedLanguages: "de,en",
          autoDisplay: false,
        },
        "google_translate_element",
      );
      widgetInitialized.current = true;
    }

    let attempts = 0;
    const applyWhenReady = () => {
      if (applyLanguageRef.current()) {
        return;
      }

      attempts += 1;
      if (attempts < 30) {
        window.setTimeout(applyWhenReady, 200);
      } else {
        setError("Google Translate could not be initialized. Please try again.");
      }
    };

    window.setTimeout(applyWhenReady, 200);
  };

  function loadTranslator() {
    window.googleTranslateElementInit = () =>
      initializeWidgetRef.current();

    if (window.google?.translate?.TranslateElement) {
      initializeWidgetRef.current();
      return;
    }

    if (document.getElementById("google-translate-script")) {
      return;
    }

    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    script.onerror = () => {
      script.remove();
      setError("Google Translate could not be loaded. Please try again.");
    };
    document.head.appendChild(script);
  }

  function chooseLanguage(nextLanguage: PageLanguage) {
    requestedLanguage.current = nextLanguage;
    setLanguage(nextLanguage);
    setError("");
    try {
      window.localStorage.setItem(languagePreferenceKey, nextLanguage);
    } catch {
      storageFailed.current = true;
      setError("Your browser could not save the language preference.");
    }
    document.documentElement.lang = nextLanguage;

    if (nextLanguage === "de") {
      const germanPath = getGermanPath(window.location.pathname);
      if (germanPath !== window.location.pathname) {
        clearGoogleTranslateCookie();
        navigateToPath(germanPath);
        return;
      }

      if (
        widgetInitialized.current ||
        document.getElementById("google-translate-script")
      ) {
        clearGoogleTranslateCookie();
        window.location.reload();
      }
      return;
    }

    if (!hasEnglishPathPrefix(window.location.pathname)) {
      navigateToPath(getEnglishPath(window.location.pathname));
      return;
    }

    loadTranslator();
  }

  useEffect(() => {
    window.googleTranslateElementInit = () =>
      initializeWidgetRef.current();

    const englishPath = hasEnglishPathPrefix(window.location.pathname);
    let savedLanguage: PageLanguage = "de";
    try {
      savedLanguage =
        englishPath ||
        window.localStorage.getItem(languagePreferenceKey) === "en"
          ? "en"
          : "de";
      if (englishPath) {
        window.localStorage.setItem(languagePreferenceKey, "en");
      }
    } catch {
      storageFailed.current = true;
      setError("Your browser could not load the saved language preference.");
    }
    requestedLanguage.current = savedLanguage;
    setLanguage(savedLanguage);
    document.documentElement.lang = savedLanguage;

    if (
      savedLanguage === "en" &&
      !hasEnglishPathPrefix(window.location.pathname)
    ) {
      navigateToPath(getEnglishPath(window.location.pathname));
      return;
    }

    if (savedLanguage === "en") {
      loadTranslator();
    }
  }, []);

  useEffect(() => {
    if (language !== "en") {
      return;
    }

    const keepInternalNavigationInEnglish = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      const destination = new URL(anchor.href);
      if (
        destination.origin !== window.location.origin ||
        hasEnglishPathPrefix(destination.pathname)
      ) {
        return;
      }

      event.preventDefault();
      navigateToPath(
        getEnglishPath(destination.pathname),
        destination.search,
        destination.hash,
      );
    };

    document.addEventListener("click", keepInternalNavigationInEnglish, true);
    return () =>
      document.removeEventListener(
        "click",
        keepInternalNavigationInEnglish,
        true,
      );
  }, [language]);

  return (
    <div
      className="notranslate relative flex items-center rounded-lg border border-brand-border bg-brand-offwhite p-0.5 text-[10px] font-semibold sm:p-1 sm:text-xs"
      translate="no"
    >
      <button
        aria-label="Show the website in German"
        aria-pressed={language === "de"}
        className={`rounded px-1.5 py-1 transition-colors sm:px-2.5 ${
          language === "de"
            ? "bg-white text-brand-navy shadow-sm"
            : "text-brand-muted hover:text-brand-navy"
        }`}
        onClick={() => chooseLanguage("de")}
        type="button"
      >
        DE
      </button>
      <button
        aria-label="Translate the website to English with Google Translate"
        aria-pressed={language === "en"}
        className={`rounded px-1.5 py-1 transition-colors sm:px-2.5 ${
          language === "en"
            ? "bg-white text-brand-navy shadow-sm"
            : "text-brand-muted hover:text-brand-navy"
        }`}
        onClick={() => chooseLanguage("en")}
        type="button"
      >
        EN
      </button>
      {error && (
        <span
          aria-live="polite"
          className="absolute right-0 top-full mt-4 whitespace-nowrap text-[10px] font-medium text-red-700"
          role="alert"
        >
          {error}
        </span>
      )}
      <div
        aria-hidden="true"
        className="fixed left-[-10000px] top-0 h-px w-px overflow-hidden"
        id="google_translate_element"
      />
    </div>
  );
}
