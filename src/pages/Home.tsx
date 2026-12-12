import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import ArchitectureShowcase from '@/components/ArchitectureShowcase';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import Products from '@/components/Products';
import ResumeSection from '@/components/ResumeSection';
import Contact from '@/components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <ArchitectureShowcase />
      <TechStack />
      <Projects />
      <Products />
      <ResumeSection />
      <Contact />
    </>
  );
};

export default Home;
