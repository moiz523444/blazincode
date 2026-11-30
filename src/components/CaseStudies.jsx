import SmartLink from './SmartLink';
import CaseGrid from './CaseGrid';
import { ArrowUpRight } from './Icons';
import { caseStudies } from '../data/content';
import './CaseStudies.css';

export default function CaseStudies() {
  return (
    <section id="case-studies" className="cases container section" aria-labelledby="cases-title">
      <div className="cases__head">
        <div className="cases__heading">
          <p className="eyebrow">Case Studies</p>
          <h2 id="cases-title" className="h-xl">
            Creative solutions.
            <br />
            Real digital impact.
          </h2>
        </div>
        <SmartLink href="/case-studies" className="btn btn--primary">
          <span>Explore All Case Study</span>
          <ArrowUpRight />
        </SmartLink>
      </div>

      <CaseGrid items={caseStudies} className="cases__grid--spaced" />
    </section>
  );
}
