import PageHero from '../components/PageHero';
import ShowreelBanner from '../components/ShowreelBanner';
import ActionLinks from '../components/ActionLinks';
import BrandPanel from '../components/BrandPanel';
import Ribbons from '../components/Ribbons';
import CaseGrid from '../components/CaseGrid';
import SectionHeading from '../components/SectionHeading';
import Principles from '../components/Principles';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import { caseStudiesPage, industryRibbonWords } from '../data/content';
import './pages.css';

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Selected Work"
        title="Case Studies"
        text="Explore how we combine strategy, creativity, and technology to transform ambitious ideas into meaningful digital experiences. Every project reflects our commitment to thoughtful design, innovative development, and business growth."
        aside={<BrandPanel />}
      >
        <ActionLinks
          align="start"
          buttons={[
            { label: 'Our Services', href: '/services' },
            { label: 'About Us', href: '/about' },
            { label: 'Get In Touch', href: '#contact' },
          ]}
        />
      </PageHero>

      <section className="container section" aria-label="Featured work">
        <ShowreelBanner />
      </section>

      <Ribbons words={industryRibbonWords} label="Industries we work with" />

      <section className="container section" aria-label="All case studies">
        <CaseGrid items={caseStudiesPage} className="cases__grid--page" />
      </section>

      <section className="container section psection" aria-labelledby="behind-title">
        <SectionHeading
          id="behind-title"
          eyebrow="Behind Every Project"
          title="More than just good design."
          text="Every project begins with understanding and ends with purpose. We combine creative thinking, strategic planning, and technical expertise to deliver solutions that make a meaningful difference."
          textWidth="122rem"
        />
        <Principles />
      </section>

      <Faq />
      <Contact />
    </>
  );
}
