export default function Template3({ resume, template }) {
  const { personalInfo, education, experience, languages } = resume;

  return (
    <div className="resume-sheet template-three" style={{ "--template-accent": template.accent }}>
      <header className="centered-header">
        <h1>{personalInfo.fullName}</h1>
        <p>{personalInfo.jobTitle}</p>
        <p>{[personalInfo.email, personalInfo.phone, personalInfo.address].filter(Boolean).join(" | ")}</p>
      </header>
      <section>
        <h2>Summary</h2>
        <p>{personalInfo.summary}</p>
      </section>
      <section className="split-section">
        <div>
          <h2>Experience</h2>
          {experience.map((item, index) => (
            <article key={`exp-${index}`} className="resume-item">
              <strong>{item.title}</strong>
              <p className="muted">{item.subtitle}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div>
          <h2>Education</h2>
          {education.map((item, index) => (
            <article key={`edu-${index}`} className="resume-item">
              <strong>{item.title}</strong>
              <p className="muted">{item.subtitle}</p>
              <p>{item.startDate} - {item.endDate}</p>
            </article>
          ))}
          <h2>Languages</h2>
          {languages.map((language) => (
            <p key={language}>{language}</p>
          ))}
        </div>
      </section>
    </div>
  );
}

