import { useLanguage } from "@/contexts/LanguageContext";
import { url } from "inspector";
import { Briefcase, Code2, Database, Globe, Cpu, Wrench, Workflow, GitBranch } from "lucide-react";
import { a } from "vitest/dist/chunks/suite.d.FvehnV49.js";


// Tech categories với màu sắc và icons - ĐÃ THÊM PRACTICES
const techCategories = {
  frontend: { icon: Globe, color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", label: "Frontend" },
  backend: { icon: Code2, color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20", label: "Backend" },
  database: { icon: Database, color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/20", label: "Database" },
  devops: { icon: GitBranch, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20", label: "DevOps" }, // Đổi từ Cpu sang GitBranch
  practices: { icon: Workflow, color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", label: "Practices" },
  tools: { icon: Cpu, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20", label: "Tools" }, // Đổi từ Wrench sang Cpu
};

// Helper function để phân loại công nghệ
const categorizeTech = (tech: string) => {
  const techLower = tech.toLowerCase();

  // Backend - đồng bộ với getSkillStyle
  if (["php", "laravel", "node.js", "nodejs", "python", "java", "c#", "ruby", "go"].some(t => techLower.includes(t))) {
    return "backend";
  }

  // Frontend - đồng bộ với getSkillStyle
  if (["javascript", "vue.js", "vuejs", "vue", "react", "angular", "jquery", "bootstrap", "ant design", "css", "html", "scss"].some(t => techLower.includes(t))) {
    return "frontend";
  }

  // Database - đồng bộ với getSkillStyle
  if (["mysql", "sql server", "mssql", "postgresql", "mongodb", "redis", "elasticsearch", "sequelize", "prisma"].some(t => techLower.includes(t))) {
    return "database";
  }

  // DevOps & Tools - đồng bộ với getSkillStyle
  if (["svn", "git", "github", "gitlab", "docker", "kubernetes", "ci/cd", "jenkins", "aws", "azure"].some(t => techLower.includes(t))) {
    return "devops";
  }

  // Practices & Architecture - đồng bộ với getSkillStyle
  if (["rest api", "websocket", "microservices", "code review", "api", "graphql", "grpc", "restful"].some(t => techLower.includes(t))) {
    return "practices";
  }

  // Default
  return "tools";
};

// Component TechTag với fallback an toàn
const TechTag = ({ tech }: { tech: string }) => {
  const categoryKey = categorizeTech(tech);
  const category = techCategories[categoryKey as keyof typeof techCategories] || techCategories.tools;
  const Icon = category.icon;

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium
        border transition-all duration-300 hover:scale-105 hover:shadow-lg
        ${category.bg} ${category.border} ${category.color}
      `}
    >
      <Icon className="w-3.5 h-3.5" />
      {tech}
    </span>
  );
};
// Component TechCloud với animation
const TechCloud = ({ techs }: { techs: string }) => {
  const techList = techs.split(", ").map(t => t.trim());

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {techList.map((tech, index) => (
        <div
          key={index}
          className="opacity-0 animate-fade-in-up"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <TechTag tech={tech} />
        </div>
      ))}
    </div>
  );
};

const experiences = [
  {
    company: "NASYS",
    url: "https://nasys.vn",
    role: { en: "Full Stack Developer", vi: "Full Stack Developer" },
    period: "12/2023 - 02/2026",
    projects: [
      {
        name: "U PHARM PASS (UPP)",
        url: "https://upharmpass.ubcare.co.kr/",
        subtitle: { en: "Pharmacy Management System", vi: "Hệ thống quản lý nhà thuốc" },
        period: "07/2025 - 01/2026",
        tech: "Node.js, Vue.js, Ant Design Vue, SQL Server, Redis, Sequelize, SVN",
        desc: {
          en: `A management system for the <b>U Pharm Pass (UPP) pharmacy network</b>, supporting <b>100+ branches nationwide</b>, providing preferential pricing policies, membership management, and automated financial workflows.`,
          vi: `Hệ thống quản lý cho <b>mạng lưới nhà thuốc U Pharm Pass (UPP)</b>, hỗ trợ <b>hơn 100 chi nhánh trên toàn quốc</b>, cung cấp chính sách giá ưu đãi, quản lý thành viên và quy trình tài chính tự động.`
        },
        highlights: {
          en: [
            "<b>Designed and implemented database architecture</b> based on Figma designs and business requirements, supporting product, membership, and pricing management across <b>100+ pharmacy branches</b>",
            "<b>Developed automated background workflows using Cron Scheduler</b>, handling CRM data synchronization, monthly settlement generation, payment status updates, and debt record creation",
            "<b>Built RESTful APIs integrating CRM and internal systems</b>, enabling automated synchronization of customer and payment data",
            "<b>Improved system reliability</b> by implementing retry and error-handling mechanisms for scheduled jobs interacting with third-party APIs",
            "<b>Optimized database performance</b> by redesigning Sequelize queries and indexing strategies for settlement processing, payment tracking, and large financial datasets",
          ],
          vi: [
            "<b>Thiết kế và triển khai kiến trúc cơ sở dữ liệu</b> dựa trên thiết kế Figma và yêu cầu nghiệp vụ, hỗ trợ quản lý sản phẩm, thành viên và giá cho hơn <b>100 chi nhánh nhà thuốc</b>",
            "<b>Phát triển quy trình nền tự động</b> sử dụng Cron Scheduler, xử lý đồng bộ dữ liệu CRM, tạo bảng quyết toán hàng tháng, cập nhật trạng thái thanh toán và tạo bản ghi công nợ",
            "<b>Xây dựng RESTful APIs tích hợp CRM và hệ thống nội bộ</b>, cho phép đồng bộ tự động dữ liệu khách hàng và thanh toán",
            "<b>Cải thiện độ tin cậy hệ thống</b> bằng cách triển khai cơ chế thử lại và xử lý lỗi cho các tác vụ định kỳ tương tác với API bên thứ ba",
            "<b>Tối ưu hiệu suất cơ sở dữ liệu</b> bằng cách thiết kế lại truy vấn Sequelize và chiến lược indexing cho xử lý quyết toán, theo dõi thanh toán và tập dữ liệu tài chính lớn",
          ]
        }
      },
      {
        name: "ORDERTABLE",
        url: "https://table.nasys.vn",
        subtitle: { en: "POS & Restaurant Management System", vi: "Hệ thống POS & Quản lý nhà hàng" },
        period: "06/2024 – 01/2026",
        tech: "PHP, Laravel, Bootstrap, jQuery, WebSocket, MySQL, SVN",
        desc: {
          en: `Developed a <b>POS and restaurant management system</b> supporting order processing, inventory management, staff operations, and automated payments. The platform enables <b>real-time order synchronization between customers, cashiers, and kitchen displays</b>, and allows customers to place orders via <b>QR code at tables</b>.`,
          vi: `Phát triển hệ thống <b>POS và quản lý nhà hàng</b> hỗ trợ xử lý đơn hàng, quản lý kho, vận hành nhân viên và thanh toán tự động. Nền tảng cho phép <b>đồng bộ đơn hàng thời gian thực giữa khách hàng, thu ngân và màn hình bếp</b>, và cho phép khách hàng đặt món qua <b>mã QR tại bàn</b>.`
        },
        highlights: {
          en: [
            "<b>Built a real-time order processing system using Laravel Broadcasting and WebSockets</b>, synchronizing orders between customer ordering pages, cashier terminals, and kitchen displays",
            "<b>Implemented QR-based table ordering</b>, enabling customers to scan QR codes and place orders directly from mobile devices",
            "<b>Integrated digital payments via VietQR and mPOS</b>, including transaction verification logic to prevent duplicate payment confirmations",
            "<b>Developed inventory deduction logic</b> for both single products and composite items, ensuring accurate stock updates during order processing",
            "<b>Optimized system performance</b> by improving database queries and reducing redundant updates, increasing stability during peak order periods",
          ],
          vi: [
            "<b>Xây dựng hệ thống xử lý đơn hàng thời gian thực sử dụng Laravel Broadcasting và WebSockets</b>, đồng bộ đơn hàng giữa trang đặt món của khách, thiết bị thu ngân và màn hình bếp",
            "<b>Triển khai đặt món qua mã QR</b>, cho phép khách hàng quét mã QR và đặt món trực tiếp từ thiết bị di động",
            "<b>Tích hợp thanh toán kỹ thuật số qua VietQR và mPOS</b>, bao gồm logic xác thực giao dịch để ngăn chặn xác nhận thanh toán trùng lặp",
            "<b>Phát triển logic trừ kho</b> cho cả sản phẩm đơn lẻ và sản phẩm kết hợp, đảm bảo cập nhật tồn kho chính xác trong quá trình xử lý đơn hàng",
            "<b>Tối ưu hiệu suất hệ thống</b> bằng cách cải thiện truy vấn cơ sở dữ liệu và giảm cập nhật dư thừa, tăng độ ổn định trong giờ cao điểm",
          ]
        }
      },
      {
        name: "REMOTE7 (Korea)",
        url: "https://remote7.com",
        subtitle: { en: "Remote Computer Control System", vi: "Hệ thống điều khiển máy tính từ xa" },
        period: "12/2023 – 06/2024",
        tech: "PHP, jQuery, Bootstrap, WebSocket, Python, SVN",
        desc: {
          en: `Developed a system that allows users to <b>remotely control a computer through a web browser</b>, supporting folder navigation, file management, and command-line access on the client machine using <b>WebSocket-based real-time communication</b>.`,
          vi: `Phát triển hệ thống cho phép người dùng <b>điều khiển máy tính từ xa qua trình duyệt web</b>, hỗ trợ duyệt thư mục, quản lý file và truy cập dòng lệnh trên máy khách sử dụng <b>giao tiếp thời gian thực dựa trên WebSocket</b>.`
        },
        highlights: {
          en: [
            "<b>Resolved UI rendering issues caused by screen resolution differences</b>, optimizing canvas display for accurate remote screen visualization",
            "<b>Built adaptive screen scaling and dynamic resizing mechanisms</b>, enabling precise remote interaction across multiple devices and resolutions",
            "<b>Implemented mobile remote-control configurations</b>, supporting touch gestures such as zoom, click, and double-click for improved usability",
            "<b>Optimized WebSocket communication</b>, reducing latency between the remote client machine and the browser interface",
          ],
          vi: [
            "<b>Giải quyết vấn đề hiển thị UI do khác biệt độ phân giải màn hình</b>, tối ưu hiển thị canvas để hiển thị màn hình từ xa chính xác",
            "<b>Xây dựng cơ chế co giãn màn hình thích ứng và thay đổi kích thước động</b>, cho phép tương tác từ xa chính xác trên nhiều thiết bị và độ phân giải",
            "<b>Triển khai cấu hình điều khiển từ xa trên mobile</b>, hỗ trợ cử chỉ chạm như zoom, click và double-click để cải thiện trải nghiệm người dùng",
            "<b>Tối ưu giao tiếp WebSocket</b>, giảm độ trễ giữa máy khách từ xa và giao diện trình duyệt",
          ]
        }
      },
    ],
  },
  {
    company: "Khóa Vàng",
    url: "https://khoavang.vn",
    role: { en: "Full Stack Developer", vi: "Full Stack Developer" },
    period: "10/2023 - 12/2023",
    projects: [
      {
        name: "E-commerce Platform",
        subtitle: { en: "Computer Hardware Sales", vi: "Bán phần cứng máy tính" },
        period: "10/2023 - 12/2023",
        tech: "Laravel, PHP, jQuery, Bootstrap, MySQL, GitHub",
        desc: {
          en: `Developed an <b>e-commerce platform for computer hardware sales</b> and after-sales services, supporting product browsing, order management, and warranty tracking.`,
          vi: `Phát triển <b>nền tảng thương mại điện tử bán phần cứng máy tính</b> và dịch vụ hậu mãi, hỗ trợ duyệt sản phẩm, quản lý đơn hàng và theo dõi bảo hành.`
        },
        highlights: {
          en: [
            "Collaborated with the UX/UI team to optimize the user interface, leading to a 20% reduction in bounce rate and an overall improvement in user satisfaction",
            "Developed responsive frontend interfaces for product browsing and purchasing workflows",
            "Implemented a warranty-tracking module that simplified <b>product warranty management for support staff</b>",
            "Designed and implemented a <b>customer data storage structure to manage user profiles and purchase history</b>",
            "Fixed UI issues and improved responsive layouts, ensuring <b>consistent display across multiple screen sizes and devices</b>",
          ],
          vi: [
            "Phối hợp với nhóm UX/UI để tối ưu giao diện người dùng, giúp giảm 20% tỷ lệ thoát trang và cải thiện sự hài lòng của người dùng",
            "Phát triển giao diện frontend responsive cho quy trình duyệt sản phẩm và mua hàng",
            "Triển khai module theo dõi bảo hành giúp đơn giản hóa việc <b>quản lý bảo hành sản phẩm nội bộ cho nhân viên hỗ trợ</b>",
            "Thiết kế và triển khai cấu trúc lưu trữ dữ liệu khách hàng để quản lý hồ sơ người dùng và lịch sử mua hàng",
            "Sửa lỗi UI và cải thiện bố cục responsive, <b>đảm bảo hiển thị nhất quán trên nhiều kích thước màn hình và thiết bị</b>",
          ]
        }
      },
    ],
  },
  {
    company: "ZERO NINE JSC",
    url: "",
    role: { en: "Frontend Intern", vi: "Thực tập sinh Frontend" },
    period: "06/2023 - 07/2023",
    projects: [
      {
        name: "E-commerce Platform",
        subtitle: { en: "Laptop Sales", vi: "Bán laptop" },
        period: "06/2023 - 07/2023",
        tech: "Angular, React, jQuery, Bootstrap, GitHub",
        desc: {
          en: `Developed and maintained an <b>e-commerce platform for laptop sales</b>.`,
          vi: `Phát triển và bảo trì <b>nền tảng thương mại điện tử bán laptop</b>.`
        },
        highlights: {
          en: [
            "Fixed UI/UX issues and improved responsive layouts across multiple devices",
            "Optimized CSS styles and frontend components for better maintainability",
            "Assisted in developing a migration script to clean duplicate historical records in the database",
            "Implemented SEO best practices, leading to a 15% increase in organic traffic and improving search engine ranking positions",
          ],
          vi: [
            "Sửa lỗi UI/UX và cải thiện bố cục responsive trên nhiều thiết bị",
            "Tối ưu CSS và các component frontend để dễ bảo trì hơn",
            "Hỗ trợ phát triển script migration để làm sạch các bản ghi lịch sử trùng lặp trong cơ sở dữ liệu",
            "Triển khai các best practice SEO, giúp tăng 15% lượng truy cập tự nhiên và cải thiện thứ hạng trên công cụ tìm kiếm",
          ]
        }
      },
    ],
  },
];

// Component ProjectCard được cải tiến
const ProjectCard = ({ proj, index }: { proj: any; index: number }) => {
  const { t } = useLanguage();

  return (
    <div
      className="group relative glass rounded-xl p-6 opacity-0 animate-fade-in hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Gradient border effect on hover */}
      {/* <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" /> */}

      {/* Timeline dot */}
      <div className="absolute -left-[2.35rem] top-0 w-3 h-3 rounded-full bg-primary border-2 border-background group-hover:scale-150 transition-transform duration-300" />

      {/* Project header */}
      <div className="relative z-10">
        <div className="flex flex-wrap items-baseline gap-2 mb-1">
          <h4 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors">
            {(() => {
              if (proj.url) {
                return <a href={proj.url} target="_blank" rel="noopener noreferrer">{proj.name}</a>;
              } else {
                return proj.name;
              }
            })()}
          </h4>
          <p className="text-sm text-muted-foreground" dangerouslySetInnerHTML={{
            __html: t(proj.subtitle.en, proj.subtitle.vi)
          }} />
        </div>

        <p className="text-xs text-primary font-heading mb-3 flex items-center gap-1">

          {proj.period}
        </p>

        {/* Tech Cloud - Phần được cải tiến */}
        <TechCloud techs={proj.tech} />

        {/* Description */}
        <p
          className="text-sm text-muted-foreground mb-4 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: t(proj.desc.en, proj.desc.vi)
          }}
        />

        {/* Highlights with better styling */}
        <ul className="space-y-2">
          {(t(proj.highlights.en.join("|||"), proj.highlights.vi.join("|||"))).split("|||").map((h, k) => (
            <li key={k} className="text-sm text-secondary-foreground flex gap-2 group/item">
              <span className="text-primary shrink-0 opacity-70 group-hover/item:opacity-100 transition-opacity">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
              </span>
              <p className="group-hover/item:translate-x-1 transition-transform duration-300"
                dangerouslySetInnerHTML={{
                  __html: h
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="text-3xl font-bold font-heading text-gradient mb-12 inline-block relative">
          {t("Experience", "Kinh nghiệm")}
          <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              {/* Company header with hover effect */}
              <div className="flex items-center gap-3 mb-6 group/company">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover/company:scale-110 transition-transform duration-300 group-hover/company:bg-primary/20">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl">
                    {(() => {
                      if (exp.url) {
                        return <a href={exp.url} target="_blank" rel="noopener noreferrer">{exp.company}</a>;
                      } else {
                        return exp.company;
                      }
                    })()}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover/company:w-full transition-all duration-300" />
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary" />
                    {t(exp.role.en, exp.role.vi)} · {exp.period}
                  </p>
                </div>
              </div>

              {/* Projects */}
              <div className="ml-5 border-l-2 border-border/50 pl-8 space-y-8 relative">
                {/* Vertical line gradient */}
                <div className="absolute left-0 top-1 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

                {exp.projects.map((proj, j) => (
                  <ProjectCard key={j} proj={proj} index={i * 3 + j} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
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

export default ExperienceSection;
