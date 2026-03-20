import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";

const ContactSection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl font-bold font-heading text-gradient mb-4">
          {t("Get In Touch", "Liên hệ")}
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          {t(
            "I'm open to new opportunities. Feel free to reach out!",
            "Tôi sẵn sàng cho cơ hội mới. Hãy liên hệ với tôi!"
          )}
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {[
            { icon: Mail, label: "nguyenhaquocbao2023@gmail.com", href: "mailto:nguyenhaquocbao2023@gmail.com" },
            { icon: Phone, label: "038 246 0421", href: "tel:0382460421" },
            { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/quocbao19/" },
            { icon: MapPin, label: t("District 3, HCMC", "Quận 3, TP.HCM"), href: "#" },
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="glass rounded-xl px-6 py-4 flex items-center gap-3 hover:border-primary/40 transition-all"
            >
              <item.icon className="w-5 h-5 text-primary" />
              <span className="text-sm">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
