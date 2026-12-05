import PageHero from '../components/PageHero';
import ActionLinks from '../components/ActionLinks';
import BrandPanel from '../components/BrandPanel';
import ServiceList from '../components/ServiceList';
import Ribbons from '../components/Ribbons';
import SectionHeading from '../components/SectionHeading';
import ProcessCards from '../components/ProcessCards';
import QuoteCard from '../components/QuoteCard';
import Faq from '../components/Faq';
import Contact from '../components/Contact';
import { aboutStats, industries, serviceRibbonWords, servicesPageList } from '../data/content';
import CountUp from '../premium/CountUp';
import './pages.css';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="Services"
        text="We combine creative thinking, strategic design, and modern technology to deliver digital solutions that help businesses grow. From powerful websites to innovative applications and impactful branding, we build experiences designed to make a difference."
        aside={<BrandPanel />}
      >
        <ActionLinks
          align="start"
          buttons={[
            { label: 'Explore Our Work', href: '/case-studies' },
            { label: 'About Us', href: '/about' },
            { label: 'Get In Touch', href: '#contact' },
          ]}
        />
      </PageHero>

      <section className="container section" aria-label="All services">
        <ServiceList items={servicesPageList} variant="compact" />
      </section>

      <Ribbons words={serviceRibbonWords} label="What we do" />

      <section id="process" className="container section psection" aria-labelledby="process-title">
        <SectionHeading
          id="process-title"
          eyebrow="Our Process"
          title="This is how we work."
          text="From the first conversation to the final launch, we follow a structured process that turns your vision into impactful digital experiences."
          textWidth="81.9rem"
        />
        <ProcessCards />
      </section>

      <section id="industries" className="container section psection psection--tight" aria-labelledby="industries-title">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries We Serve"
          title="Experience that counts."
          text="Every industry has unique challenges. We create tailored digital solutions that align with your business goals, audience, and market demands."
          textWidth="83.4rem"
        />
        <ServiceList items={industries} variant="compact" />
      </section>

      <section className="container section psection" aria-labelledby="numbers-title">
        <SectionHeading id="numbers-title" eyebrow="Blazin Code at a Glance" title="In numbers." />
        <ul className="stats-row">
          {aboutStats.map((item) => (
            <li key={item.value} className="stat stat--lg">
              <span className="stat__value trim">
                <CountUp value={item.value} />
              </span>
              <span className="stat__label trim">{item.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <QuoteCard quote="Great digital experiences begin with understanding, creativity, and purpose. We bring strategy, design, and technology together to build solutions that make a meaningful difference." />

      <Faq />
      <Contact />
    </>
  );
}
