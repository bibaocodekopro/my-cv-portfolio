import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import {
  Braces, Boxes, Database, GitBranch, Plug, Sparkles, ArrowUpRight,
} from "lucide-react";

type Group = {
  icon: typeof Braces;
  en: string;
  vi: string;
  items: string[];
  note?: { en: string; vi: string };
};

const groups: Group[] = [
  {
    icon: Braces,
    en: "Languages",
    vi: "Ngôn ngữ",
    items: ["PHP 8.x", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "SQL"],
  },
  {
    icon: Boxes,
    en: "Frameworks & Libraries",
    vi: "Framework & thư viện",
    items: ["Laravel", "Zend Framework", "Node.js", "Vue.js", "React Native", "Ant Design Vue", "Bootstrap", "jQuery"],
  },
  {
    icon: Database,
    en: "Databases & ORMs",
    vi: "Cơ sở dữ liệu & ORM",
    items: ["MySQL", "SQL Server", "Redis", "Elasticsearch", "Prisma", "Sequelize"],
  },
  {
    icon: GitBranch,
    en: "DevOps & Tools",
    vi: "DevOps & công cụ",
    items: ["Git", "GitLab", "SVN", "Docker", "Linux", "Cron"],
  },
  {
    icon: Plug,
    en: "API & Integrations",
    vi: "API & tích hợp",
    items: ["RESTful APIs", "WebSocket", "Laravel Broadcasting", "VietQR", "mPOS"],
  },
  {
    icon: Sparkles,
    en: "AI-assisted workflow",
    vi: "Quy trình AI-assisted",
    items: ["AI code generation", "Legacy refactoring", "Prompt engineering", "AI coding tools"],
    note: {
      en: "How I keep shipping fast on large legacy codebases.",
      vi: "Cách tôi giữ tốc độ trên codebase legacy lớn.",
    },
  },
];

const SkillsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 w-[460px] h-[460px] rounded-full bg-[hsl(262_90%_60%)]/8 blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-[hsl(168_84%_52%)]/8 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary/70" />
            <span className="font-mono-label text-primary/90">{t("Stack", "Kỹ năng")}</span>
          </div>
          <h2 className="font-heading font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,4.2vw,3.2rem)] [text-wrap:balance]">
            {t("The tools I reach for", "Bộ đồ nghề tôi dùng")}{" "}
            <span className="text-muted-foreground">{t("every day.", "mỗi ngày.")}</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border/60 rounded-2xl overflow-hidden border border-border/60">
          {groups.map((g, i) => (
            <motion.div
              key={g.en}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="group relative bg-background p-6 hover:bg-card/40 transition-colors"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-9 rounded-lg border border-border/80 bg-card/60 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                  <g.icon className="w-4 h-4 text-primary" />
                </span>
                <h3 className="font-mono-label text-foreground/85">{t(g.en, g.vi)}</h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-full text-[12px] text-muted-foreground border border-border/70 bg-card/30 hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {g.note && (
                <p className="mt-4 text-xs text-muted-foreground/80 leading-relaxed">
                  {t(g.note.en, g.note.vi)}
                </p>
              )}

              <ArrowUpRight className="absolute top-5 right-5 w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
