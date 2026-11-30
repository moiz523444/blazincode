import { Fragment } from 'react';

// Splits text into words → characters so each letter can animate in (staggered).
// Screen readers get the plain text; the animated spans are hidden from them.
// Spaces live *between* the word spans — a trailing space inside an inline-block collapses.
export default function SplitText({ lines, baseDelay = 0, step = 0.035 }) {
  let i = 0;
  const all = Array.isArray(lines) ? lines : [lines];
  return (
    <>
      <span className="sr-only">{all.join(' ')}</span>
      <span aria-hidden="true" className="split">
        {all.map((line, li) => (
          <span key={li} className="split__line">
            {line.split(' ').map((word, wi) => (
              <Fragment key={wi}>
                {wi > 0 && ' '}
                <span className="split__word">
                  {word.split('').map((ch) => {
                    const delay = baseDelay + i * step;
                    i += 1;
                    return (
                      <span key={i} className="split__char" style={{ '--cd': `${delay.toFixed(3)}s` }}>
                        {ch}
                      </span>
                    );
                  })}
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
