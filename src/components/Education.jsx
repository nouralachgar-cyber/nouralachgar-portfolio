import React from 'react';
import { ArrowUpRight, BookOpen, GraduationCap, HeartHandshake } from 'lucide-react';
import SectionHeading from './SectionHeading';

const TIMELINE = [
  { key: 'bac', icon: GraduationCap },
  { key: 'wings', icon: BookOpen },
];

const COURSES = [
  { key: 'fromCode', icon: BookOpen },
  { key: 'aiPractice', icon: BookOpen },
];

function ExternalCourseLink({ course, t }) {
  return (
    <a
      href={course.link}
      target='_blank'
      rel='noopener noreferrer'
      className='cert-link'
      aria-label={`${course.title} — ${t.education.courses.cta}`}
    >
      {t.education.courses.cta}
      <ArrowUpRight className='h-3.5 w-3.5' strokeWidth={1.8} aria-hidden='true' />
      <span className='sr-only'>({t.a11y.external})</span>
    </a>
  );
}

export default function Education({ t }) {
  return (
    <section id='education' aria-labelledby='education-title' className='section'>
      <span className='section-rule top-0' aria-hidden='true' />

      <div className='shell'>
        <SectionHeading
          id='education-title'
          index={t.education.index}
          eyebrow={t.education.eyebrow}
          heading={t.education.heading}
          accent={t.education.headingAccent}
          description={t.education.subtext}
        />

        <div className='education-layout'>
          <ol
            className='education-timeline'
            aria-label={t.education.timelineLabel}
          >
            {TIMELINE.map((entry, index) => {
              const copy = t.education.entries[entry.key];

              return (
                <li
                  key={entry.key}
                  className='timeline-item'
                  data-reveal
                  style={{ '--reveal-delay': 100 + index * 110 + 'ms' }}
                >
                  <span className='timeline-marker' aria-hidden='true'>
                    <entry.icon className='h-4 w-4' strokeWidth={1.7} />
                  </span>

                  <div className='timeline-body'>
                    <div className='timeline-meta'>
                      <span className='timeline-kind'>{copy.kind}</span>
                      <span className='timeline-date' dir='ltr'>
                        {copy.date}
                      </span>
                    </div>
                    <h3 className='timeline-title'>{copy.title}</h3>
                    <p className='timeline-org'>{copy.org}</p>
                    <p className='timeline-note'>{copy.note}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <aside
            className='education-certs'
            aria-label={t.education.certificationsTitle}
            data-reveal
            style={{ '--reveal-delay': '220ms' }}
          >
            <h3 className='education-certs-title'>{t.education.certificationsTitle}</h3>

            <div className='cert-stack'>
              <p className='cert-group-label'>{t.education.courses.title}</p>

              {COURSES.map((course) => {
                const copy = t.education.courses[course.key];

                return (
                  <article key={course.key} className='cert-card'>
                    <div className='cert-card-head'>
                      <span className='cert-provider'>{copy.provider}</span>
                      <course.icon
                        className='h-4 w-4 text-cyan'
                        strokeWidth={1.7}
                        aria-hidden='true'
                      />
                    </div>
                    <h4 className='cert-title'>{copy.title}</h4>
                    <ExternalCourseLink course={copy} t={t} />
                  </article>
                );
              })}

              <article className='cert-card cert-card--aid'>
                <div className='cert-card-head'>
                  <span className='cert-provider'>{t.education.firstAid.provider}</span>
                  <HeartHandshake
                    className='h-4 w-4 text-terracotta'
                    strokeWidth={1.7}
                    aria-hidden='true'
                  />
                </div>
                <h4 className='cert-title'>{t.education.firstAid.title}</h4>
                <p className='cert-note'>{t.education.firstAid.note}</p>
              </article>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
