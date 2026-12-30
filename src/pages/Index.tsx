import { useEffect, useState } from "react";
import { LanguageProvider,useLanguage  } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import { ChevronUp } from "lucide-react";
import gif from "@/assets/gif.gif";
import ServicesSection from "@/components/ServicesSection";

// Loading Screen Component
const LoadingScreen = () => {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress bar chạy từ 0 → 100 trong 2s
    const startTime = Date.now();
    const duration = 2000; // 2 giây

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(newProgress);

      if (newProgress >= 100) {
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      {/* GIF */}
      <div className="w-64 h-64 mb-8">
        <img src={gif} alt="Loading..." className="w-full h-full object-contain" />
      </div>

      {/* Loading text */}
      <h2 className="text-2xl font-bold font-heading text-gradient mb-4">
        {t("Just a moment", "Đợi 1 chút nhooo...")}
      </h2>

      {/* Progress bar */}
      <div className="w-64 h-2 bg-primary/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

    </div>
  );
};

const Index = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [contentReady, setContentReady] = useState(false);
  useEffect(() => {
    // Set loading to false after 2 seconds
    const loadTimer = setTimeout(() => {
      setContentReady(true);
    }, 2000); // 2 seconds minimum

    // Intersection Observer để kích hoạt animation khi scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-section');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    // Observe tất cả các section (trừ HeroSection và footer)
    const sections = document.querySelectorAll('section:not(#hero-section)');
    sections.forEach((section) => observer.observe(section));

    // Scroll to top button visibility
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => {
      clearTimeout(loadTimer);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  useEffect(() => {
    if (contentReady) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500); // Giữ loading thêm 0.5s để thấy progress = 100%

      return () => clearTimeout(timer);
    }
  }, [contentReady]);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Hàm tạm thời cho loading screen
  const tempT = (en: string, vi: string) => {
    return en; // Mặc định tiếng Anh
  };

  return (
    <LanguageProvider>
      {/* Loading Screen */}
      {isLoading && (
        <LoadingScreen t={tempT} />
      )}

      {/* Main Content */}
      <div className={`min-h-screen bg-background transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Navbar />

        <HeroSection />

        <div id="about" className="scroll-mt-16" />
        <SkillsSection />
        <ServicesSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />

        <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
          © 2026 Nguyễn Hà Quốc Bảo. All rights reserved.
        </footer>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className={`
            fixed bottom-8 right-8 p-3 rounded-full
            bg-primary text-primary-foreground
            shadow-lg hover:shadow-xl
            transition-all duration-300 z-50
            hover:scale-110 hover:bg-primary/90
            ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
          `}
          aria-label="Back to top"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      </div>

      {/* Thêm CSS cho animations */}
      <style>{`
        section:not(#hero-section) {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        section.animate-section {
          opacity: 1;
          transform: translateY(0);
        }

        /* Animation riêng cho từng section nếu muốn */
        section.animate-section#skills {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        section.animate-section#experience {
          animation: fade-in 0.8s ease-out forwards;
        }

        section.animate-section#services {
          animation: fade-in 0.8s ease-out forwards;
        }

        section.animate-section#projects {
          animation: slide-in-left 0.7s ease-out forwards;
        }

        section.animate-section#education {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        section.animate-section#contact {
          animation: fade-in 0.6s ease-out forwards;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }

        /* Scroll margin cho các section để navbar không che mất */
        section {
          scroll-margin-top: 80px;
        }
      `}</style>
    </LanguageProvider>
  );
};

export default Index;