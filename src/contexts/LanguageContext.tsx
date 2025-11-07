import { createContext, useContext, useState, ReactNode } from "react";

type Language = "id" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  id: {
    // Navbar
    "nav.home": "Beranda",
    "nav.products": "Products",
    "nav.partners": "Partners",
    "nav.clients": "Klien",
    "nav.about": "Tentang Kami",
    "nav.activities": "Aktivitas",
    "nav.contact": "Kontak",
    
    // Hero
    "hero.title": "Solusi IT Terpercaya",
    "hero.subtitle": "Kami memberikan solusi teknologi terbaik untuk mengembangkan bisnis Anda. Dari pengembangan software hingga konsultasi IT, kami siap membantu transformasi digital perusahaan Anda.",
    "hero.cta.primary": "Mulai Sekarang",
    "hero.cta.secondary": "Pelajari Lebih Lanjut",
    "hero.card1.title": "Development",
    "hero.card1.desc": "Custom software solutions",
    "hero.card2.title": "Consulting",
    "hero.card2.desc": "Expert IT guidance",
    "hero.card3.title": "Integration",
    "hero.card3.desc": "Seamless systems",
    "hero.card4.title": "Support",
    "hero.card4.desc": "24/7 assistance",
    
    // Products
    "products.title": "Produk & Layanan",
    "products.subtitle": "Solusi teknologi lengkap untuk memenuhi kebutuhan digital perusahaan Anda",
    "products.cloud": "Cloud Solutions",
    "products.cloud.desc": "Infrastruktur cloud yang scalable dan aman untuk bisnis Anda",
    "products.data": "Data Management",
    "products.data.desc": "Sistem manajemen data terintegrasi dengan keamanan tinggi",
    "products.security": "Cybersecurity",
    "products.security.desc": "Proteksi maksimal untuk melindungi aset digital perusahaan",
    "products.mobile": "Mobile Apps",
    "products.mobile.desc": "Aplikasi mobile native dan cross-platform yang powerful",
    "products.web": "Web Development",
    "products.web.desc": "Website modern dan responsive dengan performa optimal",
    "products.ai": "AI & Automation",
    "products.ai.desc": "Solusi AI dan otomasi untuk meningkatkan efisiensi bisnis",
    
    // Partners
    "partners.title": "Partner Kami",
    "partners.subtitle": "Dipercaya oleh perusahaan teknologi terkemuka dunia",
    
    // Clients
    "clients.badge": "TRUSTED BY THE BEST",
    "clients.title": "Klien Kami",
    "clients.subtitle": "Dipercaya oleh berbagai perusahaan terkemuka di Indonesia untuk solusi teknologi mereka",
    "clients.active": "Klien Aktif",
    "clients.industries": "Industri",
    "clients.cta.text": "Ingin bergabung dengan klien-klien kami yang sukses?",
    "clients.cta.button": "Hubungi Kami Sekarang",
    "clients.project": "Project",
    
    // About
    "about.title": "Tentang Kami",
    "about.p1": "TechSolutions adalah perusahaan IT terkemuka yang berfokus pada memberikan solusi teknologi inovatif untuk mengakselerasi transformasi digital bisnis Anda.",
    "about.p2": "Dengan tim ahli berpengalaman dan komitmen terhadap keunggulan, kami telah membantu ratusan perusahaan mencapai tujuan teknologi mereka.",
    "about.p3": "Visi kami adalah menjadi mitra teknologi terpercaya yang mendorong inovasi dan pertumbuhan bisnis di era digital.",
    "about.stat1": "Klien Puas",
    "about.stat2": "Tahun Pengalaman",
    "about.stat3": "Proyek Selesai",
    "about.stat4": "Success Rate",
    
    // Activities
    "activities.title": "Aktivitas Perusahaan",
    "activities.subtitle": "Kegiatan dan pencapaian terbaru kami",
    
    // Contact
    "contact.title": "Hubungi Kami",
    "contact.subtitle": "Mari diskusikan bagaimana kami dapat membantu transformasi digital bisnis Anda",
    "contact.info": "Informasi Kontak",
    "contact.email": "Email",
    "contact.phone": "Telepon",
    "contact.address": "Alamat",
    "contact.hours": "Jam Operasional",
    "contact.hours.weekday": "Senin - Jumat",
    "contact.hours.saturday": "Sabtu",
    "contact.hours.sunday": "Minggu",
    "contact.hours.closed": "Tutup",
    "contact.form.name": "Nama",
    "contact.form.name.placeholder": "Nama lengkap Anda",
    "contact.form.email": "Email",
    "contact.form.email.placeholder": "email@example.com",
    "contact.form.message": "Pesan",
    "contact.form.message.placeholder": "Tulis pesan Anda di sini...",
    "contact.form.submit": "Kirim Pesan",
    "contact.toast.title": "Pesan Terkirim!",
    "contact.toast.desc": "Terima kasih, kami akan segera menghubungi Anda.",
    
    // Footer
    "footer.tagline": "Solusi IT terpercaya untuk transformasi digital bisnis Anda.",
    "footer.services": "Layanan",
    "footer.company": "Perusahaan",
    "footer.follow": "Ikuti Kami",
    "footer.copyright": "2024 TechSolutions. All rights reserved.",
  },
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.partners": "Partners",
    "nav.clients": "Clients",
    "nav.about": "About Us",
    "nav.activities": "Activities",
    "nav.contact": "Contact",
    
    // Hero
    "hero.title": "Trusted IT Solutions",
    "hero.subtitle": "We provide the best technology solutions to grow your business. From software development to IT consulting, we are ready to help your company's digital transformation.",
    "hero.cta.primary": "Get Started",
    "hero.cta.secondary": "Learn More",
    "hero.card1.title": "Development",
    "hero.card1.desc": "Custom software solutions",
    "hero.card2.title": "Consulting",
    "hero.card2.desc": "Expert IT guidance",
    "hero.card3.title": "Integration",
    "hero.card3.desc": "Seamless systems",
    "hero.card4.title": "Support",
    "hero.card4.desc": "24/7 assistance",
    
    // Products
    "products.title": "Products & Services",
    "products.subtitle": "Complete technology solutions to meet your company's digital needs",
    "products.cloud": "Cloud Solutions",
    "products.cloud.desc": "Scalable and secure cloud infrastructure for your business",
    "products.data": "Data Management",
    "products.data.desc": "Integrated data management system with high security",
    "products.security": "Cybersecurity",
    "products.security.desc": "Maximum protection to safeguard your company's digital assets",
    "products.mobile": "Mobile Apps",
    "products.mobile.desc": "Powerful native and cross-platform mobile applications",
    "products.web": "Web Development",
    "products.web.desc": "Modern and responsive websites with optimal performance",
    "products.ai": "AI & Automation",
    "products.ai.desc": "AI and automation solutions to increase business efficiency",
    
    // Partners
    "partners.title": "Our Partners",
    "partners.subtitle": "Trusted by the world's leading technology companies",
    
    // Clients
    "clients.badge": "TRUSTED BY THE BEST",
    "clients.title": "Our Clients",
    "clients.subtitle": "Trusted by leading companies in Indonesia for their technology solutions",
    "clients.active": "Active Clients",
    "clients.industries": "Industries",
    "clients.cta.text": "Want to join our successful clients?",
    "clients.cta.button": "Contact Us Now",
    "clients.project": "Project",
    
    // About
    "about.title": "About Us",
    "about.p1": "TechSolutions is a leading IT company focused on providing innovative technology solutions to accelerate your business digital transformation.",
    "about.p2": "With an experienced expert team and commitment to excellence, we have helped hundreds of companies achieve their technology goals.",
    "about.p3": "Our vision is to become a trusted technology partner that drives innovation and business growth in the digital era.",
    "about.stat1": "Happy Clients",
    "about.stat2": "Years Experience",
    "about.stat3": "Projects Completed",
    "about.stat4": "Success Rate",
    
    // Activities
    "activities.title": "Company Activities",
    "activities.subtitle": "Our latest activities and achievements",
    
    // Contact
    "contact.title": "Contact Us",
    "contact.subtitle": "Let's discuss how we can help your business digital transformation",
    "contact.info": "Contact Information",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.address": "Address",
    "contact.hours": "Business Hours",
    "contact.hours.weekday": "Monday - Friday",
    "contact.hours.saturday": "Saturday",
    "contact.hours.sunday": "Sunday",
    "contact.hours.closed": "Closed",
    "contact.form.name": "Name",
    "contact.form.name.placeholder": "Your full name",
    "contact.form.email": "Email",
    "contact.form.email.placeholder": "email@example.com",
    "contact.form.message": "Message",
    "contact.form.message.placeholder": "Write your message here...",
    "contact.form.submit": "Send Message",
    "contact.toast.title": "Message Sent!",
    "contact.toast.desc": "Thank you, we will contact you soon.",
    
    // Footer
    "footer.tagline": "Trusted IT solutions for your business digital transformation.",
    "footer.services": "Services",
    "footer.company": "Company",
    "footer.follow": "Follow Us",
    "footer.copyright": "2024 TechSolutions. All rights reserved.",
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("id");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
