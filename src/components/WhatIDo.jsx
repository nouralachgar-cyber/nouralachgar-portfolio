import React from 'react';
import { BrainCircuit, Code2, Layers, Wand2 } from 'lucide-react';
import SectionHeading from './SectionHeading';

const SERVICES = [
  { key: 'frontend', icon: Code2 },
  { key: 'fullstack', icon: Layers },
  { key: 'ai', icon: BrainCircuit },
  { key: 'interactive', icon: Wand2 },
];

export default function WhatIDo({ t }) {
  return (
    <section id='whatido' aria-labelledby='whatido-title' className='section'>
      <span className='section-rule top-0' aria-hidden='true' />

      <div className='shell'>
        <SectionHeading
          id='whatido-title'
          index={t.whatIDo.index}
          eyebrow={t.whatIDo.eyebrow}
          heading={t.whatIDo.heading}
          accent={t.whatIDo.headingAccent}
          description={t.whatIDo.subtext}
        />

        <div className='services-grid'>
          {SERVICES.map((service, index) => {
            const copy = t.whatIDo.items[service.key];

            return (
              <article
                key={service.key}
                className='service-card'
                data-reveal
                style={{ '--reveal-delay': 100 + index * 100 + 'ms' }}
              >
                <div className='service-card-head'>
                  <span className='service-icon'>
                    <service.icon className='h-5 w-5' strokeWidth={1.6} aria-hidden='true' />
                  </span>
                  <span className='service-index' aria-hidden='true' dir='ltr'>
                    0{index + 1}
                  </span>
                </div>

                <h3 className='service-title'>{copy.title}</h3>
                <p className='service-desc'>{copy.description}</p>
                <span className='service-rule' aria-hidden='true' />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
