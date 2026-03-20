import { useLanguage } from "@/contexts/LanguageContext";
import { Rocket, Code2, Globe, Database, GitBranch, Workflow, Cpu } from "lucide-react";

// Copy các hàm từ ExperienceSection để đồng bộ
const getSkillStyle = (skill: string) => {
  const skillLower = skill.toLowerCase();
  
  // Backend
  if (["node.js", "nodejs", "php", "laravel", "python", "java", "c#", "ruby", "go"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-green-500/10",
      text: "text-green-400",
      border: "border-green-500/20",
      hoverBg: "hover:bg-green-500/20",
      icon: Code2
    };
  }
  
  // Frontend
  if (["vue.js", "vuejs", "vue", "react", "angular", "jquery", "bootstrap", "ant design", "css", "html", "scss", "javascript"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-blue-500/10",
      text: "text-blue-400",
      border: "border-blue-500/20",
      hoverBg: "hover:bg-blue-500/20",
      icon: Globe
    };
  }
  
  // Database
  if (["mysql", "sql server", "mssql", "postgresql", "mongodb", "redis", "elasticsearch", "prisma", "sequelize"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-yellow-500/10",
      text: "text-yellow-400",
      border: "border-yellow-500/20",
      hoverBg: "hover:bg-yellow-500/20",
      icon: Database
    };
  }
  
  // Tools
  if (["git", "github", "docker", "kubernetes", "ci/cd", "aws", "azure"].some(t => skillLower.includes(t))) {
    return {
      bg: "bg-purple-500/10",
      text: "text-purple-400",
      border: "border-purple-500/20",
      hoverBg: "hover:bg-purple-500/20",
      icon: GitBranch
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

// Component TechTag giống ExperienceSection
const TechTag = ({ tech }: { tech: string }) => {
  const style = getSkillStyle(tech);
  const Icon = style.icon;
  
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
        border transition-all duration-300 hover:scale-105 hover:shadow-lg
        ${style.bg} ${style.border} ${style.text}
      `}
    >
      <Icon className="w-3.5 h-3.5" />
      {tech}
    </span>
  );
};

const ProjectsSection = () => {
  const { t } = useLanguage();
  
  const techStack = ["Node.js", "Vue.js", "Ant Design Vue", "Prisma", "MySQL", "Redis", "Elasticsearch"];

  return (
    <section id="projects" className="pt-20 relative overflow-hidden">
      {/* Background decorations giống ExperienceSection */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 left-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header giống ExperienceSection */}
        <div className="relative inline-block mb-12">
          <h2 className="text-3xl font-bold font-heading text-gradient">
            {t("Personal Projects", "Dự án cá nhân")}
          </h2>
          <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
          
          {/* Floating orbs */}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary/5 rounded-full blur-xl animate-float" />
          <div className="absolute -bottom-4 -left-8 w-16 h-16 bg-primary/5 rounded-full blur-xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        {/* Project Card - Style giống ProjectCard trong ExperienceSection */}
        <div 
          className="group relative glass rounded-xl p-8 opacity-0 animate-fade-in hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden"
          style={{ animationFillMode: "forwards" }}
        >
        

          {/* Header với icon - giống ExperienceSection */}
          <div className="relative z-10 flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/20">
              <Rocket className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl group-hover:text-primary transition-colors">
                TICKETBOX
              </h3>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary" />
                {t("Event Ticket Booking Platform", "Nền tảng đặt vé sự kiện")}
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed relative z-10">
            {t(
              "Built a ticket booking platform allowing users to search events, reserve seats, and purchase tickets with high-concurrency handling and real-time seat availability.",
              "Xây dựng nền tảng đặt vé cho phép người dùng tìm kiếm sự kiện, đặt chỗ và mua vé với xử lý đồng thời cao và khả dụng chỗ ngồi thời gian thực."
            )}
          </p>

          {/* Tech Stack - Dạng tags giống ExperienceSection */}
          <div className="relative z-10 flex flex-wrap gap-2 mb-6">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s`, animationFillMode: "forwards" }}
              >
                <TechTag tech={tech} />
              </div>
            ))}
          </div>

          {/* Highlights - Style giống ExperienceSection */}
          <ul className="relative z-10 space-y-2">
            {[
              {
                en: "Elasticsearch-based full-text search handling up to 1M events with location, type, and date filters",
                vi: "Tìm kiếm full-text dựa trên Elasticsearch xử lý tới 1 triệu sự kiện với bộ lọc vị trí, loại và ngày"
              },
              {
                en: "Redis lock-based ticket reservation to prevent double booking under high traffic",
                vi: "Đặt vé dựa trên Redis lock chống đặt trùng khi lưu lượng cao"
              },
              {
                en: "RESTful APIs for event search, ticket reservation, and payment processing",
                vi: "RESTful APIs cho tìm kiếm sự kiện, đặt vé và xử lý thanh toán"
              },
              {
                en: "Vue.js + Ant Design interface for event browsing, seat selection, and checkout",
                vi: "Giao diện Vue.js + Ant Design cho duyệt sự kiện, chọn chỗ và thanh toán"
              },
            ].map((item, i) => (
              <li key={i} className="text-sm text-secondary-foreground flex gap-2 group/item">
                <span className="text-primary shrink-0 opacity-70 group-hover/item:opacity-100 transition-opacity">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                </span>
                <span className="group-hover/item:translate-x-1 transition-transform duration-300">
                  {t(item.en, item.vi)}
                </span>
              </li>
            ))}
          </ul>

          {/* Subtle gradient line ở bottom */}
          <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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

export default ProjectsSection;