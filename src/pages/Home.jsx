import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import CtaBanner from '../components/CtaBanner';
import AboutGrid from '../components/AboutGrid';
import Testimonials from '../components/Testimonials';
import CaseStudies from '../components/CaseStudies';
import Faq from '../components/Faq';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <CtaBanner />
      <AboutGrid />
      <Testimonials />
      <CaseStudies />
      <Faq />
      <Contact />
    </>
  );
}
