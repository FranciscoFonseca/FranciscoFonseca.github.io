import type { ReactNode } from 'react';
import { LazyMotion, MotionConfig, domAnimation, m } from 'motion/react';
import {
  ArrowUpRight,
  Database,
  LayoutTemplate,
  Mail,
  MapPin,
  Rocket,
  Server,
  Smartphone,
} from 'lucide-react';
import { experience, profile, projects, skills } from './data';
import { GithubIcon, LinkedinIcon } from './icons';

// One easing curve for the whole site: a fast ease-out that settles softly.
const ease = [0.22, 1, 0.36, 1] as const;

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease, delay }}>
      {children}
    </m.div>
  );
}

const skillIcons: Record<string, ReactNode> = {
  Mobile: <Smartphone size={16} aria-hidden />,
  Frontend: <LayoutTemplate size={16} aria-hidden />,
  Backend: <Server size={16} aria-hidden />,
  Data: <Database size={16} aria-hidden />,
  Delivery: <Rocket size={16} aria-hidden />,
};

function Nav() {
  return (
    <nav className="topnav" aria-label="Sections">
      <div className="topnav-inner">
        <a href="#top" className="brand">FF</a>
        <ul>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero" id="top">
      <m.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}>
        <p className="status">
          <span className="dot" aria-hidden /> Open to remote roles
        </p>
        <h1>{profile.name}</h1>
        <p className="role">
          {profile.role}
          <span className="role-stack">{profile.tagline}</span>
        </p>
        <p className="intro">{profile.intro}</p>
        <p className="location">
          <MapPin size={15} aria-hidden /> {profile.location}
        </p>
        <div className="links">
          <a className="button primary" href={`mailto:${profile.email}`}>
            <Mail size={17} aria-hidden /> Email me
          </a>
          <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedinIcon /> LinkedIn
          </a>
          <a className="button" href={profile.github} target="_blank" rel="noreferrer">
            <GithubIcon /> GitHub
          </a>
        </div>
      </m.div>
    </header>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <Reveal>
        <h2 id="projects-title">Featured projects</h2>
      </Reveal>
      <div className="projects">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.05}>
            <article className={`project ${project.imageKind}`}>
              <div className="project-media">
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
              </div>
              <div className="project-body">
                <h3>{project.name}</h3>
                <p className="summary">{project.summary}</p>
                <ul className="details">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <ul className="tags" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <Reveal>
        <h2 id="experience-title">Experience</h2>
      </Reveal>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <Reveal>
              <div className="job-head">
                <h3>
                  {job.title} <span className="muted">· {job.company}</span>
                </h3>
                <span className="period">{job.period}</span>
              </div>
              <ul className="details">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <Reveal>
        <h2 id="skills-title">Skills</h2>
        <dl className="skills">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt>
                {skillIcons[group]} {group}
              </dt>
              <dd>
                <ul className="tags">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <footer id="contact">
      <Reveal>
        <div className="contact-card">
          <h2>Let's build something</h2>
          <p>
            Open to remote full stack and React Native roles, with 6+ hours of overlap with US Pacific time.
            <br />
            {profile.languages}.
          </p>
          <div className="links center">
            <a className="button primary" href={`mailto:${profile.email}`}>
              <Mail size={17} aria-hidden /> {profile.email}
            </a>
            <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon /> LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
      <p className="fineprint">© {new Date().getFullYear()} Francisco Fonseca</p>
    </footer>
  );
}

export default function App() {
  return (
    // Respects the OS "reduce motion" setting for every animation.
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#projects">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
    </LazyMotion>
  );
}
