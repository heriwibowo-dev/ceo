import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, Database, Lock, Smartphone, Globe as GlobeIcon, Cpu } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const getProducts = (t: (key: string) => string) => [
  {
    icon: Cloud,
    title: t("products.cloud"),
    description: t("products.cloud.desc"),
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Database,
    title: t("products.data"),
    description: t("products.data.desc"),
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Lock,
    title: t("products.security"),
    description: t("products.security.desc"),
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Smartphone,
    title: t("products.mobile"),
    description: t("products.mobile.desc"),
    color: "from-orange-500 to-red-500"
  },
  {
    icon: GlobeIcon,
    title: t("products.web"),
    description: t("products.web.desc"),
    color: "from-indigo-500 to-blue-500"
  },
  {
    icon: Cpu,
    title: t("products.ai"),
    description: t("products.ai.desc"),
    color: "from-cyan-500 to-teal-500"
  }
];

const ProductCard = ({ product, index }: { product: ReturnType<typeof getProducts>[0], index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-primary/20"
    >
      <motion.div
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className={`w-16 h-16 rounded-xl bg-gradient-to-br ${product.color} flex items-center justify-center mb-6`}
      >
        <product.icon className="w-8 h-8 text-white" />
      </motion.div>
      <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
      <p className="text-muted-foreground leading-relaxed">{product.description}</p>
    </motion.div>
  );
};

const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { t } = useLanguage();
  const products = getProducts(t);

  return (
    <section id="products" className="py-24 px-4">
      <div className="container mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {t("products.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("products.subtitle")}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
