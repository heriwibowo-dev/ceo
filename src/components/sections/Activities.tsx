import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Users, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const activities = [
  {
    icon: Calendar,
    title: "Tech Conference 2024",
    date: "15 Januari 2024",
    description: "Menghadiri konferensi teknologi terbesar di Asia Tenggara",
    image: "bg-gradient-to-br from-blue-500 to-cyan-500"
  },
  {
    icon: Users,
    title: "Workshop AI & Machine Learning",
    date: "20 Februari 2024",
    description: "Menyelenggarakan workshop tentang implementasi AI dalam bisnis",
    image: "bg-gradient-to-br from-purple-500 to-pink-500"
  },
  {
    icon: Award,
    title: "Best IT Solution Award",
    date: "10 Maret 2024",
    description: "Menerima penghargaan sebagai solusi IT terbaik tahun ini",
    image: "bg-gradient-to-br from-orange-500 to-red-500"
  },
  {
    icon: Calendar,
    title: "Seminar Cybersecurity",
    date: "5 April 2024",
    description: "Berbagi pengetahuan tentang keamanan siber modern",
    image: "bg-gradient-to-br from-green-500 to-emerald-500"
  },
  {
    icon: Users,
    title: "Partnership Launch",
    date: "18 Mei 2024",
    description: "Meluncurkan kemitraan strategis dengan perusahaan global",
    image: "bg-gradient-to-br from-indigo-500 to-blue-500"
  },
  {
    icon: Award,
    title: "Innovation Summit",
    date: "22 Juni 2024",
    description: "Presentasi inovasi teknologi terbaru di summit internasional",
    image: "bg-gradient-to-br from-cyan-500 to-teal-500"
  }
];

const Activities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();

  return (
    <section id="aktivitas" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {t("activities.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("activities.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-primary/20"
            >
              <div className={`h-48 ${activity.image} flex items-center justify-center`}>
                <activity.icon className="w-16 h-16 text-white" />
              </div>
              <div className="p-6">
                <div className="text-sm text-primary font-semibold mb-2">{activity.date}</div>
                <h3 className="text-xl font-bold mb-3">{activity.title}</h3>
                <p className="text-muted-foreground">{activity.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
