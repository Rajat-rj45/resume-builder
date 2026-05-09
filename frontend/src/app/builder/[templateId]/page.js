"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import ResumeForm from "components/form/ResumeForm";
import ResumePreview from "components/preview/ResumePreview";
import Button from "components/ui/Button";
import Modal from "components/ui/Modal";
import { defaultResume, emptyResume } from "lib/defaultResume";
import { generateResumePdf } from "lib/generateResumePdf";
import { api } from "services/api";

function normalizeResume(resume, templateId, fallbackResume = emptyResume) {
  return {
    ...fallbackResume,
    ...resume,
    templateId: resume?.templateId || templateId || fallbackResume.templateId,
    personalInfo: {
      ...fallbackResume.personalInfo,
      ...(resume?.personalInfo || {})
    },
    experience: Array.isArray(resume?.experience) ? resume.experience : fallbackResume.experience,
    education: Array.isArray(resume?.education) ? resume.education : fallbackResume.education,
    skills: Array.isArray(resume?.skills) ? resume.skills : fallbackResume.skills,
    projects: Array.isArray(resume?.projects) ? resume.projects : fallbackResume.projects,
    certifications: Array.isArray(resume?.certifications) ? resume.certifications : fallbackResume.certifications,
    languages: Array.isArray(resume?.languages) ? resume.languages : fallbackResume.languages
  };
}

function buildResumePayload(resume, templateId) {
  const activeTemplateId = resume.templateId || templateId || defaultResume.templateId;

  return {
    title: `${resume.personalInfo?.fullName || "Untitled"} Resume`,
    templateId: activeTemplateId,
    personalInfo: resume.personalInfo,
    experience: resume.experience,
    education: resume.education,
    skills: resume.skills,
    projects: resume.projects,
    certifications: resume.certifications,
    languages: resume.languages
  };
}

export default function BuilderPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const routeTemplateId = params.templateId;
  const resumeId = searchParams.get("resumeId");
  const previewRef = useRef(null);
  const [resume, setResume] = useState(() => normalizeResume(defaultResume, routeTemplateId, defaultResume));
  const [status, setStatus] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isLoadingResume, setIsLoadingResume] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    if (!resumeId) {
      setResume(normalizeResume(defaultResume, routeTemplateId, defaultResume));
      setIsLoadingResume(false);
      return undefined;
    }

    setIsLoadingResume(true);

    api
      .getResumeById(resumeId)
      .then((savedResume) => {
        if (!isCancelled) {
          setResume(normalizeResume(savedResume, savedResume.templateId || routeTemplateId));
        }
      })
      .catch((error) => {
        if (!isCancelled) {
          setStatus(error.message);
          setModalOpen(true);
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoadingResume(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [resumeId, routeTemplateId]);

  const activeTemplateId = resume.templateId || routeTemplateId;
  const pageTitle = useMemo(
    () => `${resume.personalInfo.fullName || "Resume"} ${resumeId ? "Editor" : "Builder"}`,
    [resume.personalInfo.fullName, resumeId]
  );

  async function saveResume() {
    setIsSaving(true);

    try {
      const payload = buildResumePayload(resume, activeTemplateId);
      const saved = resume._id ? await api.updateResume(resume._id, payload) : await api.createResume(payload);
      setResume(normalizeResume(saved, saved.templateId || activeTemplateId));
      setStatus(resume._id ? "Resume updated" : "Resume saved");
      setModalOpen(true);
    } catch (error) {
      setStatus(error.message);
      setModalOpen(true);
    } finally {
      setIsSaving(false);
    }
  }

  async function downloadPdf() {
    setIsExporting(true);

    try {
      const previewElement = previewRef.current?.querySelector(".resume-sheet");

      if (!previewElement) {
        throw new Error("Resume preview not found.");
      }

      await generateResumePdf(buildResumePayload(resume, activeTemplateId), previewElement);
    } catch (error) {
      setStatus(error.message);
      setModalOpen(true);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <main className="builder-page">
      <div className="builder-topbar">
        <div>
          <p className="eyebrow">{resumeId ? "Edit Resume" : "Builder"}</p>
          <h1>{pageTitle}</h1>
          <p className="builder-subtext">
            {resumeId
              ? "Update your saved resume, refine sections, and export a fresh PDF when ready."
              : "Customize your chosen template with live preview, polished sections, and export-ready formatting."}
          </p>
        </div>
        <div className="hero-actions">
          <Link href="/dashboard" className="button button-ghost">
            Back to Dashboard
          </Link>
          <Button type="button" variant="secondary" onClick={saveResume} disabled={isSaving || isLoadingResume} aria-busy={isSaving}>
            {isSaving ? "Saving..." : "Save Resume"}
          </Button>
          <Button type="button" onClick={downloadPdf} disabled={isExporting || isLoadingResume} aria-busy={isExporting}>
            {isExporting ? "Preparing PDF..." : "Download PDF"}
          </Button>
        </div>
      </div>

      {isLoadingResume ? (
        <section className="card">
          <h2>Loading saved resume...</h2>
          <p className="muted">We are pulling your latest content so you can continue editing without losing progress.</p>
        </section>
      ) : (
        <section className="builder-layout">
          <aside className="builder-sidebar">
            <div className="card">
              <h3>Sections</h3>
              <ul className="sidebar-list">
                <li>Personal Info</li>
                <li>Summary</li>
                <li>Experience</li>
                <li>Education</li>
                <li>Skills</li>
                <li>Projects</li>
                <li>Certifications</li>
                <li>Languages</li>
              </ul>
            </div>
          </aside>
          <div className="builder-form">
            <ResumeForm resume={resume} onChange={setResume} />
          </div>
          <div className="builder-preview" ref={previewRef}>
            <ResumePreview resume={resume} templateId={activeTemplateId} />
          </div>
        </section>
      )}

      <Modal open={modalOpen} title="Resume Builder" onClose={() => setModalOpen(false)}>
        <p>{status}</p>
      </Modal>
    </main>
  );
}
