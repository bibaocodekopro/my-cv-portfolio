import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 glass rounded-full px-1 py-1">
      <Globe className="w-4 h-4 text-primary mx-2" />
      <button
        onClick={() => setLang("en")}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
          lang === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("vi")}
        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
          lang === "vi"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        VI
      </button>
    </div>
  );
};

export default LanguageSwitcher;
