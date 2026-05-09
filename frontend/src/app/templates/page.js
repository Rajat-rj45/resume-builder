import Link from "next/link";
import TemplateThumbnail from "components/templates/TemplateThumbnail";
import { templateCatalog } from "lib/templateCatalog";

export default function TemplatesPage() {
  return (
    <main className="page-shell">
      <section className="section-heading">
        <p className="eyebrow">Template Gallery</p>
        <h1>Choose a resume style</h1>
      </section>
      <section className="template-grid">
        {templateCatalog.map((template) => (
          <article className="template-card" key={template.id} style={{ "--template-accent": template.accent }}>
            <div className="template-preview">
              <TemplateThumbnail template={template} />
            </div>
            <div className="template-copy">
              <div>
                <p className="template-category">{template.category}</p>
                <h2>{template.name}</h2>
              </div>
              <span className="tag">{template.premium ? "Premium" : "Free"}</span>
            </div>
            <Link href={`/builder/${template.id}`} className="button button-primary">
              Use Template
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
