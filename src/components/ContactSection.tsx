import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, Linkedin, Github, Facebook, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/bibaocodekopro" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/quocbao19/" },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/b1231121" },
];

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative py-24 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      <div className="absolute left-1/2 top-10 -translate-x-1/2 w-[520px] h-[320px] bg-primary/10 blur-[100px] rounded-full -z-10" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-primary/70" />
            <span className="font-mono-label text-primary/90">{t("Contact", "Liên hệ")}</span>
          </div>

          <h2 className="font-heading font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2rem,4.2vw,3.2rem)] max-w-3xl [text-wrap:balance]">
            {t("Tell me what is breaking.", "Kể tôi nghe chỗ nào đang hỏng.")}{" "}
            <span className="text-muted-foreground">
              {t("Reply within 24h, Mon–Fri.", "Trả lời trong 24h, T2–T6.")}
            </span>
          </h2>

          <p className="mt-5 text-muted-foreground max-w-2xl leading-relaxed">
            {t(
              "Send a short description — what the system does, what is wrong, what you want done. I reply with scope, price and a working demo. Zalo is fastest.",
              "Gửi mô tả ngắn — hệ thống làm gì, đang lỗi gì, bạn muốn làm gì. Tôi trả lời kèm phạm vi, giá và một demo chạy được. Zalo là nhanh nhất."
            )}
          </p>
        </motion.div>

        {/* two primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 grid sm:grid-cols-2 gap-5"
        >
          <a
            href="https://zalo.me/0382460421"
            target="_blank"
            rel="noreferrer"
            className="group relative rounded-2xl border border-primary/40 bg-[hsl(168_84%_52%)]/[0.06] p-6 hover:border-primary/70 transition-colors"
          >
            <span className="absolute top-4 right-4 font-mono text-[10px] uppercase tracking-widest text-primary/90 border border-primary/30 rounded-full px-2 py-0.5">
              {t("Fastest", "Nhanh nhất")}
            </span>
            <div className="flex items-center justify-between mb-4">
              <MessageCircle className="w-5 h-5 text-primary" />
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="font-heading font-semibold text-lg">{t("Message me on Zalo", "Nhắn Zalo cho tôi")}</div>
            <div className="text-sm text-muted-foreground mt-1 font-mono">038 246 0421</div>
          </a>

          <a
            href="mailto:nguyenhaquocbao2023@gmail.com?subject=Freelance%20project&body=Project%20description%3A%0A%0ATech%3A%0ATimeline%3A%0ABudget%3A"
            className="group rounded-2xl border border-border/70 bg-card/50 p-6 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <Mail className="w-5 h-5 text-primary" />
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="font-heading font-semibold text-lg">{t("Email me", "Gửi email")}</div>
            <div className="text-sm text-muted-foreground mt-1 [overflow-wrap:anywhere]">nguyenhaquocbao2023@gmail.com</div>
          </a>
        </motion.div>

        {/* secondary row: phone + socials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/70 pt-6"
        >
          <a href="tel:0382460421" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
            <Phone className="w-4 h-4" /> {t("Or call", "Hoặc gọi")} · 038 246 0421
          </a>

          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
