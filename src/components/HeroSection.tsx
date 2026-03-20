import { useLanguage } from "@/contexts/LanguageContext";
import profileImg from "@/assets/profile.jpg";
import { Mail, Phone, MapPin, Linkedin, ChevronDown } from "lucide-react";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(175_80%_50%/0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(200_80%_60%/0.06),transparent_50%)]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text */}
        <div className="space-y-6 opacity-0 animate-fade-in">
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-heading">
            Backend Developer
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-tight">
            {t("Hi, I'm", "Xin chào, tôi là")}{" "}
            <span className="text-gradient">Quốc Bảo</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed max-w-lg">
            {t(
              "Backend Developer with 2+ years of experience building real-time business systems, including POS systems and pharmacy management platforms supporting 100+ branches.",
              "Backend Developer với hơn 2 năm kinh nghiệm xây dựng hệ thống kinh doanh thời gian thực, bao gồm hệ thống POS và nền tảng quản lý nhà thuốc hỗ trợ hơn 100 chi nhánh."
            )}
          </p>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a href="tel:0382460421" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary" /> 038 246 0421
            </a>
            <a href="mailto:nguyenhaquocbao2023@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="w-4 h-4 text-primary" /> nguyenhaquocbao2023@gmail.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> {t("District 3, HCMC", "Quận 3, TP.HCM")}
            </span>
            <a href="https://linkedin.com/in/quocbao19/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Linkedin className="w-4 h-4 text-primary" /> LinkedIn
            </a>
          </div>

          <a
            href="#experience"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:glow-strong transition-all"
          >
            {t("View My Work", "Xem công việc")}
          </a>
        </div>

        {/* Image */}
        <div className="flex justify-center opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="relative">
            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-primary/30 animate-pulse-glow">
              <img src={profileImg} alt="Nguyễn Hà Quốc Bảo" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-3 -right-3 w-20 h-20 bg-primary/10 rounded-xl border border-primary/20 flex items-center justify-center font-heading text-primary text-sm font-bold">
              2+ {t("yrs", "năm")}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
};

export default HeroSection;
