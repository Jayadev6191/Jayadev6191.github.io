import { useEffect, useState } from 'react';
import Icon from './Icons';
import {
  profile, impact, experience, projects, projectGroups, principles, expertise, education, recognition,
} from '../content';

const nav = [
  ['impact', 'Impact'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['approach', 'Approach'],
  ['contact', 'Contact'],
];

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </header>
        {children}
      </div>
    </section>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`topbar${scrolled ? ' topbar--scrolled' : ''}`}>
      <div className="container topbar__inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <span className="brand__mark">{profile.initials}</span>
          <span className="brand__name">{profile.name}</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav">
            {nav.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
        <p className="hero__role">
          <span className="dot" /> {profile.title} · {profile.company}
        </p>
        <h1 className="hero__title">{profile.headline}</h1>
        <p className="hero__summary">{profile.summary}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">See projects</a>
          <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
          <div className="socials">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.links.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" /></a>
          </div>
        </div>
        </div>
        <img
          className="hero__photo"
          src="/headshot.jpg"
          alt={`Portrait of ${profile.name}`}
          width="800"
          height="1067"
        />
      </div>
    </section>
  );
}

function Impact() {
  return (
    <Section id="impact" eyebrow="Impact" title="Outcomes, not just output">
      <div className="stats">
        {impact.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat__value">{s.value}</div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const linkLabels = { demo: 'Live demo', repo: 'Code', writeup: 'Write-up' };

function ProjectCard({ p, index }) {
  const links = Object.entries(p.links || {}).filter(([, href]) => href);
  return (
    <article className="case">
      <div className="case__meta">
        <span className="principle__num">{String(index + 1).padStart(2, '0')}</span>
        {p.status && <span className="status">{p.status}</span>}
      </div>
      <h3 className="case__title">{p.title}</h3>
      <p className="case__text">{p.body}</p>
      {p.stack?.length > 0 && (
        <ul className="chips">
          {p.stack.map((s) => <li key={s}>{s}</li>)}
        </ul>
      )}
      {links.length > 0 && (
        <div className="case__links">
          {links.map(([kind, href]) => (
            <a key={kind} href={href} target="_blank" rel="noreferrer">
              {kind === 'repo' && <Icon name="github" size={15} />}
              {linkLabels[kind] || kind} <Icon name="arrow" size={14} />
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function Projects() {
  const groups = projectGroups
    .map((g) => ({ ...g, items: projects.filter((p) => p.group === g.id) }))
    .filter((g) => g.items.length > 0);
  const showGroupHeads = groups.length > 1;
  return (
    <Section id="projects" eyebrow="Projects" title="Things I build">
      {groups.map((g) => (
        <div className="project-group" key={g.id}>
          {showGroupHeads && (
            <div className="project-group__head">
              <h3>{g.title}</h3>
              <p>{g.blurb}</p>
            </div>
          )}
          <div className="cases">
            {g.items.map((p, i) => <ProjectCard p={p} index={i} key={p.title} />)}
          </div>
        </div>
      ))}
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="11+ years across security, observability and consumer scale">
      <ol className="roles">
        {experience.map((e) => (
          <li className="role" key={e.company + e.period}>
            <div className="role__head">
              <h3>{e.company}</h3>
              <span className="role__when">{e.period}</span>
            </div>
            <p className="role__title">{e.role}</p>
            <p className="role__summary">{e.summary}</p>
          </li>
        ))}
      </ol>
      <a className="btn resume-btn" href={profile.resume} target="_blank" rel="noreferrer">
        View full resume <Icon name="arrow" size={16} />
      </a>
    </Section>
  );
}

function Approach() {
  return (
    <Section id="approach" eyebrow="How I work" title="Engineering leadership principles">
      <div className="principles">
        {principles.map((p, i) => (
          <div className="principle" key={p.title}>
            <span className="principle__num">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
      <div className="expertise">
        {expertise.map((g) => (
          <div className="expertise__group" key={g.area}>
            <h4>{g.area}</h4>
            <ul className="chips">
              {g.items.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="creds">
        <div>
          <h4>Education</h4>
          {education.map((e) => (
            <p key={e.degree}><strong>{e.degree}</strong>, {e.school} <span className="muted">· {e.year}</span></p>
          ))}
        </div>
        <div>
          <h4>Recognition</h4>
          {recognition.map((r) => (
            <p key={r.title}><strong>{r.title}</strong>, {r.detail} <span className="muted">· {r.year}</span></p>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <p className="eyebrow">Contact</p>
        <h2>Let's talk about platforms, frontend architecture or engineering leadership.</h2>
        <div className="hero__actions contact__actions">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
          <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
          <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#projects">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Impact />
        <Projects />
        <Experience />
        <Approach />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="muted">{profile.location}</span>
        </div>
      </footer>
    </>
  );
}
