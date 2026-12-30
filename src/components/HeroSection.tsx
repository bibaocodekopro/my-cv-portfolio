import { useLanguage } from "@/contexts/LanguageContext";
import profileImg from "@/assets/avatar.jpg";
import CV from "@/assets/NguyenHaQuocBao_Backend_Developer.pdf";
import { Mail, Phone, MapPin, Linkedin, Github, ChevronDown, Facebook, Calendar } from "lucide-react";
import { useState, useEffect, useRef } from "react";

// Counter component với animation
const Counter = ({ end, duration = 1000, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const animationStarted = useRef(false);
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
      // Delay để đợi loading screen kết thúc
    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !animationStarted.current) {
            animationStarted.current = true;
            let start = 0;
            const increment = end / (duration / 16);
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                setCount(end);
                clearInterval(timer);
              } else {
                setCount(Math.floor(start));
              }
            }, 16);

            return () => clearInterval(timer);
          }
        },
        { threshold: 0.5 }
      );

      if (countRef.current) {
        observer.observe(countRef.current);
      }

      return () => observer.disconnect();
    }, 2300); // Delay 100ms để đợi DOM render

    return () => clearTimeout(timeout);
  }, [end, duration, isClient]);

  return (
    <div ref={countRef} className="text-xl font-bold text-primary">
      {count}{suffix}
    </div>
  );
};

// Signal icon component
const SignalIcon = () => (
  <div className="relative flex items-center justify-center">
    {/* Signal waves */}
    <div className="absolute w-5 h-5 rounded-full border-2 border-green-400/30 animate-signal-wave" />
    <div className="absolute w-4 h-4 rounded-full border-2 border-green-400/30 animate-signal-wave" style={{ animationDelay: "0.3s" }} />
    <div className="absolute w-3 h-3 rounded-full border-2 border-green-400/30 animate-signal-wave" style={{ animationDelay: "0.6s" }} />
    {/* Center dot */}
    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
  </div>
);

const HeroSection = () => {
  const { t } = useLanguage();

  // Tính tuổi
  const calculateAge = () => {
    const birthDate = new Date(2001, 2, 19); // 19/03/2001
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <section id="hero-section" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">

      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(175_80%_50%/0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(200_80%_60%/0.06),transparent_50%)]" />

      {/* Floating orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* Text */}
        <div className="space-y-6">
          {/* Role với animation */}
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-heading opacity-0 animate-fade-in-up">
            {t("Freelance Web Developer — finish fast, small jobs", "Freelance Web Developer — giao nhanh, việc nhỏ")}
          </div>

          {/* Name với animation */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading leading-tight opacity-0 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            {t("Hi, I'm", "Xin chào, tôi là")}{" "}
            <span className="text-gradient">Nguyễn Hà Quốc Bảo</span>
          </h1>

          {/* Description với animation */}
          <p className="text-muted-foreground leading-relaxed max-w-lg opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {t(
              "Web Developer with 3 years of experience building real-time business systems, including POS systems and pharmacy management platforms supporting 100+ branches. Skilled in RESTful APIs, WebSocket-based synchronization, payment integration, and database performance optimization.",
              "Web Developer với 3 năm kinh nghiệm xây dựng hệ thống kinh doanh thời gian thực, bao gồm hệ thống POS và nền tảng quản lý nhà thuốc hỗ trợ hơn 100 chi nhánh. Thành thạo RESTful APIs, đồng bộ WebSocket, tích hợp thanh toán và tối ưu hiệu suất cơ sở dữ liệu."
            )}
          </p>

          {/* Quick achievements với animation */}
          <ul className="space-y-1 text-sm text-muted-foreground opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <li className="flex items-start gap-2">
              <span className="text-primary">⚡</span>
              <span>
                {t(
                  "Designed database for pharmacy system serving 100+ branches across Korea",
                  "Thiết kế cơ sở dữ liệu cho hệ thống nhà thuốc phục vụ hơn 100 chi nhánh tại Hàn Quốc"
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">⚡</span>
              <span>
                {t(
                  "Built automated settlement and CRM sync workflows using Cron Scheduler",
                  "Xây dựng quy trình tự động quyết toán và đồng bộ CRM bằng Cron Scheduler"
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">⚡</span>
              <span>
                {t(
                  "Integrated VietQR and mPOS payments with duplicate transaction prevention",
                  "Tích hợp thanh toán VietQR và mPOS với cơ chế chống trùng lặp giao dịch"
                )}
              </span>
            </li>
          </ul>

          {/* Mini stats với counter animation */}
          <div className="flex gap-8 text-sm pt-2">
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <Counter end={3} />
              <div className="text-muted-foreground">{t("Years", "Năm")}</div>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              <Counter end={10} suffix="+" />
              <div className="text-muted-foreground">{t("APIs", "API")}</div>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
              <Counter end={5} suffix="+" />
              <div className="text-muted-foreground">{t("Projects", "Dự án")}</div>
            </div>
          </div>



          {/* Open to work với signal icon */}
          <div className="flex items-center gap-2 text-sm font-medium text-green-400 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
            <SignalIcon />
            <span>{t("Freelance · 4h/day · Source code always yours", "Freelance · 4h/ngày · Source code luôn thuộc về bạn")}</span>
          </div>
          {/* Birthday info */}

          {/* Contact với animation */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground opacity-0 animate-fade-in-up" style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}>
            <span className="flex items-center gap-2 group">
              <Calendar className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> 2001
            </span>
            <a href="tel:0382460421" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> 038 246 0421
            </a>

            <a href="mailto:nguyenhaquocbao2023@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> nguyenhaquocbao2023@gmail.com
            </a>

            <span className="flex items-center gap-2 group">
              <MapPin className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> {t("Nguyen Dinh Chieu, District 3, HCMC", "Nguyễn Đình Chiểu, Quận 3, TP.HCM")}
            </span>

            <a href="https://linkedin.com/in/quocbao19" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Linkedin className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> LinkedIn
            </a>

            <a href="https://github.com/bibaocodekopro" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Github className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> GitHub
            </a>
            <a href="https://fb.com/bibaocodekopro" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors group">
              <Facebook className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" /> Facebook
            </a>
          </div>

          {/* Buttons với animation */}
          <div className="flex gap-4 pt-2 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:glow-strong transition-all hover:scale-105"
            >
              {t("View My Work", "Xem công việc")}
            </a>

            <a
              href={CV}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105"
            >
              {t("Download CV", "Tải CV")}
            </a>
          </div>
        </div>

        {/* Image với animation */}
        <div className="flex justify-center opacity-0 animate-fade-in" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
          <div className="relative group">
            <div className="w-80 h-80 sm:w-100 sm:h-100 rounded-2xl overflow-hidden border-2 border-primary/30 transition-all duration-500 group-hover:border-primary/50 group-hover:shadow-xl group-hover:scale-105">
              <img src={profileImg} alt="Nguyễn Hà Quốc Bảo" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>

            <div className="absolute -bottom-3 -right-3 w-20 h-20 bg-primary/10 rounded-xl border border-primary/20 flex items-center justify-center font-heading text-primary text-sm font-bold animate-bounce-in group-hover:scale-110 transition-transform">
              3 {t("years", "năm")}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#skills" style={{ zIndex: 100 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce hover:text-primary transition-colors">
        <ChevronDown className="w-6 h-6" />
      </a>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out forwards;
        }

        @keyframes signal-wave {
          0% {
            transform: scale(0.5);
            opacity: 1;
          }
          100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }
        .animate-signal-wave {
          animation: signal-wave 2s ease-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;