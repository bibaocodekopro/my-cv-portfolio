import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Lang = "en" | "vi";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (en: string, vi: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  // Lấy ngôn ngữ từ localStorage khi khởi tạo
  const getInitialLang = (): Lang => {
    const savedLang = localStorage.getItem("language") as Lang;
    if (savedLang && (savedLang === "en" || savedLang === "vi")) {
      return savedLang;
    }
    // Mặc định là tiếng Việt
    return "vi";
  };

  const [lang, setLang] = useState<Lang>(getInitialLang);

  // Lưu ngôn ngữ vào localStorage khi thay đổi
  useEffect(() => {
    localStorage.setItem("language", lang);
  }, [lang]);

  const t = (en: string, vi: string) => (lang === "en" ? en : vi);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};