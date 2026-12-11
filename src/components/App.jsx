import { useEffect, useState } from 'react';
import Icon from './Icons';
import {
  profile, impact, experience, work, principles, expertise, education, recognition,
} from '../content';

const nav = [
  ['impact', 'Impact'],
  ['work', 'Selected work'],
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
      <div className="container">
        <p className="hero__role">
          <span className="dot" /> {profile.title} · {profile.company}
        </p>
        <h1 className="hero__title">{profile.headline}</h1>
        <p className="hero__summary">{profile.summary}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#work">See selected work</a>
          <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
          <div className="socials">
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.links.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Icon name="youtube" /></a>
          </div>
        </div>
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

function Work() {
  return (
    <Section id="work" eyebrow="Selected work" title="Systems I've led">
      <div className="cases">
        {work.map((w) => (
          <article className="case" key={w.title}>
            <div className="case__meta">
              <span className="tag">{w.tag}</span>
              <span className="case__org">{w.org}</span>
            </div>
            <h3 className="case__title">
              {w.link ? (
                <a href={w.link} target="_blank" rel="noreferrer">{w.title} <Icon name="arrow" size={16} /></a>
              ) : w.title}
            </h3>
            <dl className="case__body">
              <div><dt>Challenge</dt><dd>{w.problem}</dd></div>
              <div><dt>Approach</dt><dd>{w.approach}</dd></div>
              <div><dt>Outcome</dt><dd className="case__outcome">{w.outcome}</dd></div>
            </dl>
            <ul className="chips">
              {w.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="11+ years across security, observability and consumer scale">
      <ol className="timeline">
        {experience.map((e) => (
          <li className="job" key={e.company + e.period}>
            <div className="job__when">{e.period}</div>
            <div className="job__what">
              <h3>{e.role} <span className="job__at">· {e.company}</span></h3>
              <p className="job__summary">{e.summary}</p>
              {e.highlights.length > 0 && (
                <ul className="job__list">
                  {e.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              )}
              {e.link && (
                <a className="link" href={e.link.href} target="_blank" rel="noreferrer">
                  {e.link.label} <Icon name="arrow" size={14} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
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
      <a className="skip" href="#work">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Impact />
        <Work />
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
