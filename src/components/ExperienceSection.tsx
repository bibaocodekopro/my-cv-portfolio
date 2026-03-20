import { useLanguage } from "@/contexts/LanguageContext";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "NASYS",
    role: { en: "Full Stack Developer", vi: "Full Stack Developer" },
    period: "12/2023 - 02/2026",
    projects: [
      {
        name: "U PHARM PASS (Korea)",
        subtitle: { en: "Pharmacy Management System", vi: "Hệ thống quản lý nhà thuốc" },
        period: "07/2025 - 01/2026",
        tech: "Node.js, Vue.js, Ant Design Vue, SQL Server, Redis, Sequelize, SVN",
        desc: {
          en: "Management system for UPP pharmacy network, supporting 100+ branches nationwide with pricing policies, membership management, and automated financial workflows.",
          vi: "Hệ thống quản lý mạng lưới nhà thuốc UPP, hỗ trợ hơn 100 chi nhánh trên toàn quốc với chính sách giá, quản lý thành viên và quy trình tài chính tự động."
        },
        highlights: {
          en: [
            "Designed database architecture supporting product, membership, and pricing management across 100+ branches",
            "Developed automated background workflows using Cron Scheduler for CRM sync and settlement generation",
            "Built RESTful APIs integrating CRM and internal systems",
            "Optimized database performance for settlement processing and large financial datasets",
          ],
          vi: [
            "Thiết kế kiến trúc cơ sở dữ liệu hỗ trợ quản lý sản phẩm, thành viên và giá cả cho hơn 100 chi nhánh",
            "Phát triển quy trình nền tự động sử dụng Cron Scheduler cho đồng bộ CRM và tạo bảng quyết toán",
            "Xây dựng RESTful APIs tích hợp CRM và hệ thống nội bộ",
            "Tối ưu hiệu suất cơ sở dữ liệu cho xử lý quyết toán và tập dữ liệu tài chính lớn",
          ]
        }
      },
      {
        name: "ORDERTABLE",
        subtitle: { en: "POS & Restaurant Management", vi: "Hệ thống POS & Quản lý nhà hàng" },
        period: "06/2024 – 01/2026",
        tech: "PHP, Laravel, Bootstrap, jQuery, WebSocket, MySQL, SVN",
        desc: {
          en: "POS system with real-time order sync between customers, cashiers, and kitchen displays via QR code ordering.",
          vi: "Hệ thống POS với đồng bộ đơn hàng thời gian thực giữa khách hàng, thu ngân và bếp qua mã QR."
        },
        highlights: {
          en: [
            "Built real-time order processing with Laravel Broadcasting and WebSockets",
            "Implemented QR-based table ordering for mobile devices",
            "Integrated VietQR and mPOS digital payments with duplicate prevention",
            "Optimized database queries for peak order performance",
          ],
          vi: [
            "Xây dựng xử lý đơn hàng thời gian thực với Laravel Broadcasting và WebSockets",
            "Triển khai đặt món qua QR code cho thiết bị di động",
            "Tích hợp thanh toán VietQR và mPOS với chống trùng lặp",
            "Tối ưu truy vấn cơ sở dữ liệu cho hiệu suất cao điểm",
          ]
        }
      },
      {
        name: "REMOTE7 (Korea)",
        subtitle: { en: "Remote Computer Control System", vi: "Hệ thống điều khiển máy tính từ xa" },
        period: "12/2023 – 06/2024",
        tech: "PHP, jQuery, Bootstrap, WebSocket, Python, SVN",
        desc: {
          en: "Web-based remote computer control supporting folder navigation, file management, and command-line access via WebSocket.",
          vi: "Điều khiển máy tính từ xa qua web hỗ trợ duyệt thư mục, quản lý file và truy cập dòng lệnh qua WebSocket."
        },
        highlights: {
          en: [
            "Resolved UI rendering issues from screen resolution differences",
            "Built adaptive screen scaling across multiple devices",
            "Optimized WebSocket communication for reduced latency",
            "Implemented mobile touch gestures for remote control",
          ],
          vi: [
            "Giải quyết vấn đề hiển thị UI do khác biệt độ phân giải",
            "Xây dựng cơ chế co giãn màn hình tự động cho nhiều thiết bị",
            "Tối ưu giao tiếp WebSocket giảm độ trễ",
            "Triển khai cử chỉ chạm trên mobile cho điều khiển từ xa",
          ]
        }
      },
    ],
  },
  {
    company: "Khóa Vàng",
    role: { en: "PHP Developer", vi: "PHP Developer" },
    period: "10/2023 - 12/2023",
    projects: [
      {
        name: "E-commerce Platform",
        subtitle: { en: "Computer Hardware Sales", vi: "Bán phần cứng máy tính" },
        period: "10/2023 - 12/2023",
        tech: "Laravel, PHP, jQuery, Bootstrap, MySQL, GitHub",
        desc: {
          en: "E-commerce platform for computer hardware sales with warranty tracking.",
          vi: "Nền tảng thương mại điện tử bán phần cứng máy tính với theo dõi bảo hành."
        },
        highlights: {
          en: [
            "Optimized UI leading to 20% reduction in bounce rate",
            "Implemented warranty-tracking module for support staff",
            "Designed customer data storage for user profiles and purchase history",
          ],
          vi: [
            "Tối ưu UI giảm 20% tỷ lệ thoát trang",
            "Triển khai module theo dõi bảo hành cho nhân viên hỗ trợ",
            "Thiết kế lưu trữ dữ liệu khách hàng cho hồ sơ và lịch sử mua hàng",
          ]
        }
      },
    ],
  },
  {
    company: "ZERO NINE JSC",
    role: { en: "Frontend Intern", vi: "Thực tập sinh Frontend" },
    period: "7/2023 - 9/2023",
    projects: [
      {
        name: "Company Website",
        subtitle: { en: "Internal Web Systems", vi: "Hệ thống web nội bộ" },
        period: "7/2023 - 9/2023",
        tech: "Angular, React, jQuery, Bootstrap, GitHub",
        desc: {
          en: "Contributing to development and maintenance of company website and internal web systems.",
          vi: "Đóng góp vào phát triển và bảo trì website công ty và hệ thống web nội bộ."
        },
        highlights: {
          en: [
            "Implemented SEO best practices, increasing organic traffic by 15%",
            "Assisted in developing migration script for duplicate records cleanup",
          ],
          vi: [
            "Triển khai SEO tối ưu, tăng 15% lượng truy cập tự nhiên",
            "Hỗ trợ phát triển script migration xử lý bản ghi trùng lặp",
          ]
        }
      },
    ],
  },
];

const ExperienceSection = () => {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold font-heading text-gradient mb-12">
          {t("Experience", "Kinh nghiệm")}
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              {/* Company header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg">{exp.company}</h3>
                  <p className="text-sm text-muted-foreground">
                    {t(exp.role.en, exp.role.vi)} · {exp.period}
                  </p>
                </div>
              </div>

              {/* Projects */}
              <div className="ml-5 border-l-2 border-border pl-8 space-y-8">
                {exp.projects.map((proj, j) => (
                  <div
                    key={j}
                    className="glass rounded-xl p-6 relative opacity-0 animate-fade-in"
                    style={{ animationDelay: `${(i * 3 + j) * 0.1}s` }}
                  >
                    <div className="absolute -left-[2.85rem] top-6 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                    <div className="flex flex-wrap items-baseline gap-2 mb-1">
                      <h4 className="font-heading font-semibold">{proj.name}</h4>
                      <span className="text-sm text-muted-foreground">— {t(proj.subtitle.en, proj.subtitle.vi)}</span>
                    </div>
                    <p className="text-xs text-primary font-heading mb-2">{proj.period}</p>
                    <p className="text-sm text-muted-foreground mb-3">{t(proj.desc.en, proj.desc.vi)}</p>
                    <p className="text-xs text-muted-foreground mb-3 font-heading">{proj.tech}</p>
                    <ul className="space-y-1.5">
                      {(t(proj.highlights.en.join("|||"), proj.highlights.vi.join("|||"))).split("|||").map((h, k) => (
                        <li key={k} className="text-sm text-secondary-foreground flex gap-2">
                          <span className="text-primary mt-1 shrink-0">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
