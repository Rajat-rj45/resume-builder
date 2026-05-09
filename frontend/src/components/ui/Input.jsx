export default function Input({ label, as = "input", rows = 4, ...props }) {
  const Element = as;
  const elementProps = as === "textarea" ? { rows, ...props } : props;

  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <Element className="field-input" {...elementProps} />
    </label>
  );
}
