import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Blockchain } from "@/components/Blockchain";
import { Achievements } from "@/components/Achievements";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Floating pixel field behind every section */}
      <div className="pixel-field" aria-hidden="true" />
      {/* CRT effect — remove the "crt-overlay" class to disable */}
      <div className="crt-overlay" aria-hidden="true" />
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Projects />
        <Blockchain />
        <Achievements />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
