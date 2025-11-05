import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Language {
  code: string;
  name: string;
  voiceLang: string;
}

interface SettingsContextType {
  language: string;
  setLanguage: (lang: string) => void;
  font: string;
  setFont: (font: string) => void;
  getCurrentLanguage: () => Language | undefined;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const languages = [
  { code: "de4e12af7f28f599-02", name: "English (KJV)", voiceLang: "en-US" },
  { code: "9879dbb7cfe39e4d-01", name: "English (WEB)", voiceLang: "en-US" },
  { code: "f72b840c855f362c-04", name: "Afrikaans (AFR53)", voiceLang: "af-ZA" },
  { code: "d8eec3b6a769b0e4-01", name: "Northern Sotho (SSO89)", voiceLang: "nso-ZA" },
  { code: "c315fa9f71d4af1a-01", name: "Tswana (TSW08)", voiceLang: "tn-ZA" },
  { code: "f85e6a7f8c7d6f8e-01", name: "Xhosa (XHO96)", voiceLang: "xh-ZA" },
  { code: "185-ZUL59NO-zul59-zul", name: "Zulu (ZUL59)", voiceLang: "zu-ZA" },
  { code: "592420522e16049f-01", name: "Spanish (RVR1960)", voiceLang: "es-ES" },
  { code: "bf8f1c7f3f9045a2-01", name: "French (BDS)", voiceLang: "fr-FR" },
  { code: "5969a4c3d33e1e5a-01", name: "Portuguese (AA)", voiceLang: "pt-BR" },
  { code: "b2bbae1af3764ad3-01", name: "German (LUT)", voiceLang: "de-DE" },
];

export const fonts = [
  { value: "inter", name: "Inter", class: "font-sans" },
  { value: "playfair", name: "Playfair Display", class: "font-serif" },
  { value: "georgia", name: "Georgia", class: "font-georgia" },
  { value: "times", name: "Times New Roman", class: "font-times" },
];

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<string>(() => {
    return localStorage.getItem("bible-language") || "de4e12af7f28f599-02";
  });

  const [font, setFontState] = useState<string>(() => {
    return localStorage.getItem("bible-font") || "inter";
  });

  useEffect(() => {
    localStorage.setItem("bible-language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("bible-font", font);
  }, [font]);

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
  };

  const setFont = (newFont: string) => {
    setFontState(newFont);
  };

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === language);
  };

  return (
    <SettingsContext.Provider value={{ language, setLanguage, font, setFont, getCurrentLanguage }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
};
