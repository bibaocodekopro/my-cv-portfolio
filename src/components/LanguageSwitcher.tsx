import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-border/70 bg-background/40 p-0.5">
      <Globe className="w-3.5 h-3.5 text-muted-foreground mx-1.5 hidden sm:block" aria-hidden />
      <button
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-3 py-2 sm:px-2.5 sm:py-1 rounded-full text-xs font-mono tracking-wide transition-colors ${
          lang === "en"
            ? "bg-primary/15 text-primary border border-primary/40"
            : "text-muted-foreground hover:text-foreground border border-transparent"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("vi")}
        aria-pressed={lang === "vi"}
        className={`px-3 py-2 sm:px-2.5 sm:py-1 rounded-full text-xs font-mono tracking-wide transition-colors ${
          lang === "vi"
            ? "bg-primary/15 text-primary border border-primary/40"
            : "text-muted-foreground hover:text-foreground border border-transparent"
        }`}
      >
        VI
      </button>
    </div>
  );
};

export default LanguageSwitcher;
