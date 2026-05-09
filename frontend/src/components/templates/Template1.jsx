export default function Template1({ resume, template }) {
  const { personalInfo, experience, education, skills } = resume;

  return (
    <div className="resume-sheet template-one" style={{ "--template-accent": template.accent }}>
      <header className="resume-header">
        <div>
          <p className="eyebrow">Classic</p>
          <h1>{personalInfo.fullName}</h1>
          <p>{personalInfo.jobTitle}</p>
        </div>
        <div className="contact-block">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.website}</p>
        </div>
      </header>
      <section>
        <h2>Summary</h2>
        <p>{personalInfo.summary}</p>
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
      <section>
        <h2>Education</h2>
        {education.map((item, index) => (
          <article key={`edu-${index}`} className="resume-item">
            <div className="resume-item-row">
              <strong>{item.title}</strong>
              <span>{item.startDate} - {item.endDate}</span>
            </div>
            <p className="muted">{item.subtitle}</p>
          </article>
        ))}
      </section>
      <section>
        <h2>Skills</h2>
        <div className="pill-wrap">
          {skills.map((skill) => (
            <span className="pill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

