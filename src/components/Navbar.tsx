import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { en: "About", vi: "Giới thiệu", href: "#hero-section" },
  { en: "Skills", vi: "Kỹ năng", href: "#skills" },
  { en: "Services", vi: "Dịch vụ", href: "#services" },
  { en: "Experience", vi: "Kinh nghiệm", href: "#experience" },
  { en: "Projects", vi: "Dự án", href: "#projects" },
  { en: "Contact", vi: "Liên hệ", href: "#contact" },
];

const Navbar = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero-section");

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    // hide on scroll down past 400px, reveal on scroll up
    setHidden(y > 400 && y > prev);
  });

  /* scroll-spy: highlight the section currently in view */
  useEffect(() => {
    const ids = navItems.map((i) => i.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: hidden ? -80 : 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-[1000] px-5 sm:px-6 pt-3"
      >
        <nav
          className={`
            mx-auto max-w-6xl rounded-full border
            transition-all duration-300
            ${scrolled
              ? "border-border/80 bg-background/75 backdrop-blur-xl shadow-lg shadow-black/20"
              : "border-transparent bg-transparent"}
          `}
        >
          <div className="flex items-center justify-between gap-3 pl-6 pr-3 py-2">
            {/* brand */}
            <a href="#hero-section" className="flex items-center gap-2 shrink-0">
              <span className="font-display font-bold text-base tracking-tight">Bao</span>
              <span className="font-mono text-[10px] tracking-widest text-primary">/dev</span>
            </a>

            {/* desktop links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = active === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`
                      relative px-3 py-1.5 rounded-full text-sm transition-colors
                      ${isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"}
                    `}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-full bg-primary/10 border border-primary/25" />
                    )}
                    <span className="relative">{t(item.en, item.vi)}</span>
                  </a>
                );
              })}
            </div>

            {/* right: theme + lang + CTA */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageSwitcher />
              <a
                href="https://zalo.me/0382460421"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:scale-[1.03] active:scale-95 transition-transform"
              >
                {t("Hire me", "Thuê tôi")}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden p-2.5 rounded-full border border-border text-foreground"
                aria-label="Toggle menu"
              >
                {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </nav>

        {/* mobile sheet */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mx-auto max-w-6xl mt-2 rounded-2xl border border-border/80 bg-background/95 backdrop-blur-xl p-3"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-xl text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                >
                  {t(item.en, item.vi)}
                </a>
              ))}
              <a
                href="https://zalo.me/0382460421"
                target="_blank"
                rel="noreferrer"
                className="mt-2 flex items-center justify-center gap-1 rounded-xl bg-primary text-primary-foreground px-4 py-3 text-sm font-semibold"
              >
                {t("Hire me", "Thuê tôi")}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </AnimatePresence>
  );
};

export default Navbar;
