import PageHero from '../components/PageHero';
import ActionLinks from '../components/ActionLinks';
import BrandPanel from '../components/BrandPanel';
import Ribbons from '../components/Ribbons';
import ContactCards from '../components/ContactCards';
import ProjectForm from '../components/ProjectForm';
import QuoteCard from '../components/QuoteCard';
import Faq from '../components/Faq';
import { contactFaqs, serviceRibbonWords } from '../data/content';
import './pages.css';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        text="Blazin Code is an independent digital agency specializing in website development, UI/UX design, branding, mobile applications, and digital marketing. We combine creative thinking with modern technology to build meaningful digital experiences for ambitious businesses worldwide from emerging startups to established brands looking to transform their digital presence."
        aside={<BrandPanel />}
      >
        <ActionLinks
          align="start"
          buttons={[
            { label: 'Explore Our Work', href: '/case-studies' },
            { label: 'Our Services', href: '/services' },
            { label: 'About Us', href: '/about' },
          ]}
        />
      </PageHero>

      <Ribbons words={serviceRibbonWords} label="What we do" />

      <ContactCards />

      <ProjectForm />

      <QuoteCard
        textWidth="153.8rem"
        quote="We believe great digital experiences are built through the perfect balance of creativity, strategy, and technology. Our goal is not just to deliver projects, but to build meaningful solutions and lasting relationships that help businesses move forward with confidence."
      />

      <Faq items={contactFaqs} />
    </>
  );
}
