import { useEffect, useState } from "react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import ServicesSection from "@/components/ServicesSection";
import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import gif from "@/assets/gif.gif";

/* Loading screen: brand mark + 000→100 counter, then the curtain lifts */
const LoadingScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t0 = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />
      <div className="relative flex items-center gap-4">
        <img src={gif} alt="" className="w-14 h-14 object-contain" />
        <div className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
          Nguyễn Hà Quốc Bảo
        </div>
      </div>
      <div className="relative mt-6 w-56 h-px bg-border overflow-hidden">
        <div className="h-full" style={{ width: `${progress}%`, background: "linear-gradient(90deg, hsl(168 84% 52%), hsl(262 90% 68%), hsl(32 96% 64%))" }} />
      </div>
      <div className="relative mt-3 font-mono text-[11px] text-primary/80 tabular-nums">
        {String(progress).padStart(3, "0")}
      </div>
    </motion.div>
  );
};

const Index = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const reduce = useReducedMotion();

  /* Lenis smooth scroll (skipped for reduced-motion) */
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.95 });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1100);

    // reveal sections on scroll (sections other than the hero start hidden)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-section");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "60px" }
    );
    document.querySelectorAll("section:not(#hero-section)").forEach((s) => observer.observe(s));

    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // lock scroll while the loader is up
  useEffect(() => {
    document.body.style.overflow = isLoading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 130, damping: 26, restDelta: 0.001 });

  return (
    <LanguageProvider>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {/* top scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[1200] origin-left"
        style={{
          scaleX: progressX,
          background: "linear-gradient(90deg, hsl(168 84% 52%), hsl(262 90% 68%), hsl(32 96% 64%))",
        }}
      />

      <div className="min-h-screen bg-background">
        <Navbar />

        <HeroSection />

        <div id="about" className="scroll-mt-16" />
        <SkillsSection />
        <ServicesSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />

        <footer className="py-8 text-center text-[13px] text-foreground/60 border-t border-border">
          © 2026 Nguyễn Hà Quốc Bảo. All rights reserved.
        </footer>

        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`
            fixed bottom-6 right-6 p-2.5 rounded-full
            bg-card border border-border text-muted-foreground
            shadow-lg hover:border-primary/60 hover:text-primary
            transition-all duration-300 z-50
            hover:scale-110 hover:bg-primary/90
            ${showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"}
          `}
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

      {/* section reveal: sections other than the hero start hidden, observer adds .animate-section */}
      <style>{`
        section:not(#hero-section):not(.animate-section) {
          opacity: 0;
          transform: translateY(30px);
        }
        section:not(#hero-section) {
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        section.animate-section {
          opacity: 1;
          transform: translateY(0);
        }
        html { scroll-behavior: smooth; }
        section { scroll-margin-top: 80px; }
        @media (prefers-reduced-motion: reduce) {
          section:not(#hero-section) { opacity: 1; transform: none; transition: none; }
        }
      `}</style>
    </LanguageProvider>
  );
};

export default Index;
