import SmartLink from './SmartLink';
import ServiceList from './ServiceList';
import { ArrowUpRight } from './Icons';
import { services } from '../data/content';
import './Services.css';

export default function Services() {
  return (
    <section id="services" className="services container section" aria-labelledby="services-title">
      <div className="services__head">
        <h2 id="services-title" className="h-xl">
          Digital Solutions.
          <br />
          Creative Possibilities.
        </h2>
        <div className="services__intro">
          <p className="body-md">
            From bold brand identities to powerful digital products, we bring creativity, strategy, and
            technology together to build experiences that inspire, engage, and perform. Our expertise
            spans design, development, and digital marketing, helping ambitious businesses transform
            ideas into meaningful solutions that stand out in a constantly evolving digital world.
          </p>
          <SmartLink href="/services" className="btn btn--primary">
            <span>Explore All Services</span>
            <ArrowUpRight />
          </SmartLink>
        </div>
      </div>

      <ServiceList items={services} className="services__list--spaced" />
    </section>
  );
}
