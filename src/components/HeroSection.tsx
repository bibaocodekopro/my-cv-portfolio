import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Phone, Facebook, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import IdCard from "@/components/IdCard";
import profileImg from "@/assets/avatar.jpg";
import CV from "@/assets/NguyenHaQuocBao_FullStack_Developer_EN.pdf";

/* ---------- small pieces ---------- */

const Counter = ({ to, suffix = "", duration = 1200 }: { to: number; suffix?: string; duration?: number }) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) { setVal(to); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration, reduce]);

  return <span ref={ref}>{val}{suffix}</span>;
};

/* Spotlight card — mouse-follow radial glow + border light (teal → violet) */
const SpotlightCard = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const opacity = useMotionValue(0);
  const bg = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, hsl(168 84% 52% / 0.14), transparent 68%)`;
  const border = useMotionTemplate`radial-gradient(340px circle at ${mx}px ${my}px, hsl(262 90% 70% / 0.65), transparent 62%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => opacity.set(1)}
      onMouseLeave={() => opacity.set(0)}
      className={`group relative rounded-2xl border border-border/70 bg-card/55 overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: border }}
      />
      <div className="absolute inset-0 rounded-2xl bg-card/90" aria-hidden />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: bg, opacity }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

/* Word-by-word headline reveal */
const RevealWords = ({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) => (
  <span className={className}>
    {text.split(" ").map((w, i) => (
      <motion.span
        key={i}
        className={`inline-block will-change-transform ${className}`}
        initial={{ opacity: 0, y: "0.6em", rotateX: -40 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.55, delay: delay + i * 0.045, ease: [0.22, 1, 0.36, 1] }}
      >
        {w}&nbsp;
      </motion.span>
    ))}
  </span>
);

/* ---------- hero ---------- */

const techMarquee = [
  "PHP 8.x", "Laravel", "Zend Framework", "Node.js", "Vue.js", "React Native", "TypeScript",
  "SQL Server", "MySQL", "Redis", "Elasticsearch", "Prisma", "WebSocket", "Docker", "Linux",
  "GitLab", "VietQR", "mPOS", "n8n", "OpenAI",
];

const servicesMini = [
  {
    k: "01",
    en: "Data scraping & automation",
    vi: "Cào dữ liệu & tự động hóa",
    enBody: "Crawl products, prices, listings on a schedule. Export to Sheets/DB, alert to Zalo/Telegram on change.",
    viBody: "Cào sản phẩm, giá, tin đăng định kỳ. Xuất ra Sheets/DB, báo Zalo/Telegram khi có thay đổi.",
    tint: "from-[hsl(168_84%_52%)]/20",
  },
  {
    k: "02",
    en: "AI chatbot & agents",
    vi: "Chatbot & AI agent",
    enBody: "RAG on your own docs/products, inbox auto-reply escalated to a human, n8n workflows on OpenAI/Claude.",
    viBody: "RAG trên tài liệu/sản phẩm của bạn, auto-reply inbox chuyển người thật khi không chắc, workflow n8n trên OpenAI/Claude.",
    tint: "from-[hsl(262_90%_68%)]/20",
  },
  {
    k: "03",
    en: "PHP / Laravel rescue",
    vi: "Cứu hộ PHP / Laravel",
    enBody: "Bug fixing, slow queries, payment integration (VietQR/mPOS/VNPay), WebSocket realtime features.",
    viBody: "Sửa lỗi, tối ưu truy vấn chậm, tích hợp thanh toán (VietQR/mPOS/VNPay), tính năng realtime WebSocket.",
    tint: "from-[hsl(32_96%_64%)]/20",
  },
];

const HeroSection = () => {
  const { t, lang } = useLanguage();
  const reduce = useReducedMotion();

  /* pointer parallax */
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      px.set(nx * 34); py.set(ny * 22);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduce]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const stats = [
    { to: 3, suffix: "+", en: "years in production", vi: "năm thực chiến" },
    { to: 100, suffix: "+", en: "branches served", vi: "chi nhánh phục vụ" },
    { to: 35, suffix: "%", en: "peak stability gain", vi: "ổn định giờ cao điểm" },
  ];

  return (
    <section id="hero-section" className="relative min-h-[100svh] overflow-hidden pt-24 pb-10 noise">
      {/* ---------- stage: poster gradient wash + halftone corner + grid + aurora + beam ---------- */}
      <div className="absolute inset-0 -z-10">
        {/* decisive poster wash: teal corner → violet corner */}
        <div className="absolute inset-0" style={{
          background:
            "radial-gradient(1100px 620px at 88% -10%, hsl(262 90% 62% / 0.20), transparent 62%)," +
            "radial-gradient(900px 540px at -8% 18%, hsl(168 84% 45% / 0.16), transparent 60%)"
        }} />
        {/* halftone dot corner (print-zine vibe) */}
        <div className="absolute -top-8 right-[-60px] w-[420px] h-[300px] opacity-[0.16]" style={{
          backgroundImage: "radial-gradient(hsl(var(--foreground)) 1.1px, transparent 1.6px)",
          backgroundSize: "13px 13px",
          maskImage: "radial-gradient(220px 180px at 75% 20%, black, transparent 75%)",
          WebkitMaskImage: "radial-gradient(220px 180px at 75% 20%, black, transparent 75%)",
          transform: "rotate(-6deg)"
        }} />

        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_5%,black,transparent)] opacity-60" />

        <motion.div style={{ x: sx, y: sy }} className="absolute inset-0">
          <div className="absolute -top-[30%] right-[-15%] h-[1100px] w-[1100px] rounded-full animate-aurora"
               style={{ background: "radial-gradient(closest-side, hsl(168 84% 52% / 0.26), hsl(168 84% 52% / 0.08) 45%, transparent 72%)" }} />
          <div className="absolute top-[5%] left-[-20%] h-[1000px] w-[1000px] rounded-full animate-aurora"
               style={{ animationDelay: "-6s", background: "radial-gradient(closest-side, hsl(262 90% 62% / 0.30), hsl(262 90% 62% / 0.09) 45%, transparent 72%)" }} />
          <div className="absolute bottom-[-35%] left-[22%] h-[900px] w-[900px] rounded-full animate-aurora"
               style={{ animationDelay: "-11s", background: "radial-gradient(closest-side, hsl(330 84% 62% / 0.20), hsl(330 84% 62% / 0.05) 45%, transparent 72%)" }} />
        </motion.div>

        {/* sweeping light beam */}
        {!reduce && (
          <div className="pointer-events-none absolute -top-1/2 left-[58%] h-[180%] w-[220px] -rotate-[18deg] bg-gradient-to-b from-transparent via-[hsl(262_90%_75%)]/14 to-transparent blur-2xl animate-beam" />
        )}

        {/* thin horizon + orbit ring */}
        <div className="absolute top-[62%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(168_84%_52%)]/40 to-transparent" />
        <div className="pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 w-[900px] h-[900px] rounded-full border border-foreground/[0.05] animate-spin-slow" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pb-16">
        {/* availability row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-10"
        >
          <span className="inline-flex items-center gap-2 text-xs text-primary font-mono">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary/60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {t("Available for freelance · 4h/day", "Sẵn sàng nhận việc · 4h/ngày")}
          </span>
          <span className="hidden sm:inline text-xs text-muted-foreground font-mono">
            HCMC · UTC+7 · remote-friendly
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="font-mono text-xs tracking-[0.22em] uppercase text-muted-foreground mb-5"
            >
              Nguyễn Hà Quốc Bảo — <span className="text-gradient">Fullstack &amp; AI-assisted</span>
            </motion.p>

            <h1 className="font-heading font-bold leading-[1.04] tracking-[-0.035em] text-[clamp(2.1rem,4.9vw,3.9rem)]">
              {lang === "en" ? (
                <>
                  <RevealWords text="Code that earns" />
                  <br />
                  <RevealWords text="money and" delay={0.16} />{" "}
                  <RevealWords text="cuts costs," delay={0.3} />
                  <br />
                  <RevealWords text="powered by AI." delay={0.44} className="text-gradient" />
                </>
              ) : (
                <>
                  <RevealWords text="Viết code" />
                  <span className="relative inline-block">
                    <RevealWords text="kiếm tiền" delay={0.1} />
                    <span aria-hidden className="marker-underline absolute inset-x-0 bottom-[0.06em] h-[0.34em] -z-10" />
                  </span>
                  <br />
                  <RevealWords text="cho doanh nghiệp," delay={0.2} />
                  <br />
                  <RevealWords text="tối ưu vận hành bằng AI." delay={0.34} className="text-gradient" />
                </>
              )}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 text-muted-foreground max-w-xl leading-relaxed"
            >
              {t(
                "Fullstack dev since 2023: misrouted-order auto-detection for a logistics platform, real-time POS for restaurants, a 100+ branch pharmacy system — plus AI-assisted workflows that keep shipping fast. Taking a few freelance projects a month.",
                "Fullstack dev từ 2023: tự động phát hiện đơn sai tuyến cho nền tảng giao vận, POS realtime cho nhà hàng, hệ thống nhà thuốc 100+ chi nhánh — kết hợp AI-assisted workflow để ship nhanh. Mỗi tháng nhận vài dự án freelance."
              )}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => scrollTo("services")}
                className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03] active:scale-95"
              >
                {t("See how I can help", "Xem tôi giúp được gì")}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href={CV}
                download
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary/60 hover:text-primary transition-colors"
              >
                <Download className="w-4 h-4" />
                {t("Download CV", "Tải CV")}
              </a>
            </motion.div>

            {/* numbers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="mt-12 grid grid-cols-3 max-w-xl divide-x divide-border/70"
            >
              {stats.map((s, i) => (
                <div key={i} className={i === 0 ? "pr-5" : "px-5"}>
                  <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    <Counter to={s.to} suffix={s.suffix} />
                  </div>
                  <div className="text-[11px] sm:text-xs text-muted-foreground mt-1">{t(s.en, s.vi)}</div>
                </div>
              ))}
            </motion.div>

            <button
              onClick={() => scrollTo("contact")}
              className="mt-4 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {t("or just say hi →", "hoặc chào một câu →")}
            </button>
          </div>

          {/* RIGHT: portrait + chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-[270px] sm:w-[320px] mx-auto lg:mx-0">
              <div className="absolute top-16 inset-x-0 bottom-0 rounded-[2.5rem] bg-[hsl(262_90%_60%)]/18 blur-3xl" aria-hidden />
              <IdCard width={270} height={352} className="hidden sm:block">
                {/* employee badge */}
                <div className="h-full rounded-[1.25rem] border border-border/80 bg-card shadow-2xl overflow-hidden">
                  <div className="px-4 pb-4">
                    <div className="rounded-xl overflow-hidden relative">
                      <img
                        src={profileImg}
                        alt="Nguyễn Hà Quốc Bảo"
                        className="w-full aspect-square object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-2.5 font-mono text-[10px] tracking-widest uppercase text-primary">
                        HCMC · VN
                      </div>
                    </div>
                    <div className="mt-3 text-center">
                      <div className="font-heading font-bold text-base leading-tight">Nguyễn Hà Quốc Bảo</div>
                      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted-foreground mt-1">
                        Fullstack Dev · 3+ yrs
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                        {t("Open to work", "Sẵn sàng nhận việc")}
                      </span>
                    </div>
                  </div>
                </div>
              </IdCard>
              {/* fallback static image for mobile / reduced motion */}
              <div className="sm:hidden rounded-[1.5rem] overflow-hidden border border-border/80 bg-card">
                <img src={profileImg} alt="Nguyễn Hà Quốc Bảo" className="w-full aspect-[3/4] object-cover object-center" />
              </div>

              <motion.div
                animate={reduce ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 sm:-left-10 top-24 rounded-xl border border-border/80 bg-background/85 backdrop-blur px-3 py-2 shadow-lg"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary">SQL Server</div>
                <div className="text-[11px] text-muted-foreground">100+ branches</div>
              </motion.div>
              <motion.div
                animate={reduce ? {} : { y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute -right-2 sm:-right-8 bottom-6 rounded-xl border border-border/80 bg-background/85 backdrop-blur px-3 py-2 shadow-lg"
              >
                <div className="font-mono text-[10px] uppercase tracking-widest text-[hsl(262_90%_75%)]">AI-assisted</div>
                <div className="text-[11px] text-muted-foreground">ship fast, legacy-safe</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* BENTO / 3 services strip */}
        <div className="mt-20 mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-primary/70" />
          <span className="font-mono-label text-primary/90">{t("What I do", "Tôi làm gì")}</span>
        </div>
        <div className="grid lg:grid-cols-12 gap-4">
          {servicesMini.map((s, i) => (
            <SpotlightCard key={s.k} delay={0.08 * i} className="lg:col-span-4">
              <button onClick={() => scrollTo("services")} className="block w-full text-left p-5 sm:p-6">
                <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${s.tint} to-transparent opacity-70 pointer-events-none`} aria-hidden />
                <div className="relative flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] text-primary/80">{s.k}</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="relative font-heading font-semibold text-base sm:text-lg mb-1.5">
                  {t(s.en, s.vi)}
                </h3>
                <p className="relative text-[13px] leading-relaxed text-muted-foreground">
                  {t(s.enBody, s.viBody)}
                </p>
              </button>
            </SpotlightCard>
          ))}
        </div>

        {/* marquee tech strip */}
        <div className="mt-10 marquee-wrap relative overflow-hidden border-y border-border/60 py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track gap-8 items-center">
            {[...techMarquee, ...techMarquee].map((tech, i) => (
              <span key={i} className="font-mono text-xs uppercase tracking-widest text-muted-foreground/75 whitespace-nowrap">
                {tech}
                <span className="ml-8 text-gradient">/</span>
              </span>
            ))}
          </div>
        </div>

        {/* socials */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <a href="https://github.com/bibaocodekopro" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors inline-flex items-center gap-1.5"><Github className="w-4 h-4" />GitHub</a>
            <a href="https://linkedin.com/in/quocbao19" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors inline-flex items-center gap-1.5"><Linkedin className="w-4 h-4" />LinkedIn</a>
            <a href="https://fb.com/bibaocodekopro" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors inline-flex items-center gap-1.5"><Facebook className="w-4 h-4" />Facebook</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:nguyenhaquocbao2023@gmail.com" className="hover:text-primary transition-colors inline-flex items-center gap-1.5"><Mail className="w-4 h-4" />nguyenhaquocbao2023@gmail.com</a>
            <a href="tel:0382460421" className="hover:text-primary transition-colors inline-flex items-center gap-1.5"><Phone className="w-4 h-4" />038 246 0421</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
