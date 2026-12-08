import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import GithubMark from './GithubMark';

const GITHUB_PROFILE = 'https://github.com/nouralachgar-cyber';

const PROJECTS = [
  {
    id: 'edufanor',
    title: 'EduFanor',
    category: 'firstAid',
    screenshot: '/images/web1.png',
    github: 'https://github.com/nouralachgar-cyber/EduFanor',
    demo: 'https://edu-fanor-client.vercel.app/',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
  },
  {
    id: 'nebras',
    title: 'Nebras Coffee',
    category: 'coffee',
    screenshot: '/images/web2.png',
    github: 'https://github.com/nouralachgar-cyber/nebras-coffee',
    demo: 'https://nebras-coffee.vercel.app/',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'maladh',
    title: 'Maladh',
    category: 'wellbeing',
    screenshot: '/images/web3.png',
    github: 'https://github.com/nouralachgar-cyber/maladh',
    demo: 'https://maladh-three.vercel.app/',
    tech: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'igeddign',
    title: 'Igeddign',
    category: 'floral',
    screenshot: '/images/web4.png',
    github: 'https://github.com/nouralachgar-cyber/Igeddign',
    demo: 'https://igeddign.vercel.app/',
    tech: ['HTML', 'CSS', 'JavaScript', 'Font Awesome'],
  },
  {
    id: 'matchmycv',
    title: 'MatchMyCv',
    category: 'career',
    screenshot: '/images/web5.png',
    github: 'https://github.com/nouralachgar-cyber/MatchMyCv',
    demo: 'https://match-my-cv-noura-lachgar.vercel.app/',
    tech: ['React', 'Tailwind CSS', 'Express', 'MongoDB', 'Groq API'],
  },
  {
    id: 'harawkan',
    title: 'Harawkan Tulips',
    category: 'tulips',
    screenshot: '/images/web6.png',
    github: 'https://github.com/nouralachgar-cyber/harawkan-tulips',
    demo: 'https://harawkan-tulips.vercel.app/',
    tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 'nouraPortfolio',
    title: 'Noura Portfolio',
    category: 'portfolio',
    screenshot: '/images/web7.png',
    github: 'https://github.com/nouralachgar-cyber/noura-portfolio',
    demo: 'https://noura-portfolio-chi.vercel.app/',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
];

const PROJECT_COUNT = String(PROJECTS.length).padStart(2, '0');

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function ProjectMedia({ project, number, t, badge = false }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className='project-media'>
      {imageFailed ? (
        <div
          className='project-fallback'
          role='img'
          aria-label={`${project.title} — ${t.projects.previewFallback}`}
        >
          <span className='project-fallback-grid' aria-hidden='true' />
          <span className='project-fallback-num' aria-hidden='true' dir='ltr'>
            {number}
          </span>
          <span className='project-fallback-title' aria-hidden='true'>
            {project.title}
          </span>
          <span className='project-fallback-note' aria-hidden='true'>
            {t.projects.previewFallback}
          </span>
        </div>
      ) : (
        <img
          src={project.screenshot}
          alt={`${project.title} — ${t.projects.previewAlt}`}
          loading={number === '01' ? 'eager' : 'lazy'}
          decoding='async'
          onError={() => setImageFailed(true)}
        />
      )}

      <div className='project-overlay' aria-hidden='true' />

      <div className='project-media-top'>
        <span className='project-index' dir='ltr' aria-hidden='true'>
          {number}
        </span>
        {badge ? (
          <span className='project-badge'>
            <span className='project-badge-dot' aria-hidden='true' />
            {t.projects.featured}
          </span>
        ) : (
          <span className='project-category'>{t.projects.categories[project.category]}</span>
        )}
      </div>
    </div>
  );
}

function ProjectActions({ project, t }) {
  return (
    <div className='project-actions'>
      <a
        href={project.github}
        target='_blank'
        rel='noopener noreferrer'
        className='project-action project-action--github'
        aria-label={`${project.title}: ${t.projects.viewGithub}`}
      >
        <GithubMark className='h-4 w-4' />
        <span>{t.projects.github}</span>
      </a>
      <a
        href={project.demo}
        target='_blank'
        rel='noopener noreferrer'
        className='project-action project-action--demo'
        aria-label={`${project.title}: ${t.projects.viewDemo}`}
      >
        <ExternalLink className='h-4 w-4' strokeWidth={1.8} aria-hidden='true' />
        <span>{t.projects.demo}</span>
      </a>
    </div>
  );
}

function ProjectTags({ project, t }) {
  return (
    <ul className='project-tags' aria-label={t.projects.techLabel}>
      {project.tech.map((tech) => (
        <li key={tech}>
          <span className='project-tech'>{tech}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectSpotlight({ project, t }) {
  return (
    <article className='project-spotlight' data-reveal>
      <ProjectMedia project={project} number='01' t={t} badge />

      <div className='spotlight-body'>
        <div className='spotlight-kicker'>
          <span className='spotlight-kicker-rule' aria-hidden='true' />
          <span>{t.projects.featured}</span>
        </div>

        <h3 className='spotlight-title'>{project.title}</h3>
        <p className='spotlight-desc'>{t.projects.descriptions[project.id]}</p>

        <ProjectTags project={project} t={t} />
        <ProjectActions project={project} t={t} />
      </div>
    </article>
  );
}

function ProjectCard({ project, index, t }) {
  // The spotlight owns number 01, so the carousel starts at 02.
  const number = String(index + 2).padStart(2, '0');

  return (
    <article
      className='project-card'
      data-reveal
      style={{ '--reveal-delay': `${100 + index * 60}ms` }}
    >
      <ProjectMedia project={project} number={number} t={t} />

      <div className='project-body'>
        <div className='project-title-row'>
          <h3 className='project-title'>{project.title}</h3>
          <ArrowUpRight
            className='project-title-arrow'
            size={17}
            strokeWidth={1.7}
            aria-hidden='true'
          />
        </div>

        <p className='project-desc'>{t.projects.descriptions[project.id]}</p>
        <ProjectTags project={project} t={t} />
        <ProjectActions project={project} t={t} />
      </div>
    </article>
  );
}

export default function Projects({ t }) {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [featured, ...gallery] = PROJECTS;

  const scrollTrack = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector('.project-card');
    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap) || 24;
    const distance = card ? card.getBoundingClientRect().width + gap : 420;
    const isRtl = styles.direction === 'rtl';

    track.scrollBy({
      left: direction * distance * (isRtl ? -1 : 1),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const position = Math.abs(track.scrollLeft);

    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, position / maxScroll)) : 0);
  };

  return (
    <section id='projects' aria-labelledby='projects-title' className='section section--deep'>
      <span className='section-rule top-0' aria-hidden='true' />

      <svg
        viewBox='0 0 200 200'
        width='240'
        height='240'
        fill='none'
        aria-hidden='true'
        focusable='false'
        className='geo-mark absolute -top-16 right-0 hidden rotate-12 lg:block'
      >
        <rect x='40' y='40' width='120' height='120' stroke='currentColor' strokeWidth='1' />
        <rect
          x='40'
          y='40'
          width='120'
          height='120'
          stroke='currentColor'
          strokeWidth='1'
          transform='rotate(45 100 100)'
        />
      </svg>

      <div className='shell relative'>
        <div className='flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
          <div className='max-w-2xl'>
            <div className='eyebrow-row' data-reveal style={{ '--reveal-delay': '40ms' }}>
              <span className='section-index' aria-hidden='true' dir='ltr'>
                {t.projects.index}
              </span>
              <span className='section-eyebrow'>{t.projects.eyebrow}</span>
              <span
                className='hairline'
                data-reveal='line'
                aria-hidden='true'
                style={{ '--reveal-delay': '240ms' }}
              />
            </div>

            <h2
              id='projects-title'
              className='section-title mt-5'
              data-reveal
              style={{ '--reveal-delay': '100ms' }}
            >
              {t.projects.heading}{' '}
              <em className='accent-italic'>{t.projects.headingAccent}</em>
            </h2>

            <p className='section-lede' data-reveal style={{ '--reveal-delay': '200ms' }}>
              {t.projects.subtext}
            </p>
          </div>

          <p className='caption-small hidden shrink-0 md:block' data-reveal>
            {t.projects.projectLabel} — {PROJECT_COUNT}
          </p>
        </div>

        <div className='projects-rail mt-10 lg:mt-12'>
          <ProjectSpotlight project={featured} t={t} />

          <div className='projects-gallery-head' data-reveal style={{ '--reveal-delay': '120ms' }}>
            <h3 className='projects-gallery-title'>{t.projects.galleryLabel}</h3>
            <span className='projects-gallery-count' dir='ltr' aria-hidden='true'>
              02 — {PROJECT_COUNT}
            </span>
          </div>

          <div className='projects-track-wrap'>
            <div
              ref={trackRef}
              className='projects-track'
              role='region'
              aria-label={t.projects.galleryLabel}
              aria-describedby='projects-hint'
              tabIndex={0}
              onScroll={handleTrackScroll}
            >
              {gallery.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} t={t} />
              ))}
            </div>
          </div>

          <div className='projects-rail-meta' data-reveal style={{ '--reveal-delay': '160ms' }}>
            <div className='projects-progress' aria-hidden='true'>
              <span
                className='projects-progress-fill'
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>

            <p id='projects-hint' className='projects-hint'>
              {t.projects.hint}
            </p>
          </div>
        </div>

        <div className='projects-foot' data-reveal style={{ '--reveal-delay': '200ms' }}>
          <p className='projects-count' dir='ltr'>
            © 2026 / {PROJECT_COUNT}
          </p>

          <div className='projects-controls'>
            <button
              type='button'
              className='icon-btn'
              onClick={() => scrollTrack(-1)}
              aria-label={t.projects.prev}
            >
              <ArrowLeft className='h-4 w-4' aria-hidden='true' />
            </button>
            <button
              type='button'
              className='icon-btn'
              onClick={() => scrollTrack(1)}
              aria-label={t.projects.next}
            >
              <ArrowRight className='h-4 w-4' aria-hidden='true' />
            </button>
            <a href={GITHUB_PROFILE} target='_blank' rel='noopener noreferrer' className='projects-link'>
              {t.projects.more}
              <GithubMark className='h-3.5 w-3.5' />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
