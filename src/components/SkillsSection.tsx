import { useLanguage } from "@/contexts/LanguageContext";
import ScrollAnimation from '@/components/ScrollAnimation';
import { useState, useEffect, useRef } from "react";
import { 
  Code2, 
  Globe, 
  Database, 
  Workflow,
  Braces,
  Box,
  GitBranch,
  Cpu
} from "lucide-react";

// Counter component với animation
const Counter = ({ end, duration = 1000, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const animationStarted = useRef(false);

  useEffect(() => {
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
  }, [end, duration]);

  return (
    <div ref={countRef} className="text-3xl font-bold font-heading text-gradient">
      {count}{suffix}
    </div>
  );
};

// Map icons cho từng category
const categoryIcons: Record<string, any> = {
  "Languages": Braces,
  "Ngôn ngữ": Braces,
  "Frameworks": Box,
  "Framework": Box,
  "Databases": Database,
  "Cơ sở dữ liệu": Database,
  "Tools & DevOps": GitBranch,
  "Công cụ & DevOps": GitBranch,
  "Practices": Workflow,
  "Phương pháp": Workflow,
};

// Map màu sắc cho từng skill dựa trên công nghệ
const getSkillStyle = (skill: string) => {
  const skillLower = skill.toLowerCase();
  
  // Backend
  if (["php", "laravel", "node.js", "nodejs", "python", "java", "c#", "ruby", "go"].includes(skillLower)) {
    return {
      bg: "bg-green-500/10",
      text: "text-green-400",
      border: "border-green-500/20",
      hoverBg: "hover:bg-green-500/20",
      icon: Code2
    };
  }
  
  // Frontend
  if (["javascript", "vue.js", "vuejs", "vue", "react", "angular", "jquery", "bootstrap", "ant design", "css", "html", "scss"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      border: "border-blue-500/20",
      hoverBg: "hover:bg-blue-500/20",
      icon: Globe
    };
  }
  
  // Database
  if (["mysql", "sql server", "mssql", "postgresql", "mongodb", "redis", "elasticsearch", "sequelize", "prisma"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-yellow-500/10",
      text: "text-yellow-400",
      border: "border-yellow-500/20",
      hoverBg: "hover:bg-yellow-500/20",
      icon: Database
    };
  }
  
  // DevOps & Tools
  if (["svn", "git", "github", "gitlab", "docker", "kubernetes", "ci/cd", "jenkins", "aws", "azure"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-purple-500/10",
      text: "text-purple-400",
      border: "border-purple-500/20",
      hoverBg: "hover:bg-purple-500/20",
      icon: GitBranch
    };
  }
  
  // Practices & Architecture
  if (["rest api", "websocket", "microservices", "code review", "api", "graphql", "grpc"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-orange-500/10",
      text: "text-orange-400",
      border: "border-orange-500/20",
      hoverBg: "hover:bg-orange-500/20",
      icon: Workflow
    };
  }
  
  // Default
  return {
    bg: "bg-primary/10",
    text: "text-primary",
    border: "border-primary/20",
    hoverBg: "hover:bg-primary/20",
    icon: Cpu
  };
};

// Component SkillCard
const SkillCard = ({ group, index }: { group: any; index: number }) => {
  const { t } = useLanguage();
  const categoryName = t(group.category.en, group.category.vi);
  const CategoryIcon = categoryIcons[categoryName] || categoryIcons[group.category.en] || Workflow;
  
  return (
    <div
      className="group relative glass rounded-xl p-6 opacity-0 animate-fade-in transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      style={{ 
        animationDelay: `${index * 0.1}s`, 
        animationFillMode: "forwards"
      }}
    >
      {/* Header với icon */}
      <div className="relative z-10 flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center transition-all duration-300 group-hover:border-primary/50 group-hover:bg-primary/20 group-hover:scale-110">
          <CategoryIcon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-heading text-sm font-semibold text-primary uppercase tracking-wider">
          {categoryName}
        </h3>
      </div>
      
      {/* Skills grid */}
      <div className="relative z-10 flex flex-wrap gap-2">
        {group.items.map((skill: string, skillIndex: number) => {
          const style = getSkillStyle(skill);
          const SkillIcon = style.icon;
          
          return (
            <span
              key={skill}
              className={`
                inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm
                border transition-all duration-200 cursor-default
                ${style.bg} ${style.border} ${style.text} ${style.hoverBg}
                hover:scale-105 hover:shadow-md hover:-translate-y-0.5
              `}
              style={{
                animation: `fade-in-up 0.5s ease-out ${(index * 5 + skillIndex) * 0.03}s forwards`,
                opacity: 0
              }}
            >
              <SkillIcon className="w-3.5 h-3.5 opacity-70 group-hover/skill:opacity-100 transition-opacity" />
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const skills = [
  { category: { en: "Languages", vi: "Ngôn ngữ" }, items: ["PHP", "JavaScript"] },
  { category: { en: "Frameworks", vi: "Framework" }, items: ["Laravel", "Node.js", "Vue.js", "jQuery", "Bootstrap", "Ant Design Vue"] },
  { category: { en: "Databases", vi: "Cơ sở dữ liệu" }, items: ["MySQL", "SQL Server"] },
  { category: { en: "Tools & DevOps", vi: "Công cụ & DevOps" }, items: ["SVN", "GitHub", "Redis", "Elasticsearch"] },
  { category: { en: "Practices", vi: "Phương pháp" }, items: ["REST API", "WebSocket",  "Prisma", "Sequelize", "CI/CD", "Code Review"] },
];

const SkillsSection = () => {
  const { t } = useLanguage();

  // Tính toán để chia layout động dựa trên số lượng skills
  const getGridClass = () => {
    if (skills.length <= 3) return "lg:grid-cols-3";
    if (skills.length === 4) return "lg:grid-cols-2";
    return "lg:grid-cols-3";
  };

  // Tính các giá trị cho stats
  const technologiesCount = skills.reduce((acc, group) => acc + group.items.length, 0);
  const categoriesCount = skills.length;
  const techStacksCount = new Set(skills.flatMap(g => g.items.map(s => getSkillStyle(s).text))).size;

  return (
    <section id="skills" className="pt-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header với decoration */}
        <div className="relative inline-block mb-12">
          <h2 className="text-3xl font-bold font-heading text-gradient">
            {t("Skills", "Kỹ năng")}
          </h2>
          <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
          
          {/* Floating orbs */}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary/5 rounded-full blur-xl animate-float" />
          <div className="absolute -bottom-4 -left-8 w-16 h-16 bg-primary/5 rounded-full blur-xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        {/* Skills grid */}
        <div className={`grid sm:grid-cols-2 ${getGridClass()} gap-6 auto-rows-fr`}>
          {skills.map((group, i) => (
            <SkillCard key={i} group={group} index={i} />
          ))}
        </div>

        {/* Stats summary với counter animation */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
          <div className="text-center">
            <Counter end={technologiesCount} suffix="+" />
            <div className="text-sm text-muted-foreground">Technologies</div>
          </div>
          <div className="text-center">
            <Counter end={categoriesCount} />
            <div className="text-sm text-muted-foreground">Categories</div>
          </div>
          <div className="text-center">
            <Counter end={techStacksCount} />
            <div className="text-sm text-muted-foreground">Tech Stacks</div>
          </div>
        </div>
      </div>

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
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;