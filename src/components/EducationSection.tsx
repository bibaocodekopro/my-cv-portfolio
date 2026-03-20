import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, Award, Languages } from "lucide-react";

const EducationSection = () => {
  const { t } = useLanguage();

  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold font-heading text-gradient mb-12">
          {t("Education & Certificates", "Học vấn & Chứng chỉ")}
        </h2>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="glass rounded-xl p-6 opacity-0 animate-fade-in">
            <GraduationCap className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-heading font-semibold mb-1">{t("Saigon University", "Đại học Sài Gòn")}</h3>
            <p className="text-sm text-muted-foreground">{t("Software Engineer", "Kỹ sư phần mềm")}</p>
            <p className="text-xs text-primary font-heading mt-2">08/2019 - 08/2023</p>
          </div>

          <div className="glass rounded-xl p-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <Award className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-heading font-semibold mb-1">{t("B1 English Certificate", "Chứng chỉ Tiếng Anh B1")}</h3>
            <p className="text-sm text-muted-foreground">VSTEP Level 3</p>
          </div>

          <div className="glass rounded-xl p-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Languages className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-heading font-semibold mb-1">{t("Languages", "Ngôn ngữ")}</h3>
            <p className="text-sm text-muted-foreground">{t("English", "Tiếng Anh")}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
