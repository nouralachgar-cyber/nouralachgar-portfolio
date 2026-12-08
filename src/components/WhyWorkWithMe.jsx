import React from 'react';
import SectionHeading from './SectionHeading';

export default function WhyWorkWithMe({ t }) {
  const items = Object.entries(t.whyMe.items);

  return (
    <section id='why' aria-labelledby='why-title' className='section'>
      <span className='section-rule top-0' aria-hidden='true' />

      <div className='shell'>
        <SectionHeading
          id='why-title'
          index={t.whyMe.index}
          eyebrow={t.whyMe.eyebrow}
          heading={t.whyMe.heading}
          accent={t.whyMe.headingAccent}
          description={t.whyMe.subtext}
        />

        <ul className='strengths-grid'>
          {items.map(([key, item], index) => (
            <li
              key={key}
              className='strength-card'
              data-reveal
              style={{ '--reveal-delay': 80 + index * 60 + 'ms' }}
            >
              <span className='strength-index' aria-hidden='true' dir='ltr'>
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className='strength-title'>{item.title}</h3>
              <p className='strength-desc'>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
