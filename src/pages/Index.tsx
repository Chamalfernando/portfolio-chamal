import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Projects from '@/components/Projects';
import LatestBlogs from '@/components/LatestBlogs';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import FloatingFrap from '@/components/FloatingFrap';
import { FEATURES } from '@/data/features';

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <Hero />
      <Skills />
      <Education />
      <Projects />
      <LatestBlogs />
      {FEATURES.contactSection && <Contact />}
      <Footer />
      <ScrollToTop />
      {FEATURES.inquiryWidget && <FloatingFrap />}
    </main>
  );
};

export default Index;
