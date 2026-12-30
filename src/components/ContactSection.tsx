import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, Phone, MapPin, Linkedin, Github, Facebook, MessageCircle } from "lucide-react";

const ContactSection = () => {
  const { t } = useLanguage();

  const contactItems = [
    { icon: Mail, label: "nguyenhaquocbao2023@gmail.com", href: "mailto:nguyenhaquocbao2023@gmail.com", isLong: true },
    { icon: Phone, label: "038 246 0421", href: "tel:0382460421" },
    { icon: MessageCircle, label: "Zalo", href: "https://zalo.me/0382460421" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/quocbao19/" },
    { icon: Github, label: "GitHub", href: "https://github.com/bibaocodekopro" },
    { icon: Facebook, label: "Facebook", href: "https://facebook.com/b1231121" },
    // { icon: MapPin, label: t("District 3, HCMC", "Quận 3, TP.HCM"), href: "#", isLocation: true },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 left-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="relative inline-block mb-8 text-center w-full">
          <h2 className="text-3xl font-bold font-heading text-gradient">
            {t("Get In Touch", "Liên hệ")}
          </h2>
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
          
          {/* Floating orbs */}
          <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary/5 rounded-full blur-xl animate-float" />
          <div className="absolute -bottom-4 -left-8 w-16 h-16 bg-primary/5 rounded-full blur-xl animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <p className="text-muted-foreground mb-12 max-w-2xl mx-auto text-center">
          {t(
            "Have a small job that needs to ship fast? Send the details on Zalo or email — you get scope + price within 24h.",
            "Có đầu việc nhỏ cần giao nhanh? Gửi mô tả qua Zalo hoặc email — nhận phạm vi + báo giá trong 24h."
          )}
        </p>

        {/* Contact grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
          {contactItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              target={!item.isLocation && item.href.startsWith("http") ? "_blank" : undefined}
              rel={!item.isLocation && item.href.startsWith("http") ? "noreferrer" : undefined}
              className={`
                group relative glass rounded-xl px-6 py-4
                flex items-center gap-3
                transition-all duration-300 
                hover:shadow-xl hover:-translate-y-1
                opacity-0 animate-fade-in
                ${item.isLocation ? 'cursor-default hover:border-primary/30' : 'hover:border-primary/40'}
                ${item.isLong ? 'w-auto sm:w-auto' : ''}
              `}
              style={{ 
                animationDelay: `${i * 0.1}s`, 
                animationFillMode: "forwards",
                maxWidth: '100%'
              }}
              onClick={item.isLocation ? (e) => e.preventDefault() : undefined}
            >
              {/* Background gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
              
              {/* Icon container */}
              <div className="relative z-10 w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary/20 shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              
              {/* Label - KHÔNG truncate, cho phép wrap nếu cần */}
              <span className="relative z-10 text-sm font-medium break-all">
                {item.label}
              </span>

              {/* Subtle gradient line ở bottom */}
              <div className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          ))}
        </div>

        {/* Optional: Thêm thông tin liên hệ phụ */}
        {/* <div className="mt-12 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
          <p className="text-xs text-muted-foreground">
            {t(
              "Based in Ho Chi Minh City, available for remote work worldwide",
              "Có mặt tại TP.HCM, sẵn sàng làm việc từ xa trên toàn thế giới"
            )}
          </p>
        </div> */}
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

export default ContactSection;