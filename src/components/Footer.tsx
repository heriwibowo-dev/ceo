import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  
  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Instagram, href: "#" }
  ];

  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-4">TechSolutions</h3>
            <p className="text-muted-foreground">
              {t("footer.tagline")}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t("footer.services")}</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">{t("products.cloud")}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t("products.web")}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t("products.mobile")}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Consulting</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t("footer.company")}</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#tentang" className="hover:text-primary transition-colors">{t("nav.about")}</a></li>
              <li><a href="#aktivitas" className="hover:text-primary transition-colors">{t("nav.activities")}</a></li>
              <li><a href="#partners" className="hover:text-primary transition-colors">{t("nav.partners")}</a></li>
              <li><a href="#kontak" className="hover:text-primary transition-colors">{t("nav.contact")}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t("footer.follow")}</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>&copy; {t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
