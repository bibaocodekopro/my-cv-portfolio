import { useLanguage } from "@/contexts/LanguageContext";
import { Bot, Database, Wrench, ArrowRight, CheckCircle2 } from "lucide-react";

type Service = {
  icon: typeof Bot;
  title: { en: string; vi: string };
  tagline: { en: string; vi: string };
  bullets: { en: string[]; vi: string[] };
  deliverables: { en: string; vi: string };
};

const services: Service[] = [
  {
    icon: Database,
    title: { en: "Data Scraping & Automation", vi: "Thu thập dữ liệu & Tự động hóa" },
    tagline: {
      en: "Stop doing by hand what a script can do every night.",
      vi: "Đừng làm tay việc mà một con script có thể chạy mỗi đêm.",
    },
    bullets: {
      en: [
        "Crawl products, prices, listings, reviews from any site (Shopee, Facebook, real-estate, job boards...)",
        "Scheduled exports to Excel / Google Sheets / your database",
        "Competitor price tracking with alerts to Zalo or Telegram when something changes",
        "Anti-block handling: rotating proxies, retries, captcha-aware flow",
      ],
      vi: [
        "Cào sản phẩm, giá, tin đăng, đánh giá từ mọi website (Shopee, Facebook, BĐS, tuyển dụng...)",
        "Xuất dữ liệu định kỳ ra Excel / Google Sheets / database của bạn",
        "Theo dõi giá đối thủ, báo về Zalo hoặc Telegram khi có thay đổi",
        "Chống chặn: xoay proxy, tự thử lại, xử lý captcha",
      ],
    },
    deliverables: {
      en: "Working tool + source code + setup guide. Runs on your PC, a VPS, or a cron job.",
      vi: "Tool chạy được + source code + hướng dẫn cài đặt. Chạy trên máy bạn, VPS hoặc cron.",
    },
  },
  {
    icon: Bot,
    title: { en: "AI Chatbot & Agent Integration", vi: "Tích hợp Chatbot & AI Agent" },
    tagline: {
      en: "An assistant that actually answers from your own data.",
      vi: "Trợ lý trả lời dựa trên chính dữ liệu của bạn.",
    },
    bullets: {
      en: [
        "Chatbot trained on your docs, products, or FAQ (RAG) — answers in Vietnamese",
        "Auto-reply for Facebook inbox / Zalo / website chat, escalates to a human when unsure",
        "AI agents that read emails, create orders, update your CRM or Google Sheets",
        "n8n / Make workflows wired to OpenAI, Claude or a local model",
      ],
      vi: [
        "Chatbot huấn luyện trên tài liệu, sản phẩm, FAQ của bạn (RAG) — trả lời tiếng Việt",
        "Tự động trả lời inbox Facebook / Zalo / chat website, chuyển người thật khi không chắc",
        "AI agent đọc email, tạo đơn, cập nhật CRM hoặc Google Sheets",
        "Workflow n8n / Make nối với OpenAI, Claude hoặc model chạy nội bộ",
      ],
    },
    deliverables: {
      en: "Deployed bot + prompt/knowledge base + admin guide. You keep the API keys.",
      vi: "Bot chạy thật + prompt/knowledge base + hướng dẫn quản trị. Bạn giữ API key.",
    },
  },
  {
    icon: Wrench,
    title: { en: "PHP / Laravel Maintenance & Rescue", vi: "Bảo trì & Cứu hộ PHP / Laravel" },
    tagline: {
      en: "Legacy system acting up? I have lived in those codebases.",
      vi: "Hệ thống cũ trục trặc? Tôi đã sống trong những codebase đó.",
    },
    bullets: {
      en: [
        "Bug fixing, slow-query tuning, feature additions on Laravel or legacy PHP (Zend, plain PHP)",
        "Payment integration: VietQR, mPOS, VNPay, MoMo — with duplicate-transaction protection",
        "Real-time features with WebSocket: order sync, kitchen display, notifications",
        "Clean handover: documented changes, no lock-in to me",
      ],
      vi: [
        "Sửa lỗi, tối ưu truy vấn chậm, thêm tính năng cho Laravel hoặc PHP cũ (Zend, PHP thuần)",
        "Tích hợp thanh toán: VietQR, mPOS, VNPay, MoMo — kèm chống trùng giao dịch",
        "Tính năng thời gian thực với WebSocket: đồng bộ đơn, màn bếp, thông báo",
        "Bàn giao sạch: thay đổi có tài liệu, không khoá bạn vào tôi",
      ],
    },
    deliverables: {
      en: "Fixed code in your repo (Git/SVN), changelog, and 7 days of free follow-up.",
      vi: "Code đã sửa trong repo của bạn (Git/SVN), changelog và 7 ngày hỗ trợ miễn phí.",
    },
  },
];

const steps = [
  {
    n: "01",
    en: "You describe the problem (Zalo / email) — 15 minutes",
    vi: "Bạn mô tả vấn đề (Zalo / email) — 15 phút",
  },
  {
    n: "02",
    en: "I reply with scope, price and a working demo — within 24h",
    vi: "Tôi trả lời phạm vi, giá và demo chạy được — trong 24h",
  },
  {
    n: "03",
    en: "30–50% deposit, then I build. Daily progress updates",
    vi: "Đặt cọc 30–50%, tôi bắt tay làm. Cập nhật tiến độ mỗi ngày",
  },
  {
    n: "04",
    en: "You test, I fix, then code + docs are handed over",
    vi: "Bạn nghiệm thu, tôi sửa, sau đó bàn giao code + tài liệu",
  },
];

const ServicesSection = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="services" className="pt-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="relative inline-block mb-4">
          <h2 className="text-3xl font-bold font-heading text-gradient">
            {t("Freelance Services", "Dịch vụ Freelance")}
          </h2>
          <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
        </div>

        <p className="text-muted-foreground max-w-2xl mt-6 mb-12">
          {t(
            "Small, well-scoped jobs I can ship fast on top of 3 years of production PHP/Node experience. Remote, 4 hours a day, source code always yours.",
            "Các đầu việc nhỏ, phạm vi rõ ràng — tôi giao nhanh dựa trên 3 năm kinh nghiệm PHP/Node thực chiến. Làm remote, 4 giờ mỗi ngày, source code luôn thuộc về bạn."
          )}
        </p>

        {/* Service cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="group relative glass rounded-xl p-6 flex flex-col opacity-0 animate-fade-in hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: "forwards" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/20">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-lg leading-snug">{t(s.title.en, s.title.vi)}</h3>
                </div>

                <p className="text-sm text-primary/90 mb-4 italic">{t(s.tagline.en, s.tagline.vi)}</p>

                <ul className="space-y-2 mb-5 flex-1">
                  {s.bullets[lang].map((b, bi) => (
                    <li key={bi} className="text-sm text-secondary-foreground flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5 opacity-70" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-border pt-3 text-xs text-muted-foreground">
                  {t("You get: ", "Bạn nhận được: ")}
                  {t(s.deliverables.en, s.deliverables.vi)}
                </div>

                <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>

        {/* Process */}
        <div className="mt-14 glass rounded-xl p-6">
          <h3 className="font-heading font-bold text-lg mb-5">
            {t("How we work together", "Cách chúng ta làm việc")}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((st) => (
              <div key={st.n} className="flex gap-3">
                <span className="font-heading font-bold text-primary/60 text-lg">{st.n}</span>
                <p className="text-sm text-muted-foreground">{t(st.en, st.vi)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:glow-strong transition-all hover:scale-105"
          >
            {t("Get a quote in 24h", "Nhận báo giá trong 24h")}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="https://zalo.me/0382460421"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-105"
          >
            {t("Chat on Zalo", "Chat Zalo")}
          </a>
        </div>
      </div>

      <style>{`\n        @keyframes fade-in {\n          from { opacity: 0; }\n          to { opacity: 1; }\n        }\n        .animate-fade-in {\n          animation: fade-in 0.6s ease-out forwards;\n        }\n      `}</style>
    </section>
  );
};

export default ServicesSection;
