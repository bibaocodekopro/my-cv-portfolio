import { useLanguage } from "@/contexts/LanguageContext";

const skills = [
  { category: { en: "Languages", vi: "Ngôn ngữ" }, items: ["PHP", "JavaScript"] },
  { category: { en: "Frameworks", vi: "Framework" }, items: ["Laravel", "Node.js", "Vue.js", "jQuery", "Bootstrap", "Ant Design Vue"] },
  { category: { en: "Databases", vi: "Cơ sở dữ liệu" }, items: ["MySQL", "SQL Server"] },
  { category: { en: "Tools & DevOps", vi: "Công cụ & DevOps" }, items: ["SVN", "GitHub", "Redis", "Elasticsearch"] },
  { category: { en: "Practices", vi: "Phương pháp" }, items: ["REST API", "WebSocket", "Microservices", "Prisma", "Sequelize", "CI/CD", "Code Review"] },
];

const SkillsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold font-heading text-gradient mb-12">
          {t("Skills", "Kỹ năng")}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <div
              key={i}
              className="glass rounded-xl p-6 hover:border-primary/40 transition-all opacity-0 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <h3 className="font-heading text-sm text-primary mb-4 uppercase tracking-wider">
                {t(group.category.en, group.category.vi)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
