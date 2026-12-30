import { useLanguage } from "@/contexts/LanguageContext";
import { Bot, Database, Wrench, ArrowUpRight, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    title: { en: "Data scraping & automation", vi: "Cào dữ liệu & tự động hóa" },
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
    title: { en: "AI chatbot & agents", vi: "Chatbot & AI agent" },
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
    title: { en: "PHP / Laravel rescue", vi: "Cứu hộ PHP / Laravel" },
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
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="services" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-primary/70" />
            <span className="font-mono-label text-primary/90">
              {t("Freelance services", "Dịch vụ freelance")}
            </span>
          </div>

          <h2 className="font-heading font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,4.2vw,3.2rem)] max-w-3xl [text-wrap:balance]">
            {t("Three things I do", "Ba việc tôi làm")}{" "}
            <span className="text-muted-foreground">
              {t("fast, and properly.", "nhanh, và đúng cách.")}
            </span>
          </h2>

          <p className="mt-5 text-muted-foreground max-w-2xl leading-relaxed">
            {t(
              "Small, well-scoped jobs on top of 3 years of production PHP/Node experience. Remote, 4 hours a day, source code always yours.",
              "Các đầu việc nhỏ, phạm vi rõ ràng — dựa trên 3 năm kinh nghiệm PHP/Node thực chiến. Làm remote, 4 giờ mỗi ngày, source code luôn thuộc về bạn."
            )}
          </p>
        </motion.div>

        {/* numbering list, expandable */}
        <div className="mt-14 border-t border-border/70">
          {services.map((s, i) => {
            const Icon = s.icon;
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="border-b border-border/70"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group w-full text-left py-6 sm:py-7 flex items-start gap-5 sm:gap-8"
                >
                  <span className="font-mono text-xs text-primary/70 pt-2 shrink-0">
                    0{i + 1}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-primary shrink-0" />
                      <span className="font-heading font-semibold text-xl sm:text-2xl tracking-tight group-hover:text-primary transition-colors">
                        {t(s.title.en, s.title.vi)}
                      </span>
                    </span>
                    <span className="block mt-2 text-sm text-muted-foreground max-w-2xl">
                      {t(s.tagline.en, s.tagline.vi)}
                    </span>
                  </span>

                  <span className="shrink-0 mt-0.5 w-10 h-10 rounded-full border border-border bg-card/60 flex items-center justify-center text-foreground/70 group-hover:border-primary/60 group-hover:text-primary transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-0 sm:pl-[3.6rem] grid md:grid-cols-12 gap-6 items-start">
                        <ul className="md:col-span-7 space-y-2.5">
                          {s.bullets[lang].map((b, bi) => (
                            <li key={bi} className="flex gap-3 text-sm text-secondary-foreground">
                              <span className="mt-[7px] w-1 h-1 rounded-full bg-primary/80 shrink-0" />
                              <span className="leading-relaxed">{b}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="md:col-span-5 h-full self-stretch rounded-xl border border-border/70 bg-card/50 p-4 flex flex-col">
                          <div className="font-mono-label text-primary/80 mb-2">
                            {t("You get", "Bạn nhận được")}
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {t(s.deliverables.en, s.deliverables.vi)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* process: horizontal numbered rail */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border/70 rounded-2xl overflow-hidden border border-border/70">
          {steps.map((st, i) => (
            <motion.div
              key={st.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-background p-5"
            >
              <div className="font-mono text-xs text-primary/70 mb-2">{st.n}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{t(st.en, st.vi)}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
          >
            {t("Get a quote in 24h", "Nhận báo giá trong 24h")}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="https://zalo.me/0382460421"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary/60 hover:text-primary transition-colors"
          >
            {t("Chat on Zalo", "Chat Zalo")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
