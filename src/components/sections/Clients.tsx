import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Briefcase, ShoppingBag, Plane, Heart, GraduationCap, Landmark, Factory } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const clients = [
  {
    icon: Building2,
    name: "PT Bank Digital Indonesia",
    industry: "Perbankan",
    project: "Core Banking System",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: ShoppingBag,
    name: "TokoBesar E-commerce",
    industry: "Retail",
    project: "E-commerce Platform",
    color: "from-green-500 to-emerald-600"
  },
  {
    icon: Plane,
    name: "Garuda Airlines",
    industry: "Transportasi",
    project: "Booking System",
    color: "from-sky-500 to-cyan-600"
  },
  {
    icon: Heart,
    name: "Rumah Sakit Sejahtera",
    industry: "Kesehatan",
    project: "Hospital Management System",
    color: "from-red-500 to-pink-600"
  },
  {
    icon: GraduationCap,
    name: "Universitas Teknologi",
    industry: "Pendidikan",
    project: "Learning Management System",
    color: "from-purple-500 to-violet-600"
  },
  {
    icon: Landmark,
    name: "Kementerian Digital",
    industry: "Pemerintahan",
    project: "Public Service Portal",
    color: "from-indigo-500 to-blue-600"
  },
  {
    icon: Factory,
    name: "PT Manufaktur Jaya",
    industry: "Manufaktur",
    project: "ERP System",
    color: "from-orange-500 to-amber-600"
  },
  {
    icon: Briefcase,
    name: "Konsultan Bisnis Pro",
    industry: "Konsultan",
    project: "CRM Solution",
    color: "from-teal-500 to-cyan-600"
  }
];

const ClientCard = ({ client, index }: { client: typeof clients[0], index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100, scale: 0.8 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 100, scale: 0.8 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -15, 
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-2xl hover:shadow-primary/20 group"
    >
      <motion.div
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${client.color} flex items-center justify-center mb-6 shadow-lg`}
      >
        <client.icon className="w-10 h-10 text-white" />
      </motion.div>
      
      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
        {client.name}
      </h3>
      
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
          {client.industry}
        </span>
      </div>
      
      <p className="text-muted-foreground text-sm leading-relaxed">
        <span className="font-semibold">Project:</span> {client.project}
      </p>
      
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: "100%" } : { width: 0 }}
        transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
        className="h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-4"
      />
    </motion.div>
  );
};

const Clients = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();

  return (
    <section id="klien" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4"
          >
            <span className="text-sm font-bold text-primary bg-primary/10 px-4 py-2 rounded-full">
              {t("clients.badge")}
            </span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {t("clients.title")}
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("clients.subtitle")}
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex items-center justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <span className="font-semibold text-foreground">200+ Klien Aktif</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent animate-pulse" />
              <span className="font-semibold text-foreground">15+ Industri</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <ClientCard key={index} client={client} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-muted-foreground mb-6">
            {t("clients.cta.text")}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector("#kontak");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-primary/50 transition-all"
          >
            {t("clients.cta.button")}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Clients;
