import { motion } from "framer-motion";
import { ArrowRight, Code, Laptop, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  return (
    <section id="beranda" className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent"
            >
              {t("hero.title")}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-muted-foreground mb-8 leading-relaxed"
            >
              {t("hero.subtitle")}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                {t("hero.cta.primary")}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                {t("hero.cta.secondary")}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-lg hover:shadow-primary/20 transition-all"
              >
                <Code className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{t("hero.card1.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("hero.card1.desc")}</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-lg hover:shadow-accent/20 transition-all mt-8"
              >
                <Laptop className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-lg font-semibold mb-2">{t("hero.card2.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("hero.card2.desc")}</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-lg hover:shadow-primary/20 transition-all"
              >
                <Zap className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{t("hero.card3.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("hero.card3.desc")}</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-card p-6 rounded-2xl border border-border shadow-lg hover:shadow-accent/20 transition-all mt-8"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg mb-4" />
                <h3 className="text-lg font-semibold mb-2">{t("hero.card4.title")}</h3>
                <p className="text-sm text-muted-foreground">{t("hero.card4.desc")}</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
