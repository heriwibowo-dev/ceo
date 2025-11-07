import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import Partners from "@/components/sections/Partners";
import Clients from "@/components/sections/Clients";
import About from "@/components/sections/About";
import Activities from "@/components/sections/Activities";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <Products />
      <Partners />
      <Clients />
      <About />
      <Activities />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
