"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import ResumePreview from "components/preview/ResumePreview";
import Button from "components/ui/Button";
import Modal from "components/ui/Modal";
import { emptyResume } from "lib/defaultResume";
import { getTemplateById, templateCatalog } from "lib/templateCatalog";
import { api } from "services/api";
import { useAuth } from "hooks/useAuth";

const workflowItems = [
  {
    title: "Start with the right template",
    description: "Pick a clean base first, then tailor content to the role instead of rebuilding from scratch every time."
  },
  {
    title: "Customize for each application",
    description: "Save multiple role-specific versions so product, developer, and corporate applications all stay targeted."
  },
  {
    title: "Preview, refine, and export",
    description: "Check spacing, skills, and summary in one place before downloading a polished PDF for recruiters."
  }
];

const resourceItems = [
  {
    title: "Header actions",
    description: "Use quick links for templates, login, signup, and dashboard control without losing context."
  },
  {
    title: "Resume cards",
    description: "Each saved resume now includes live status, template info, updated date, and direct view or edit buttons."
  },
  {
    title: "Footer navigation",
    description: "Important routes stay accessible at the bottom so the page feels complete and easier to move around."
  }
];

const guestHighlights = [
  {
    title: "Modern workspace feel",
    description: "A focused hero, stronger visual hierarchy, and more polished sections make the dashboard feel launch-ready."
  },
  {
    title: "Better action system",
    description: "Buttons have improved sizing, spacing, contrast, and hover feedback so the whole page feels more premium."
  },
  {
    title: "Professional content depth",
    description: "The page now combines metrics, workflow guidance, resume management, and support sections in one dashboard."
  }
];

const dashboardShowcase = [
  {
    title: "Guided builder flow",
    description: "Use a focused editor-style experience for contact details, sections, and template choices.",
    image: "/resume-images/dashboard-showcase/resume-editor.png"
  },
  {
    title: "Template previews",
    description: "Show polished resume designs with formatting controls so the page feels more visual and active.",
    image: "/resume-images/dashboard-showcase/guided-tools.png"
  },
  {
    title: "Mobile ready workspace",
    description: "Keep the dashboard feeling useful on every screen with phone-first resume actions.",
    image: "/resume-images/dashboard-showcase/mobile-builder.png"
  }
];

function normalizeResume(resume) {
  return {
    ...emptyResume,
    ...resume,
    templateId: resume?.templateId || emptyResume.templateId,
    personalInfo: {
      ...emptyResume.personalInfo,
      ...(resume?.personalInfo || {})
    },
    experience: Array.isArray(resume?.experience) ? resume.experience : [],
    education: Array.isArray(resume?.education) ? resume.education : [],
    skills: Array.isArray(resume?.skills) ? resume.skills : [],
    projects: Array.isArray(resume?.projects) ? resume.projects : [],
    certifications: Array.isArray(resume?.certifications) ? resume.certifications : [],
    languages: Array.isArray(resume?.languages) ? resume.languages : []
  };
}

function formatDate(value) {
  if (!value) {
    return "Recently updated";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Recently updated";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function getResumeStrength(resume) {
  const personalInfo = resume.personalInfo || {};
  let score = 0;

  if (personalInfo.fullName) score += 12;
  if (personalInfo.jobTitle) score += 12;
  if (personalInfo.email) score += 12;
  if (personalInfo.summary) score += 18;
  if (resume.experience?.length) score += 18;
  if (resume.education?.length) score += 10;
  if (resume.skills?.length >= 3) score += 10;
  if (resume.projects?.length) score += 4;
  if (resume.certifications?.length) score += 2;
  if (resume.languages?.length) score += 2;

  return Math.min(100, score);
}

function getResumeStatus(score) {
  if (score >= 80) {
    return "Ready to apply";
  }

  if (score >= 55) {
    return "Needs polish";
  }

  return "Draft in progress";
}

export default function DashboardPage() {
  const { user, ready, isAuthenticated, logout } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [isLoadingResumes, setIsLoadingResumes] = useState(false);
  const [selectedResume, setSelectedResume] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    if (!ready) {
      return undefined;
    }

    if (!isAuthenticated) {
      setResumes([]);
      setIsLoadingResumes(false);
      return undefined;
    }

    setIsLoadingResumes(true);

    api
      .getResumes()
      .then((data) => {
        if (!isCancelled) {
          setResumes(data.map(normalizeResume));
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setResumes([]);
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoadingResumes(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [ready, isAuthenticated]);

  const totalResumes = resumes.length;
  const templateCount = templateCatalog.length;
  const latestResume = resumes[0] || null;
  const planLabel = user?.subscription === "premium" ? "Premium" : "Starter";
  const readyToApplyCount = resumes.filter((resume) => getResumeStrength(resume) >= 80).length;
  const averageStrength = totalResumes
    ? Math.round(resumes.reduce((total, resume) => total + getResumeStrength(resume), 0) / totalResumes)
    : 0;
  const uniqueTemplateCount = new Set(resumes.map((resume) => resume.templateId).filter(Boolean)).size;
  const profileCompletion = useMemo(() => {
    if (!latestResume) {
      return 0;
    }

    const checkpoints = [
      latestResume.personalInfo?.fullName,
      latestResume.personalInfo?.jobTitle,
      latestResume.personalInfo?.email,
      latestResume.personalInfo?.phone,
      latestResume.personalInfo?.summary,
      latestResume.experience?.length,
      latestResume.education?.length,
      latestResume.skills?.length
    ];

    return Math.round((checkpoints.filter(Boolean).length / checkpoints.length) * 100);
  }, [latestResume]);

  const heroStats = isAuthenticated
    ? [
        { label: "Saved resumes", value: String(totalResumes).padStart(2, "0") },
        { label: "Ready to apply", value: String(readyToApplyCount).padStart(2, "0") },
        { label: "Avg. strength", value: `${averageStrength || 0}%` }
      ]
    : [
        { label: "Templates", value: String(templateCount).padStart(2, "0") },
        { label: "Export format", value: "PDF" },
        { label: "Guided sections", value: "08" }
      ];

  const performanceStats = isAuthenticated
    ? [
        { label: "Plan", value: planLabel },
        { label: "Profile score", value: `${profileCompletion}%` },
        { label: "Templates used", value: String(uniqueTemplateCount || 0).padStart(2, "0") },
        { label: "Latest update", value: latestResume ? formatDate(latestResume.updatedAt) : "No activity yet" }
      ]
    : [
        { label: "Dashboard feel", value: "Pro" },
        { label: "Template library", value: `${templateCount} styles` },
        { label: "Live preview", value: "Included" },
        { label: "Best next step", value: "Sign up" }
      ];

  const strategyCards = isAuthenticated
    ? [
        {
          title: "Quick tailoring",
          description: "Keep separate versions for frontend, product, operations, or campus roles without overwriting your best copy."
        },
        {
          title: "Cleaner resume reviews",
          description: "Use the new preview action to inspect hierarchy, sections, and spacing before sending it out."
        },
        {
          title: "Stronger submission readiness",
          description: `You currently have ${readyToApplyCount} resume${readyToApplyCount === 1 ? "" : "s"} that look strong enough to export and share.`
        }
      ]
    : guestHighlights;

  if (!ready) {
    return (
      <main className="page-shell">
        <div className="card">
          <h1>Loading dashboard...</h1>
          <p className="muted">Preparing your workspace and checking account status.</p>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="dashboard-page">
        <div className="dashboard-shell">
          <section className="dashboard-hero" id="overview">
            <div className="hero-copy dashboard-hero-copy">
              <div className="hero-badge-row">
                <span className="hero-badge">{isAuthenticated ? `${planLabel} workspace` : "Launch-ready dashboard"}</span>
                <span className="hero-badge subtle-badge">{templateCount} template options</span>
              </div>
              <p className="eyebrow">{isAuthenticated ? "Career Dashboard" : "Resume Command Center"}</p>
              <h1>
                {isAuthenticated
                  ? `${user?.name || "Builder"}, keep your resumes polished and organized.`
                  : "Build polished resumes from one clean dashboard."}
              </h1>
              <p className="hero-text">
                {isAuthenticated
                  ? "Manage saved versions, jump back into editing, preview templates instantly, and keep your application workflow clean from one place."
                  : "Login, signup, templates, workflow tips, and export actions stay simple, clear, and easy to find."}
              </p>

              <div className="hero-actions">
                {isAuthenticated ? (
                  <>
                    <Link href="/templates" className="button button-primary button-large">
                      Create New Resume
                    </Link>
                    {latestResume ? (
                      <Link
                        href={`/builder/${latestResume.templateId}?resumeId=${latestResume._id}`}
                        className="button button-secondary button-large"
                      >
                        Continue Editing
                      </Link>
                    ) : null}
                    <Button type="button" variant="ghost" className="button-large" onClick={logout}>
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/signup" className="button button-primary button-large">
                      Start Free
                    </Link>
                    <Link href="/login" className="button button-secondary button-large">
                      Login
                    </Link>
                    <Link href="/templates" className="button button-ghost button-large">
                      Explore Templates
                    </Link>
                  </>
                )}
              </div>

              <div className="dashboard-mini-stats">
                {heroStats.map((stat) => (
                  <div className="mini-stat-card" key={stat.label}>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <aside className="dashboard-spotlight">
              <div className="spotlight-header">
                <p className="eyebrow">{isAuthenticated ? "Workspace Snapshot" : "Why this dashboard works better"}</p>
                <h2>{isAuthenticated ? latestResume?.title || "Start your first resume" : "Sharper layout, stronger first impression"}</h2>
                <p className="muted">
                  {isAuthenticated
                    ? latestResume
                      ? `Most recent role focus: ${latestResume.personalInfo?.jobTitle || "Add a target role to sharpen positioning."}`
                      : "Choose a template to create your first role-focused resume."
                    : "The page now feels more complete with a structured header, a real footer, stronger CTA hierarchy, and more meaningful sections."}
                </p>
              </div>

              <div className="spotlight-metrics">
                {performanceStats.map((stat) => (
                  <div className="spotlight-row" key={stat.label}>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>

              <div className="spotlight-actions">
                {isAuthenticated ? (
                  latestResume ? (
                    <>
                      <Button type="button" variant="ghost" className="button-full" onClick={() => setSelectedResume(latestResume)}>
                        View Latest Resume
                      </Button>
                      <Link
                        href={`/builder/${latestResume.templateId}?resumeId=${latestResume._id}`}
                        className="button button-primary button-full"
                      >
                        Edit Latest Resume
                      </Link>
                    </>
                  ) : (
                    <Link href="/templates" className="button button-primary button-full">
                      Choose a Template
                    </Link>
                  )
                ) : (
                  <>
                    <Link href="/signup" className="button button-primary button-full">
                      Create Account
                    </Link>
                    <Link href="/login" className="button button-ghost button-full">
                      Already have an account?
                    </Link>
                  </>
                )}
              </div>
            </aside>
          </section>

          <section className="dashboard-content" id="library">
            <div className="dashboard-content-main">
              <section className="dashboard-panel">
                <div className="dashboard-section-heading">
                  <div>
                    <p className="eyebrow">{isAuthenticated ? "Resume Library" : "Dashboard Highlights"}</p>
                    <h2>{isAuthenticated ? "Saved resumes with direct view and edit controls" : "A more professional dashboard structure"}</h2>
                  </div>
                  <Link href={isAuthenticated ? "/templates" : "/signup"} className="button button-secondary button-small">
                    {isAuthenticated ? "New Resume" : "Unlock Dashboard"}
                  </Link>
                </div>

                {!isAuthenticated ? (
                  <div className="marketing-grid">
                    {guestHighlights.map((item) => (
                      <article className="insight-card" key={item.title}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </article>
                    ))}
                  </div>
                ) : isLoadingResumes ? (
                  <div className="empty-state">
                    <h3>Loading resumes...</h3>
                    <p>Pulling your saved work so the latest cards and actions stay accurate.</p>
                  </div>
                ) : totalResumes === 0 ? (
                  <div className="empty-state">
                    <h3>No resumes yet</h3>
                    <p>Create your first resume from the template gallery and it will appear here with preview and edit controls.</p>
                    <Link href="/templates" className="button button-primary">
                      Browse Templates
                    </Link>
                  </div>
                ) : (
                  <div className="resume-grid">
                    {resumes.map((resume) => {
                      const template = getTemplateById(resume.templateId);
                      const strength = getResumeStrength(resume);
                      const status = getResumeStatus(strength);

                      return (
                        <article className="resume-card" key={resume._id}>
                          <div className="resume-card-top">
                            <div className="resume-heading">
                              <span className="template-swatch" style={{ "--template-accent": template.accent }} />
                              <div>
                                <p className="template-category">{template.category}</p>
                                <h3>{resume.title || `${resume.personalInfo?.fullName || "Untitled"} Resume`}</h3>
                              </div>
                            </div>
                            <span className="status-pill">{status}</span>
                          </div>

                          <p className="resume-role">{resume.personalInfo?.jobTitle || "Add a target role to make this resume more focused."}</p>

                          <div className="resume-meta">
                            <span>{template.name} template</span>
                            <span>{resume.skills.length} skills</span>
                            <span>Updated {formatDate(resume.updatedAt)}</span>
                          </div>

                          <div className="resume-progress">
                            <div className="resume-progress-copy">
                              <span>Completion strength</span>
                              <strong>{strength}%</strong>
                            </div>
                            <div className="progress-track" aria-hidden="true">
                              <span style={{ width: `${strength}%` }} />
                            </div>
                          </div>

                          <div className="resume-actions">
                            <Button type="button" variant="ghost" className="button-small" onClick={() => setSelectedResume(resume)}>
                              View Resume
                            </Button>
                            <Link href={`/builder/${resume.templateId}?resumeId=${resume._id}`} className="button button-primary button-small">
                              Edit Resume
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="dashboard-panel">
                <div className="dashboard-section-heading">
                  <div>
                    <p className="eyebrow">Professional Boosters</p>
                    <h2>Extra sections that make the dashboard feel complete</h2>
                  </div>
                </div>

                <div className="marketing-grid">
                  {strategyCards.map((item) => (
                    <article className="insight-card" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <aside className="dashboard-rail">
              <section className="dashboard-panel compact-panel">
                <p className="eyebrow">Performance Panel</p>
                <h2>Track what matters quickly</h2>

                <div className="stack compact">
                  {performanceStats.map((stat) => (
                    <div className="score-card" key={stat.label}>
                      <span>{stat.label}</span>
                      <strong>{stat.value}</strong>
                    </div>
                  ))}
                </div>
              </section>

              <section className="dashboard-panel">
                <p className="eyebrow">Workflow</p>
                <h2>Recommended way to keep resumes job-ready</h2>

                <div className="workflow-list">
                  {workflowItems.map((item, index) => (
                    <article className="workflow-step" key={item.title}>
                      <span className="step-index">0{index + 1}</span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="dashboard-panel" id="resources">
                <p className="eyebrow">Resources</p>
                <h2>What changed on the page</h2>

                <div className="resource-list">
                  {resourceItems.map((item) => (
                    <article className="resource-card" key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              </section>
            </aside>
          </section>

          <section className="dashboard-showcase" aria-labelledby="dashboard-showcase-title">
            <div className="dashboard-showcase-heading">
              <p className="eyebrow">Builder Preview</p>
              <h2 id="dashboard-showcase-title">A visual workflow keeps the dashboard from feeling empty.</h2>
              <p>
                Resume previews, editor screens, and mobile views give the lower page more depth while keeping the
                workspace focused on building and exporting resumes.
              </p>
            </div>

            <div className="dashboard-showcase-grid">
              {dashboardShowcase.map((item) => (
                <article className="showcase-card" key={item.title}>
                  <div className="showcase-image-frame">
                    <Image src={item.image} alt="" width={640} height={520} sizes="(max-width: 760px) 100vw, 33vw" />
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="dashboard-banner">
            <div>
              <p className="eyebrow">{isAuthenticated ? "Next Move" : "Ready to Start?"}</p>
              <h2>{isAuthenticated ? "Keep this dashboard updated for every application cycle." : "Turn this polished UI into a working resume workspace."}</h2>
              <p>
                {isAuthenticated
                  ? "Use separate resume versions for each role, revisit them from the dashboard, and export only the most polished one."
                  : "Create an account, pick a template, and start building resumes from a dashboard that now feels much more professional end to end."}
              </p>
            </div>

            <div className="hero-actions">
              <Link href={isAuthenticated ? "/templates" : "/signup"} className="button button-primary button-large">
                {isAuthenticated ? "Create Another Resume" : "Create Free Account"}
              </Link>
              <Link href="/templates" className="button button-secondary button-large">
                View Templates
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="dashboard-shell footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand-mark">
              <span>CV</span>Forge
            </Link>
            <p>Professional resume builder with a cleaner dashboard, stronger actions, and a smoother edit flow for saved resumes.</p>
          </div>

          <div className="footer-links">
            <a href="#overview">Overview</a>
            <a href="#library">Resume Hub</a>
            <a href="#resources">Resources</a>
            <Link href="/templates">Templates</Link>
            <Link href="/login">Login</Link>
            <Link href="/signup">Signup</Link>
          </div>

          <div className="footer-note">
            <p className="eyebrow">Built for better first impressions</p>
            <p>Cleaner hierarchy, clearer CTAs, better buttons, and direct view or edit controls make this dashboard feel product-ready.</p>
          </div>
        </div>
      </footer>

      <Modal
        open={Boolean(selectedResume)}
        title={`${selectedResume?.title || "Resume"} Preview`}
        onClose={() => setSelectedResume(null)}
        size="wide"
      >
        {selectedResume ? (
          <div className="dashboard-preview-modal">
            <div className="dashboard-preview-header">
              <div>
                <p className="template-category">Live Preview</p>
                <h4>{selectedResume.personalInfo?.fullName || selectedResume.title || "Untitled Resume"}</h4>
                <p className="muted">Review the template, spacing, and content before jumping back into editing.</p>
              </div>

              <Link
                href={`/builder/${selectedResume.templateId}?resumeId=${selectedResume._id}`}
                className="button button-primary button-small"
              >
                Edit This Resume
              </Link>
            </div>

            <div className="dashboard-preview-shell">
              <ResumePreview resume={selectedResume} templateId={selectedResume.templateId} />
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
