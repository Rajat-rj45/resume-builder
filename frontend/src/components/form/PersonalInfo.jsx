import Input from "components/ui/Input";

export default function PersonalInfo({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="form-grid">
      <Input label="Full Name" value={data.fullName} onChange={(event) => update("fullName", event.target.value)} />
      <Input label="Job Title" value={data.jobTitle} onChange={(event) => update("jobTitle", event.target.value)} />
      <Input label="Email" value={data.email} onChange={(event) => update("email", event.target.value)} />
      <Input label="Phone" value={data.phone} onChange={(event) => update("phone", event.target.value)} />
      <Input label="Address" value={data.address} onChange={(event) => update("address", event.target.value)} />
      <Input label="LinkedIn" value={data.linkedIn} onChange={(event) => update("linkedIn", event.target.value)} />
      <Input label="Website" value={data.website} onChange={(event) => update("website", event.target.value)} />
      <Input
        label="Professional Summary"
        as="textarea"
        rows={5}
        value={data.summary}
        onChange={(event) => update("summary", event.target.value)}
      />
    </div>
  );
}

