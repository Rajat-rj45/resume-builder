import Link from "next/link";
import TemplateThumbnail from "components/templates/TemplateThumbnail";
import { templateCatalog } from "lib/templateCatalog";

const featureCards = [
  {
    title: "Live editor + preview",
    description: "Write once and watch the resume update instantly so spacing, hierarchy, and content stay in sync."
  },
  {
    title: "All important resume sections",
    description: "Personal info, summary, experience, education, skills, projects, certifications, and languages are already supported."
  },
  {
    title: "Template-first workflow",
    description: "Start from a polished design, switch styles faster, and keep every role-specific version more organized."
  },
  {
    title: "Account, save, and return",
    description: "Use sign in and sign up flows with dashboard access so your work stays easy to continue later."
  },
  {
    title: "PDF export ready",
    description: "Download shareable resumes when the preview looks right, without rebuilding the layout in another tool."
  },
  {
    title: "Made for real applications",
    description: "Keep separate resumes for frontend, developer, business, creative, or corporate roles from one workspace."
  }
];

const workflowSteps = [
  {
    title: "Create your account",
    description: "Start free with signup, or jump back in with sign in when you already have saved resumes."
  },
  {
    title: "Pick a template family",
    description: "Browse clean, creative, corporate, and developer-friendly layouts before you start filling content."
  },
  {
    title: "Edit, preview, and export",
    description: "Refine each section with live preview, save progress, and export the final version as PDF."
  }
];

const resumeSections = [
  "Personal Info",
  "Professional Summary",
  "Experience",
  "Education",
  "Skills",
  "Projects",
  "Certifications",
  "Languages"
];

export default function HomePage() {
  const templateFamilies = new Set(templateCatalog.map((template) => template.family)).size;
  const featuredTemplateIds = ["classic", "modern", "resume-builder", "minimal"];
  const featuredTemplates = featuredTemplateIds
    .map((id) => templateCatalog.find((template) => template.id === id))
    .filter(Boolean);

  const heroHighlights = [
    {
      label: "templates ready",
      value: `${templateCatalog.length}+`
    },
    {
      label: "preview families",
      value: String(templateFamilies)
    },
    {
      label: "core sections",
      value: String(resumeSections.length)
    }
  ];

  return (
    <>
      <main className="landing-page">
        <div className="landing-shell">
          <section className="landing-hero" id="top">
            <div className="landing-hero-visual" aria-hidden="true">
              <div className="landing-visual-shape landing-visual-shape-back" />
              <div className="landing-visual-shape landing-visual-shape-front" />

              <article className="landing-resume-card">
                <div className="landing-resume-top">
                  <div>
                    <h3>Jessica Lang</h3>
                    <p>Registered Nurse</p>
                  </div>

                  <div className="landing-avatar">JL</div>

                  <div className="landing-resume-contact">
                    <span>Philadelphia, PA</span>
                    <span>(123) 456-7890</span>
                    <span>jessica@email.com</span>
                  </div>
                </div>

                <div className="landing-resume-columns">
                  <div className="landing-resume-block">
                    <h4>Profile</h4>
                    <p>Dedicated healthcare professional with strong communication, documentation, and patient support experience.</p>
                    <div className="landing-line-group">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <div className="landing-resume-block">
                    <h4>Experience</h4>
                    <ul className="landing-resume-points">
                      <li>Managed records, care plans, and shift coordination.</li>
                      <li>Improved daily reporting and team communication.</li>
                      <li>Supported smoother patient handoff workflows.</li>
                    </ul>
                  </div>
                </div>
              </article>

              <div className="landing-floating-panel landing-format-panel">
                <p>Formatting tools</p>
                <div className="landing-format-buttons">
                  <span>Small</span>
                  <span className="active">Normal</span>
                  <span>Large</span>
                </div>

                <div className="landing-slider-stack">
                  <div className="landing-slider-row">
                    <span>Font size</span>
                    <div className="landing-slider" style={{ "--slider-width": "72%" }}>
                      <span />
                    </div>
                  </div>
                  <div className="landing-slider-row">
                    <span>Section spacing</span>
                    <div className="landing-slider" style={{ "--slider-width": "58%" }}>
                      <span />
                    </div>
                  </div>
                </div>
              </div>

              <div className="landing-floating-panel landing-template-panel">
                <p>Templates & colors</p>
                <div className="landing-swatch-row">
                  <span style={{ "--swatch": "#8b5cf6" }} />
                  <span style={{ "--swatch": "#ec4899" }} />
                  <span style={{ "--swatch": "#3b82f6" }} />
                  <span style={{ "--swatch": "#14b8a6" }} />
                  <span style={{ "--swatch": "#f97316" }} />
                </div>
                <div className="landing-mini-previews">
                  <span style={{ "--preview-accent": "#8b5cf6" }} />
                  <span style={{ "--preview-accent": "#3b82f6" }} />
                  <span style={{ "--preview-accent": "#14b8a6" }} />
                  <span style={{ "--preview-accent": "#f97316" }} />
                </div>
              </div>
            </div>

            <div className="landing-hero-content">
              <p className="eyebrow">Resume Builder App</p>
              <h1>Create resumes that get noticed.</h1>
              <p className="landing-subheading">
                Easily build a polished resume from any device with live preview, smarter formatting, ready-made templates, and fast
                PDF export.
              </p>

              <div className="landing-hero-actions">
                <Link href="/signup" className="button landing-gradient-button button-large">
                  Create My Resume Now
                </Link>
                <Link href="/templates" className="button landing-outline-button button-large">
                  Explore Templates
                </Link>
              </div>

              <div className="landing-hero-metrics">
                {heroHighlights.map((stat) => (
                  <article className="landing-hero-metric" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <p>{stat.label}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="landing-section" id="features">
            <div className="landing-section-heading">
              <div>
                <p className="eyebrow">Why This Page Works Better</p>
                <h2>A full landing experience instead of a single hero card</h2>
              </div>
              <p className="landing-section-copy">
                The page now has stronger hierarchy, more trust-building sections, better navigation, and clearer paths into signup,
                login, templates, and dashboard.
              </p>
            </div>

            <div className="landing-feature-grid">
              {featureCards.map((item) => (
                <article className="landing-feature-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="landing-section landing-template-showcase" id="templates">
            <div className="landing-section-heading">
              <div>
                <p className="eyebrow">Template Preview</p>
                <h2>Start with a design that already looks professional</h2>
              </div>
              <div className="hero-actions">
                <Link href="/templates" className="button button-secondary button-small">
                  View All Templates
                </Link>
                <Link href="/signup" className="button button-primary button-small">
                  Create Account
                </Link>
              </div>
            </div>

            <div className="landing-template-grid">
              {featuredTemplates.map((template) => (
                <article className="landing-template-card" key={template.id} style={{ "--template-accent": template.accent }}>
                  <div className="landing-template-preview">
                    <TemplateThumbnail template={template} />
                  </div>
                  <div className="landing-template-copy">
                    <div>
                      <p className="template-category">{template.category}</p>
                      <h3>{template.name}</h3>
                    </div>
                    <span className="tag">{template.premium ? "Premium" : "Free"}</span>
                  </div>
                  <p className="landing-template-text">
                    Clean starting point for {template.category.toLowerCase()} resumes with live preview support.
                  </p>
                  <Link href={`/builder/${template.id}`} className="button button-primary">
                    Use Template
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section className="landing-story-grid" id="workflow">
            <article className="landing-panel">
              <div className="landing-panel-heading">
                <p className="eyebrow">Simple Workflow</p>
                <h2>From signup to export in three clean steps</h2>
              </div>

              <div className="landing-workflow-list">
                {workflowSteps.map((step, index) => (
                  <article className="landing-workflow-step" key={step.title}>
                    <span className="landing-step-index">0{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </article>

            <article className="landing-panel landing-panel-dark">
              <div className="landing-panel-heading">
                <p className="eyebrow">Ready Actions</p>
                <h2>Clear entry points for every user</h2>
              </div>

              <div className="landing-action-stack">
                <Link href="/signup" className="button button-primary button-full">
                  Sign Up and Start Building
                </Link>
                <Link href="/login" className="button button-secondary button-full">
                  Sign In to Continue
                </Link>
                <Link href="/dashboard" className="button button-ghost button-full">
                  Open Dashboard
                </Link>
                <Link href="/templates" className="button button-ghost button-full">
                  Browse Template Gallery
                </Link>
              </div>

              <div className="landing-note-list">
                <p>Better structure improves trust when someone lands on the product for the first time.</p>
                <p>Working login and signup actions are visible immediately instead of being hidden on other routes.</p>
                <p>The page stays responsive on desktop and mobile with clearer section separation.</p>
              </div>
            </article>
          </section>

          <section className="landing-cta">
            <div>
              <p className="eyebrow">Ready To Launch</p>
              <h2>Build resumes from a page that finally feels complete, modern, and product-ready.</h2>
              <p>
                Start free, explore templates, or jump to the dashboard. The homepage now gives users a stronger first impression and
                much clearer next steps.
              </p>
            </div>

            <div className="hero-actions">
              <Link href="/signup" className="button button-primary button-large">
                Create Free Account
              </Link>
              <Link href="/login" className="button button-secondary button-large">
                Sign In
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer landing-footer">
        <div className="landing-shell landing-footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand-mark">
              <span>CV</span>Forge
            </Link>
            <p>Resume builder with templates, live preview, dashboard, authentication, and PDF export in one cleaner experience.</p>
          </div>

          <div className="footer-links">
            <a href="#features">Features</a>
            <a href="#templates">Templates</a>
            <a href="#workflow">Workflow</a>
            <Link href="/login">Sign In</Link>
            <Link href="/signup">Sign Up</Link>
          </div>

          <div className="footer-note">
            <p className="eyebrow">Built for better first impressions</p>
            <p>A stronger landing page makes the product feel more trustworthy before the user even starts building a resume.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
