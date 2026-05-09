import Button from "components/ui/Button";
import Input from "components/ui/Input";

function emptyExperience() {
  return {
    title: "",
    subtitle: "",
    startDate: "",
    endDate: "",
    description: ""
  };
}

export default function ExperienceForm({ experience, onChange }) {
  const updateItem = (index, field, value) => {
    const next = experience.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item));
    onChange(next);
  };

  return (
    <div className="stack">
      {experience.map((item, index) => (
        <div className="card subtle-card" key={`experience-${index}`}>
          <Input
            label="Role"
            value={item.title}
            onChange={(event) => updateItem(index, "title", event.target.value)}
          />
          <Input
            label="Company"
            value={item.subtitle}
            onChange={(event) => updateItem(index, "subtitle", event.target.value)}
          />
          <div className="split">
            <Input
              label="Start"
              value={item.startDate}
              onChange={(event) => updateItem(index, "startDate", event.target.value)}
            />
            <Input
              label="End"
              value={item.endDate}
              onChange={(event) => updateItem(index, "endDate", event.target.value)}
            />
          </div>
          <Input
            label="Achievements"
            as="textarea"
            rows={4}
            value={item.description}
            onChange={(event) => updateItem(index, "description", event.target.value)}
          />
        </div>
      ))}
      <Button type="button" variant="secondary" onClick={() => onChange([...experience, emptyExperience()])}>
        Add Experience
      </Button>
    </div>
  );
}

