import { ArrowUpRight, Download, Eye, FileText } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface ResumeSectionProps {
  onOpenResume: () => void;
}

export function ResumeSection({ onOpenResume }: ResumeSectionProps) {
  return (
    <section
      id="resume"
      className="no-print bg-slate-50 py-14 sm:py-16 border-b border-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-9">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-700">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Curriculum Vitae &amp; Resume</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Download or inspect Suraj Kumar Gupta&apos;s official Resume PDF
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Updated one-page resume covering ISO/IEC 27001:2022 Lead Implementer training, Amroha Police cybersecurity internship, Teleperformance &amp; Accenture experience, NIIT Cyber AI Prime internship, Tech Mahindra apprenticeship, and verified credentials.
              </p>
              <p className="mt-3 font-mono text-xs text-slate-500">
                Document: {PROFILE_INFO.resumeFileName} · Updated December 2026
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col shrink-0">
              <a
                href={PROFILE_INFO.resumePdfUrl}
                download={PROFILE_INFO.resumeFileName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0A1120] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                Download Resume PDF
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Eye className="h-4 w-4 text-cyan-700" aria-hidden="true" />
                Preview Resume
              </button>

              <a
                href={PROFILE_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-xs font-medium text-cyan-800 transition-colors hover:text-cyan-700 whitespace-nowrap shrink-0"
              >
                Open PDF in new tab
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
