import { useLanguage } from "@/contexts/LanguageContext";
import { Rocket } from "lucide-react";

const ProjectsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold font-heading text-gradient mb-12">
          {t("Personal Projects", "Dự án cá nhân")}
        </h2>

        <div className="glass rounded-xl p-8 opacity-0 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg">TICKETBOX</h3>
              <p className="text-sm text-muted-foreground">
                {t("Event Ticket Booking Platform", "Nền tảng đặt vé sự kiện")}
              </p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            {t(
              "Built a ticket booking platform allowing users to search events, reserve seats, and purchase tickets with high-concurrency handling and real-time seat availability.",
              "Xây dựng nền tảng đặt vé cho phép người dùng tìm kiếm sự kiện, đặt chỗ và mua vé với xử lý đồng thời cao và khả dụng chỗ ngồi thời gian thực."
            )}
          </p>

          <p className="text-xs text-muted-foreground mb-4 font-heading">
            Node.js, Vue.js, Ant Design Vue, Prisma, MySQL, Redis, Elasticsearch
          </p>

          <ul className="space-y-2">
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
              <li key={i} className="text-sm text-secondary-foreground flex gap-2">
                <span className="text-primary mt-1 shrink-0">▸</span>
                {t(item.en, item.vi)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
