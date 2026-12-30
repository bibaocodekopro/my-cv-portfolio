import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";

type Proj = {
  name: string;
  url?: string;
  subtitle: { en: string; vi: string };
  period: string;
  tech: string;
  desc: { en: string; vi: string };
  highlights: { en: string[]; vi: string[] };
};

type Exp = {
  company: string;
  url?: string;
  role: { en: string; vi: string };
  period: string;
  place?: string;
  accent: string;
  projects: Proj[];
};

const experiences: Exp[] = [
  {
    company: "ITVINA",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    period: "05/2026 – Present",
    place: "HCMC",
    accent: "text-[hsl(168_84%_52%)]",
    projects: [
      {
        name: "SMARTPOST",
        subtitle: { en: "Logistics & Delivery Management Platform", vi: "Nền tảng quản lý giao vận" },
        period: "05/2026 – Present",
        tech: "PHP, Zend Framework, Laravel, MySQL, jQuery, React Native, Docker, GitLab, Linux",
        desc: {
          en: "End-to-end delivery management covering <b>order creation, dispatch, pickup/delivery, financial reconciliation</b> and multi-channel integration (CRM, accounting, HR, Shipper App, Customer App).",
          vi: "Hệ thống quản lý giao vận toàn trình: <b>tạo đơn, điều phối, lấy/giao hàng, đối soát tài chính</b> và tích hợp đa kênh (CRM, kế toán, nhân sự, app shipper, app khách hàng).",
        },
        highlights: {
          en: [
            "<b>Proposed and implemented an automated misrouted-order detection workflow</b>, reducing delivery errors and improving dispatch efficiency",
            "<b>Optimized complex SQL queries and core application logic</b>, significantly improving response times on high-load screens",
            "<b>Owned end-to-end development and deployment of the React Native mobile apps</b>, using AI-assisted workflows to accelerate delivery on a large legacy codebase",
          ],
          vi: [
            "<b>Đề xuất và triển khai luồng phát hiện đơn giao sai tuyến tự động</b>, giảm lỗi giao hàng và tăng hiệu quả điều phối",
            "<b>Tối ưu truy vấn SQL phức tạp và logic lõi</b>, cải thiện rõ thời gian phản hồi ở các màn hình tải nặng",
            "<b>Phụ trách toàn bộ vòng đời phát triển & phát hành app React Native</b>, dùng workflow AI-assisted để tăng tốc trên codebase legacy lớn",
          ],
        },
      },
    ],
  },
  {
    company: "NASYS",
    url: "https://nasys.vn",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    period: "07/2023 – 02/2026",
    place: "HCMC",
    accent: "text-[hsl(262_90%_74%)]",
    projects: [
      {
        name: "U PHARM PASS (UPP)",
        url: "https://upharmpass.ubcare.co.kr/",
        subtitle: { en: "Pharmacy Chain Management System", vi: "Hệ thống quản lý chuỗi nhà thuốc" },
        period: "07/2025 – 01/2026",
        tech: "Node.js, Vue.js, Ant Design Vue, SQL Server, Redis, Sequelize, SVN",
        desc: {
          en: "Operations management platform for the <b>U Pharm Pass pharmacy network — 100+ branches nationwide</b>.",
          vi: "Nền tảng vận hành cho <b>mạng lưới nhà thuốc U Pharm Pass — hơn 100 chi nhánh toàn quốc</b>.",
        },
        highlights: {
          en: [
            "<b>Architected a scalable database structure</b> supporting seamless operations across 100+ branches",
            "Built automated background jobs with <b>Cron Scheduler</b>; improved reliability <b>by 40%</b> through retry and error-handling for third-party API calls",
            "Developed RESTful APIs integrating <b>CRM and internal systems</b> to automate customer and payment data synchronization",
          ],
          vi: [
            "<b>Thiết kế cấu trúc dữ liệu mở rộng được</b>, vận hành trơn tru cho hơn 100 chi nhánh",
            "Xây job nền tự động bằng <b>Cron Scheduler</b>; tăng độ tin cậy <b>40%</b> nhờ retry và xử lý lỗi khi gọi API bên thứ ba",
            "Xây RESTful APIs tích hợp <b>CRM và hệ thống nội bộ</b>, tự động đồng bộ dữ liệu khách hàng và thanh toán",
          ],
        },
      },
      {
        name: "ORDERTABLE",
        url: "https://table.nasys.vn",
        subtitle: { en: "Restaurant POS & Management System", vi: "POS & quản lý nhà hàng" },
        period: "12/2024 – 10/2025",
        tech: "PHP, Laravel, Bootstrap, jQuery, WebSocket, MySQL, SVN",
        desc: {
          en: "Real-time POS: <b>customer menus, cashier terminals and kitchen displays</b> stay in sync, with QR table ordering and integrated digital payments.",
          vi: "POS thời gian thực: <b>menu khách, quầy thu ngân và màn bếp</b> luôn đồng bộ, kèm gọi món bằng QR tại bàn và thanh toán điện tử tích hợp.",
        },
        highlights: {
          en: [
            "Engineered real-time order processing with <b>Laravel Broadcasting + WebSockets</b>, syncing menus, cashier and kitchen displays at <b>&lt;100ms latency</b>",
            "Implemented <b>QR-code table ordering</b> and <b>VietQR / mPOS payments</b> with transaction validation to prevent duplicate confirmations",
            "Built inventory deduction logic for single items and combos; optimized queries to <b>increase peak-hour stability by 35%</b>",
          ],
          vi: [
            "Xây xử lý đơn thời gian thực bằng <b>Laravel Broadcasting + WebSockets</b>, đồng bộ menu, thu ngân và màn bếp với <b>độ trễ &lt;100ms</b>",
            "Triển khai <b>gọi món bằng QR tại bàn</b> và thanh toán <b>VietQR / mPOS</b> kèm kiểm tra giao dịch tránh xác nhận trùng",
            "Xây logic trừ kho cho món đơn và combo; tối ưu truy vấn <b>tăng 35% độ ổn định giờ cao điểm</b>",
          ],
        },
      },
      {
        name: "REMOTE7 (Korea)",
        url: "https://remote7.com",
        subtitle: { en: "Browser-Based Remote Desktop", vi: "Điều khiển máy tính qua trình duyệt" },
        period: "07/2023 – 02/2024",
        tech: "PHP, jQuery, Bootstrap, WebSocket, Python, SVN",
        desc: {
          en: "Remote control of a computer from the browser: folder navigation, file management and command line over <b>WebSocket</b>.",
          vi: "Điều khiển máy tính từ xa qua trình duyệt: duyệt thư mục, quản lý file và dòng lệnh qua <b>WebSocket</b>.",
        },
        highlights: {
          en: [
            "Implemented <b>dynamic screen scaling</b> and optimized <b>HTML5 canvas</b> rendering to fix UI distortion across resolutions",
            "Optimized WebSocket communication, <b>cutting latency by 50%</b> between remote clients and the control interface",
          ],
          vi: [
            "Triển khai <b>co giãn màn hình động</b> và tối ưu render <b>HTML5 canvas</b>, xử lý lỗi hiển thị do khác độ phân giải",
            "Tối ưu WebSocket, <b>giảm 50% độ trễ</b> giữa máy khách và giao diện điều khiển",
          ],
        },
      },
    ],
  },
  {
    company: "Khóa Vàng",
    url: "https://khoavang.vn",
    role: { en: "PHP Developer", vi: "PHP Developer" },
    period: "05/2023 – 06/2023",
    place: "HCMC",
    accent: "text-[hsl(32_96%_68%)]",
    projects: [
      {
        name: "KhoaVang.vn",
        subtitle: { en: "Computer Hardware E-commerce", vi: "TMĐT phần cứng máy tính" },
        period: "05/2023 – 06/2023",
        tech: "Laravel, PHP, jQuery, Bootstrap, MySQL, GitHub",
        desc: {
          en: "E-commerce platform for computer hardware sales with after-sales service and warranty tracking.",
          vi: "Nền tảng TMĐT bán phần cứng máy tính kèm hậu mãi và theo dõi bảo hành.",
        },
        highlights: {
          en: [
            "Built responsive commerce interfaces with the UX/UI team, <b>reducing bounce rate by 20%</b>",
            "Implemented a <b>warranty tracking module</b> and customer purchase history to streamline support",
          ],
          vi: [
            "Xây giao diện bán hàng responsive cùng team UX/UI, <b>giảm 20% tỷ lệ thoát trang</b>",
            "Xây <b>module theo dõi bảo hành</b> và lịch sử mua hàng, giúp đội hỗ trợ xử lý nhanh hơn",
          ],
        },
      },
    ],
  },
  {
    company: "ZERO NINE JSC",
    role: { en: "Frontend Developer Intern", vi: "Thực tập sinh Frontend" },
    period: "02/2023 – 04/2023",
    place: "HCMC",
    accent: "text-[hsl(330_84%_70%)]",
    projects: [
      {
        name: "Internal web systems",
        subtitle: { en: "Company website & internal tools", vi: "Website công ty & hệ thống nội bộ" },
        period: "02/2023 – 04/2023",
        tech: "Angular, React, jQuery, Bootstrap, GitHub",
        desc: {
          en: "Maintained the company website and internal web systems.",
          vi: "Phát triển và bảo trì website công ty cùng hệ thống web nội bộ.",
        },
        highlights: {
          en: [
            "Fixed UI/UX issues, refactored CSS/responsive components and applied SEO practices, <b>increasing organic traffic by 15%</b>",
            "Wrote database migration scripts to clean up duplicate historical records",
          ],
          vi: [
            "Sửa lỗi UI/UX, refactor CSS/component responsive và áp dụng SEO, <b>tăng 15% traffic tự nhiên</b>",
            "Viết script migration làm sạch bản ghi lịch sử trùng lặp",
          ],
        },
      },
    ],
  },
];

const ProjectCard = ({ proj, index, accent, exp_period }: { proj: Proj; index: number; accent: string; exp_period: string }) => {
  const { t } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-2xl border border-border/70 bg-card/40 p-6 sm:p-7 transition-colors hover:border-border overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[hsl(168_84%_52%)]/[0.06] via-transparent to-[hsl(262_90%_68%)]/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <header className="relative flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
        <h4 className="font-heading font-semibold text-lg sm:text-xl tracking-tight">
          {proj.url ? (
            <a href={proj.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              {proj.name}
            </a>
          ) : (
            proj.name
          )}
        </h4>
        <span className="text-sm text-muted-foreground">{t(proj.subtitle.en, proj.subtitle.vi)}</span>
        <span className={`ml-auto font-mono text-[11px] ${accent}`}>{exp_period !== proj.period ? proj.period : ""}</span>
      </header>

      <div className="relative flex flex-wrap gap-1.5 mt-4 mb-5">
        {proj.tech.split(", ").map((tech, i) => (
          <span
            key={i}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-mono text-muted-foreground border border-border bg-background/50 hover:text-primary hover:border-primary/50 transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>

      <p
        className="relative text-sm text-muted-foreground leading-relaxed mb-4 max-w-[72ch]"
        dangerouslySetInnerHTML={{ __html: t(proj.desc.en, proj.desc.vi) }}
      />

      <ul className="relative space-y-2.5">
        {(t(proj.highlights.en.join("|||"), proj.highlights.vi.join("|||"))).split("|||").map((h, k) => (
          <li key={k} className="flex gap-3 text-sm text-secondary-foreground">
            <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[hsl(168_84%_52%)] to-[hsl(262_90%_68%)] shrink-0" />
            <p className="leading-relaxed" dangerouslySetInnerHTML={{ __html: h }} />
          </li>
        ))}
      </ul>
    </motion.article>
  );
};

const ExperienceSection = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative pt-24 pb-8 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-24 right-0 w-[420px] h-[420px] rounded-full bg-[hsl(262_90%_60%)]/10 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary/70" />
            <span className="font-mono-label text-primary/90">{t("Career", "Sự nghiệp")}</span>
          </div>
          <h2 className="font-heading font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,4.2vw,3.2rem)] [text-wrap:balance]">
            {t("Where I've worked", "Tôi đã làm ở đâu")}{" "}
            <span className="text-muted-foreground">{t("and what shipped.", "và đã ship gì.")}</span>
          </h2>
        </motion.div>

        <div className="mt-14 space-y-20">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <header className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 pr-1">
                <span className="font-mono text-xs text-muted-foreground/70">{String(experiences.length - i).padStart(2, "0")}</span>
                <Briefcase className="w-4 h-4 text-primary" />
                <h3 className="font-heading font-bold text-xl sm:text-2xl tracking-tight">
                  {exp.url ? (
                    <a href={exp.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                      {exp.company}
                    </a>
                  ) : exp.company}
                </h3>
                <span className="text-sm text-muted-foreground">{t(exp.role.en, exp.role.vi)}</span>
                <span className="ml-auto flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  {exp.place && <><MapPin className="w-3 h-3" />{exp.place}</>}
                  <span className={exp.accent}>{exp.period}</span>
                </span>
              </header>

              <div className="ml-1 sm:ml-2 border-l border-border/70 pl-5 sm:pl-8 space-y-5 relative">
                <div className="absolute -left-[5px] -top-1 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
                <div className="absolute left-[-1px] top-1 h-24 w-px bg-gradient-to-b from-primary to-transparent" />
                {exp.projects.map((proj, j) => (
                  <ProjectCard key={proj.name + j} proj={proj} index={j} accent={exp.accent} exp_period={exp.period} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
