import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, Award, Languages } from "lucide-react";
import { motion } from "framer-motion";

const EducationSection = () => {
  const { t } = useLanguage();

  const items = [
    {
      icon: GraduationCap,
      title: { en: "Saigon University", vi: "Đại học Sài Gòn" },
      sub: { en: "Software Engineer", vi: "Kỹ sư phần mềm" },
      meta: "08/2019 – 08/2023",
    },
    {
      icon: Award,
      title: { en: "B1 English Certificate", vi: "Chứng chỉ tiếng Anh B1" },
      sub: { en: "VSTEP Level 3", vi: "VSTEP Level 3" },
      meta: null,
    },
    {
      icon: Languages,
      title: { en: "Languages", vi: "Ngôn ngữ" },
      sub: { en: "English", vi: "Tiếng Anh" },
      meta: null,
    },
  ];

  return (
    <section id="education" className="py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex items-center gap-3 mb-8">
          <span className="h-px w-8 bg-primary/70" />
          <span className="font-mono-label text-primary/90">
            {t("Education & certificates", "Học vấn & chứng chỉ")}
          </span>
        </div>

        <div className="grid sm:grid-cols-3 gap-px bg-border/70 rounded-2xl overflow-hidden border border-border/70">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="bg-background p-6"
            >
              <it.icon className="w-5 h-5 text-primary mb-4" />
              <h3 className="font-heading font-semibold mb-1">{t(it.title.en, it.title.vi)}</h3>
              <p className="text-sm text-muted-foreground">{t(it.sub.en, it.sub.vi)}</p>
              {it.meta && (
                <p className="text-xs text-primary/80 font-mono mt-3">{it.meta}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
