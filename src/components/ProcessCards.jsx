import strategy from '../assets/images/process-strategy.webp';
import design from '../assets/images/process-design.webp';
import develop from '../assets/images/process-develop.webp';
import execute from '../assets/images/process-execute.webp';
import { processSteps } from '../data/content';
import './ProcessCards.css';

const images = {
  'process-strategy': strategy,
  'process-design': design,
  'process-develop': develop,
  'process-execute': execute,
};

export default function ProcessCards() {
  return (
    <ol className="process">
      {processSteps.map((step) => (
        <li key={step.number} className="card pcard">
          <div className="pcard__content">
            <h3 className="pcard__title">
              <span className="pcard__num">{step.number}</span> <span className="pcard__word">{step.title}</span>
            </h3>
            <div className="pcard__body">
              <p className="body-sm">{step.text}</p>
              <ul className="pcard__tags">
                {step.tags.map((tag) => (
                  <li key={tag} className="pill">
                    <span>{tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <img src={images[step.image]} alt="" className="pcard__image" loading="lazy" width="700" height="467" data-speed="0.07" />
        </li>
      ))}
    </ol>
  );
}
