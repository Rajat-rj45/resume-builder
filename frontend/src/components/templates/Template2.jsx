export default function Template2({ resume, template }) {
  const { personalInfo, experience, skills, certifications } = resume;

  return (
    <div className="resume-sheet template-two" style={{ "--template-accent": template.accent }}>
      <aside className="resume-sidebar">
        <h1>{personalInfo.fullName}</h1>
        <p>{personalInfo.jobTitle}</p>
        <div className="stack compact">
          <p>{personalInfo.email}</p>
          <p>{personalInfo.phone}</p>
          <p>{personalInfo.linkedIn}</p>
          <p>{personalInfo.website}</p>
        </div>
        <h2>Skills</h2>
        <div className="pill-wrap">
          {skills.map((skill) => (
            <span className="pill inverse" key={skill}>
              {skill}
            </span>
          ))}
        </div>
        <h2>Certifications</h2>
        {certifications.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </aside>
      <main>
        <section>
          <h2>Profile</h2>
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
      </main>
    </div>
  );
}

