import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP_PROGRAMS,
  PROFILE_INFO,
  PROJECTS,
  SKILL_GROUPS,
  UPCOMING_EXAM,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'pdf' | 'ats'>('pdf');

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="print-only-resume relative flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Action Toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <h2
                id="resume-modal-title"
                className="font-display text-sm font-bold text-slate-900"
              >
                Resume — {PROFILE_INFO.name}
              </h2>
              <p className="text-xs text-slate-500">
                Official PDF · Updated December 2026
              </p>
            </div>

            <div
              role="group"
              aria-label="Resume view mode"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-200/70 p-0.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'pdf'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Original PDF
              </button>
              <button
                type="button"
                onClick={() => setViewMode('ats')}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'ats'
                    ? 'bg-white text-slate-900 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Text View
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE_INFO.resumePdfUrl}
              download={PROFILE_INFO.resumeFileName}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0A1120] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={PROFILE_INFO.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
            >
              Open Tab
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {viewMode === 'ats' && (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
                Print
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded Original PDF Viewer */}
        {viewMode === 'pdf' ? (
          <div className="flex-1 bg-slate-100">
            <iframe
              src={PROFILE_INFO.resumePdfUrl}
              title="Suraj Kumar Gupta Resume PDF"
              className="h-full w-full border-0"
            />
          </div>
        ) : (
          /* Scrollable Printable Text Summary */
          <div className="flex-1 overflow-y-auto p-6 sm:p-10 text-slate-900">
            <div className="border-b border-slate-300 pb-4">
              <h1 className="font-display text-2xl font-bold text-slate-950">
                {PROFILE_INFO.name}
              </h1>
              <p className="mt-1 text-sm font-semibold text-cyan-800">
                {PROFILE_INFO.headline}
              </p>
              <p className="mt-2 text-xs text-slate-600">
                {PROFILE_INFO.location} · {PROFILE_INFO.links.phone} ·{' '}
                {PROFILE_INFO.links.email}
              </p>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Professional Summary
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {PROFILE_INFO.intro}
              </p>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Experience
              </h2>
              <div className="mt-2 space-y-4">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        {exp.role} — {exp.company}
                        {exp.subOrganization ? ` (${exp.subOrganization})` : ''}
                      </h3>
                      <span className="font-mono text-xs text-slate-600">{exp.period}</span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-700">
                      {exp.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {exp.contextNote && (
                      <p className="mt-1 text-xs italic text-slate-500">{exp.contextNote}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Internships, Apprenticeship &amp; Leadership Programs
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {LEADERSHIP_PROGRAMS.map((lead) => (
                  <li key={lead.id}>
                    <span className="font-bold text-slate-900">
                      {lead.program} — {lead.organization} ({lead.period}):{' '}
                    </span>
                    <span>{lead.statusNote}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Education
              </h2>
              <div className="mt-2 space-y-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{edu.degree}</span>
                      <span className="text-slate-700">
                        {' '}
                        · {edu.institution}
                        {edu.affiliation ? ` (${edu.affiliation})` : ''}
                      </span>
                    </div>
                    <span className="font-mono text-slate-600">
                      {edu.period} · {edu.statusOrScore}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Certifications &amp; Training
              </h2>
              <ul className="mt-2 space-y-1 text-xs text-slate-700">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    <span className="font-semibold text-slate-900">{c.title}</span> —{' '}
                    {c.issuer} ({c.yearOrDate})
                    {c.certificateId ? ` · ID: ${c.certificateId}` : ''}
                    {c.clarification ? ` [${c.clarification}]` : ''}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">Upcoming Exam: </span>
                {UPCOMING_EXAM.title} — Scheduled {UPCOMING_EXAM.scheduledDate} (
                {UPCOMING_EXAM.provider}). {UPCOMING_EXAM.status}
              </p>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Case Studies &amp; Projects
              </h2>
              <div className="mt-2 space-y-2 text-xs text-slate-700">
                {PROJECTS.map((proj) => (
                  <div key={proj.id}>
                    <span className="font-bold text-slate-900">
                      {proj.title} ({proj.subtitle}, {proj.year}):{' '}
                    </span>
                    <span>{proj.summary}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h2 className="font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
                Skills Summary
              </h2>
              <div className="mt-2 space-y-1.5 text-xs text-slate-700">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id}>
                    <span className="font-semibold text-slate-900">{group.title}: </span>
                    <span>{group.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
