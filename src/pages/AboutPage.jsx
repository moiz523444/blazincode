import PageHero from '../components/PageHero';
import BrandPanel from '../components/BrandPanel';
import ActionLinks from '../components/ActionLinks';
import Ribbons from '../components/Ribbons';
import SectionHeading from '../components/SectionHeading';
import TeamGrid from '../components/TeamGrid';
import WorkCards from '../components/WorkCards';
import QuoteCard from '../components/QuoteCard';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import { industryRibbonWords } from '../data/content';
import './pages.css';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="About Us"
        text="Blazin Code is an independent digital agency specializing in website development, UI/UX design, branding, mobile applications, and digital marketing. We combine creative thinking with modern technology to build meaningful digital experiences for ambitious businesses worldwide from emerging startups to established brands looking to transform their digital presence."
        aside={<BrandPanel />}
      >
        <ActionLinks
          align="start"
          buttons={[
            { label: 'Explore Our Work', href: '/case-studies' },
            { label: 'Our Services', href: '/services' },
            { label: 'Get In Touch', href: '#contact' },
          ]}
        />
      </PageHero>

      <Ribbons words={industryRibbonWords} label="Industries we work with" />

      <section id="team" className="container section psection" aria-labelledby="team-title">
        <SectionHeading
          id="team-title"
          eyebrow="Our Team"
          title="The minds behind it."
          text="A passionate team of creative thinkers, strategic minds, and technology specialists working together to turn ambitious ideas into powerful digital experiences."
          textWidth="95rem"
        />
        <TeamGrid />
      </section>

      <section className="container section psection" aria-labelledby="method-title">
        <SectionHeading id="method-title" eyebrow="Working Method" title="How we work." />
        <WorkCards />
      </section>

      <QuoteCard textWidth="153.8rem" quote="We believe great digital experiences are built through the perfect balance of creativity, strategy, and technology. Our goal is not just to deliver projects, but to build meaningful solutions and lasting relationships that help businesses move forward with confidence." />

      <Faq />
      <Contact />
    </>
  );
}
