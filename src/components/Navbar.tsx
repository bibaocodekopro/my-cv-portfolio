import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import icon from "@/assets/icon_.png";
const navItems = [
  { en: "About", vi: "Giới thiệu", href: "#hero-section" },
  { en: "Skills", vi: "Kỹ năng", href: "#skills" },
  { en: "Services", vi: "Dịch vụ", href: "#services" },
  { en: "Experience", vi: "Kinh nghiệm", href: "#experience" },
  { en: "Projects", vi: "Dự án", href: "#projects" },
  { en: "Education", vi: "Học vấn", href: "#education" },
  { en: "Contact", vi: "Liên hệ", href: "#contact" },
];

const Navbar = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass"  style={{ zIndex: 1000 }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <a href="#" className="font-heading text-lg font-bold text-gradient">
          <img src={icon} alt="BaoDev Icon" className="w-8 h-8 inline-block" />
          BaoDev
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t(item.en, item.vi)}
            </a>
          ))}
          <LanguageSwitcher />
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-3">
          <LanguageSwitcher />
          <button onClick={() => setOpen(!open)} className="text-foreground">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-border px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t(item.en, item.vi)}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
