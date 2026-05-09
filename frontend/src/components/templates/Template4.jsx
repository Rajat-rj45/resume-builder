export default function Template4({ resume, template }) {
  const { personalInfo, projects, skills, experience } = resume;

  return (
    <div className="resume-sheet template-four" style={{ "--template-accent": template.accent }}>
      <header className="hero-header">
        <p className="eyebrow">{template.name}</p>
        <h1>{personalInfo.fullName}</h1>
        <p>{personalInfo.jobTitle}</p>
        <div className="pill-wrap">
          {skills.map((skill) => (
            <span className="pill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </header>
      <section>
        <h2>About</h2>
        <p>{personalInfo.summary}</p>
      </section>
      <section>
        <h2>Highlighted Projects</h2>
        {projects.map((item, index) => (
          <article key={`project-${index}`} className="resume-item">
            <strong>{item.title}</strong>
            <p className="muted">{item.subtitle}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </section>
      <section>
        <h2>Experience</h2>
        {experience.map((item, index) => (
          <article key={`exp-${index}`} className="resume-item">
            <div className="resume-item-row">
              <strong>{item.title}</strong>
              <span>{item.startDate} - {item.endDate}</span>
            </div>
            <p className="muted">{item.subtitle}</p>
            <p>{item.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

