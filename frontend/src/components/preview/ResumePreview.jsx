import Template1 from "components/templates/Template1";
import Template2 from "components/templates/Template2";
import Template3 from "components/templates/Template3";
import Template4 from "components/templates/Template4";
import { getTemplateById } from "lib/templateCatalog";

const componentMap = {
  template1: Template1,
  template2: Template2,
  template3: Template3,
  template4: Template4
};

export default function ResumePreview({ resume, templateId }) {
  const template = getTemplateById(templateId || resume.templateId);
  const Component = componentMap[template.family] || Template2;

  return <Component resume={{ ...resume, templateId: template.id }} template={template} />;
}
