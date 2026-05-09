export const templateCatalog = [
  { id: "classic", name: "Classic", category: "Basic", accent: "#0f172a", premium: false, family: "template1" },
  { id: "modern", name: "Modern", category: "Basic", accent: "#0369a1", premium: false, family: "template2" },
  { id: "minimal", name: "Minimal", category: "Basic", accent: "#334155", premium: false, family: "template3" },
  { id: "elegant", name: "Elegant", category: "Basic", accent: "#7c2d12", premium: true, family: "template4" },
  { id: "professional", name: "Professional", category: "Basic", accent: "#1d4ed8", premium: true, family: "template2" },
  { id: "designer", name: "Designer", category: "Creative", accent: "#be123c", premium: true, family: "template4" },
  { id: "creative-blocks", name: "Creative Blocks", category: "Creative", accent: "#7c3aed", premium: true, family: "template4" },
  { id: "gradient-resume", name: "Gradient Resume", category: "Creative", accent: "#ea580c", premium: true, family: "template4" },
  { id: "portfolio-style", name: "Portfolio Style", category: "Creative", accent: "#15803d", premium: true, family: "template1" },
  { id: "timeline-resume", name: "Timeline Resume", category: "Creative", accent: "#0f766e", premium: true, family: "template3" },
  { id: "executive", name: "Executive", category: "Corporate", accent: "#1f2937", premium: true, family: "template1" },
  { id: "business-pro", name: "Business Pro", category: "Corporate", accent: "#312e81", premium: true, family: "template2" },
  { id: "ats-friendly", name: "ATS Friendly", category: "Corporate", accent: "#111827", premium: false, family: "template3" },
  { id: "simple-corporate", name: "Simple Corporate", category: "Corporate", accent: "#475569", premium: false, family: "template1" },
  { id: "clean-professional", name: "Clean Professional", category: "Corporate", accent: "#1e40af", premium: true, family: "template2" },
  { id: "developer-dark", name: "Developer Dark", category: "Developer", accent: "#0f172a", premium: true, family: "template4" },
  { id: "developer-minimal", name: "Developer Minimal", category: "Developer", accent: "#2563eb", premium: false, family: "template3" },
  { id: "tech-resume", name: "Tech Resume", category: "Developer", accent: "#0891b2", premium: true, family: "template2" },
  { id: "github-style", name: "GitHub Style Resume", category: "Developer", accent: "#24292f", premium: true, family: "template1" },
  { id: "stack-resume", name: "Stack Resume", category: "Developer", accent: "#9333ea", premium: true, family: "template4" }
];

export function getTemplateById(templateId) {
  return templateCatalog.find((template) => template.id === templateId) || templateCatalog[1];
}

