import Button from "components/ui/Button";
import Input from "components/ui/Input";

function emptyEducation() {
  return {
    title: "",
    subtitle: "",
    startDate: "",
    endDate: "",
    description: ""
  };
}

export default function EducationForm({ education, onChange }) {
  const updateItem = (index, field, value) => {
    const next = education.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item));
    onChange(next);
  };

  return (
    <div className="stack">
      {education.map((item, index) => (
        <div className="card subtle-card" key={`education-${index}`}>
          <Input label="Degree" value={item.title} onChange={(event) => updateItem(index, "title", event.target.value)} />
          <Input
            label="Institute"
            value={item.subtitle}
            onChange={(event) => updateItem(index, "subtitle", event.target.value)}
          />
          <div className="split">
            <Input
              label="Start Year"
              value={item.startDate}
              onChange={(event) => updateItem(index, "startDate", event.target.value)}
            />
            <Input
              label="End Year"
              value={item.endDate}
              onChange={(event) => updateItem(index, "endDate", event.target.value)}
            />
          </div>
          <Input
            label="Details"
            as="textarea"
            rows={3}
            value={item.description}
            onChange={(event) => updateItem(index, "description", event.target.value)}
          />
        </div>
      ))}
      <Button type="button" variant="secondary" onClick={() => onChange([...education, emptyEducation()])}>
        Add Education
      </Button>
    </div>
  );
}

