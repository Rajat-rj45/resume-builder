import EducationForm from "components/form/EducationForm";
import ExperienceForm from "components/form/ExperienceForm";
import PersonalInfo from "components/form/PersonalInfo";
import Button from "components/ui/Button";
import Input from "components/ui/Input";

function toList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function ResumeForm({ resume, onChange }) {
  const updateProject = (index, field, value) => {
    const projects = resume.projects.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item));
    onChange({ ...resume, projects });
  };

  return (
    <div className="stack">
      <section className="card">
        <h3>Personal Info</h3>
        <PersonalInfo
          data={resume.personalInfo}
          onChange={(personalInfo) => onChange({ ...resume, personalInfo })}
        />
      </section>

      <section className="card">
        <h3>Experience</h3>
        <ExperienceForm
          experience={resume.experience}
          onChange={(experience) => onChange({ ...resume, experience })}
        />
      </section>

      <section className="card">
        <h3>Education</h3>
        <EducationForm education={resume.education} onChange={(education) => onChange({ ...resume, education })} />
      </section>

      <section className="card">
        <h3>Skills & Extras</h3>
        <div className="stack">
          {resume.projects.map((project, index) => (
            <div className="card subtle-card" key={`project-${index}`}>
              <Input
                label="Project Name"
                value={project.title}
                onChange={(event) => updateProject(index, "title", event.target.value)}
              />
              <Input
                label="Project Type"
                value={project.subtitle}
                onChange={(event) => updateProject(index, "subtitle", event.target.value)}
              />
              <Input
                label="Project Details"
                as="textarea"
                rows={3}
                value={project.description}
                onChange={(event) => updateProject(index, "description", event.target.value)}
              />
            </div>
          ))}
          <Button
            type="button"
            variant="secondary"
            onClick={() =>
              onChange({
                ...resume,
                projects: [...resume.projects, { title: "", subtitle: "", startDate: "", endDate: "", description: "" }]
              })
            }
          >
            Add Project
          </Button>
        </div>
        <Input
          label="Skills"
          as="textarea"
          rows={3}
          value={resume.skills.join(", ")}
          onChange={(event) => onChange({ ...resume, skills: toList(event.target.value) })}
        />
        <Input
          label="Certifications"
          as="textarea"
          rows={2}
          value={resume.certifications.join(", ")}
          onChange={(event) => onChange({ ...resume, certifications: toList(event.target.value) })}
        />
        <Input
          label="Languages"
          as="textarea"
          rows={2}
          value={resume.languages.join(", ")}
          onChange={(event) => onChange({ ...resume, languages: toList(event.target.value) })}
        />
      </section>
    </div>
  );
}
