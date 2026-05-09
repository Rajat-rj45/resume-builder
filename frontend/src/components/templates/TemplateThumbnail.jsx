const resumeBuilderImages = {
  classic: "/resume-images/classic.jpeg",
  modern: "/resume-images/modern.jpeg",
  "resume-builder": "/resume-images/resume-builder.jpeg",
  minimal: "/resume-images/minimal.jpeg",
  elegant: "/resume-images/elegant.jpeg",
  professional: "/resume-images/professional.jpeg",
  designer: "/resume-images/designer.jpeg",
  "creative-blocks": "/resume-images/creative-blocks.jpeg",
  "gradient-resume": "/resume-images/gradient-resume.jpeg",
  "portfolio-style": "/resume-images/portfolio-style.jpeg",
  "timeline-resume": "/resume-images/timeline-resume.jpeg",
  executive: "/resume-images/executive.jpeg",
  "business-pro": "/resume-images/business-pro.jpeg",
  "ats-friendly": "/resume-images/ats-friendly.jpeg",
  "simple-corporate": "/resume-images/simple-corporate.jpeg",
  "clean-professional": "/resume-images/clean-professional.jpeg",
  "developer-dark": "/resume-images/developer-dark.jpeg",
  "developer-minimal": "/resume-images/developer-minimal.jpeg",
  "tech-resume": "/resume-images/tech-resume.jpeg",
  "github-style": "/resume-images/github-style.jpeg",
  "stack-resume": "/resume-images/stack-resume.jpeg"
};

export default function TemplateThumbnail({ template }) {
  const imageSrc = resumeBuilderImages[template.id] || resumeBuilderImages.classic;

  return (
    <div className="template-thumbnail" aria-hidden="true">
      <img src={imageSrc} alt="" loading="lazy" decoding="async" />
    </div>
  );
}
