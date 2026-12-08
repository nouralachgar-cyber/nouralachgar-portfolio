import React from 'react';
import { Building2, HeartHandshake, School, ShieldCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';

const EXPERIENCES = [
  { key: 'crescent', icon: HeartHandshake },
  { key: 'caravan', icon: School },
  { key: 'hospital', icon: Building2 },
  { key: 'firstAid', icon: ShieldCheck },
];

export default function Experience({ t }) {
  return (
    <section id='experience' aria-labelledby='experience-title' className='section section--muted'>
      <span className='section-rule top-0' aria-hidden='true' />

      <div className='shell'>
        <SectionHeading
          id='experience-title'
          index={t.experience.index}
          eyebrow={t.experience.eyebrow}
          heading={t.experience.heading}
          accent={t.experience.headingAccent}
          description={t.experience.subtext}
        />

        <div className='experience-grid'>
          {EXPERIENCES.map((entry, index) => {
            const copy = t.experience.entries[entry.key];

            return (
              <article
                key={entry.key}
                className='experience-card'
                data-reveal
                style={{ '--reveal-delay': 100 + index * 90 + 'ms' }}
              >
                <div className='experience-card-head'>
                  <span className='experience-icon'>
                    <entry.icon className='h-4 w-4' strokeWidth={1.7} aria-hidden='true' />
                  </span>
                  <span className='experience-kind'>{copy.kind}</span>
                </div>

                <h3 className='experience-title'>{copy.title}</h3>
                <p className='experience-org'>{copy.org}</p>
                <p className='experience-note'>{copy.note}</p>
              </article>
            );
          })}
        </div>

        <p className='experience-footnote' data-reveal>
          {t.experience.footnote}
        </p>
      </div>
    </section>
  );
}
