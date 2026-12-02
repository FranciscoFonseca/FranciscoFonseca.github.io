import { experience, profile, projects, skills } from './data';

function Header() {
  return (
    <header className="hero">
      <p className="eyebrow">{profile.location}</p>
      <h1>{profile.name}</h1>
      <p className="role">
        {profile.role} <span className="muted">· {profile.tagline}</span>
      </p>
      <p className="intro">{profile.intro}</p>
      <nav className="links" aria-label="Contact">
        <a className="button primary" href={`mailto:${profile.email}`}>Email me</a>
        <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="button" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </header>
  );
}

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Featured projects</h2>
      <div className="projects">
        {projects.map((project) => (
          <article key={project.name} className={`project ${project.imageKind}`}>
            <div className="project-media">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
            </div>
            <div className="project-body">
              <h3>{project.name}</h3>
              <p className="summary">{project.summary}</p>
              <ul>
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
                    {link.label} →
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <div className="job-head">
              <h3>
                {job.title} <span className="muted">· {job.company}</span>
              </h3>
              <span className="period">{job.period}</span>
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt>{group}</dt>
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
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <h2>Let's work together</h2>
      <p>
        Open to remote full stack and React Native roles. {profile.languages}.
      </p>
      <a className="button primary" href={`mailto:${profile.email}`}>{profile.email}</a>
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Header />
      <Projects />
      <Experience />
      <Skills />
      <Footer />
    </main>
  );
}
