import { useState } from 'react';
import { ArrowUpRight, Award, CalendarClock, FileCheck2, Info } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CERTIFICATIONS,
  CredentialCategory,
  PROFILE_INFO,
  UPCOMING_EXAM,
} from '../data/portfolioData';

const FILTERS: { id: CredentialCategory; label: string }[] = [
  { id: 'all', label: 'All Credentials' },
  { id: 'grc', label: 'GRC & ISO 27001' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'networking', label: 'Networking' },
  { id: 'data', label: 'Data & Analytics' },
];

export function CredentialsSection() {
  const [filter, setFilter] = useState<CredentialCategory>('all');

  const visibleCredentials =
    filter === 'all'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((item) => item.category === filter);

  return (
    <section
      id="credentials"
      className="bg-[#0F172A] py-16 sm:py-20 text-slate-100 border-b border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-cyan-300">
              Credentials &amp; Training
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              Completed certifications, training &amp; upcoming examination
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Verified credentials across ISO/IEC 27001:2022 Lead Implementation, GRC, AI security, networking, and data analytics—with original certificate PDFs attached where available.
            </p>
          </div>

          <a
            href={PROFILE_INFO.links.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            View Credly Profile
            <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Category Filter Segmented Control */}
        <div
          role="group"
          aria-label="Filter completed credentials"
          className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/90 p-1"
        >
          {FILTERS.map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isActive
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Completed Credentials Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCredentials.map((cred) => (
            <motion.article
              key={cred.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3 }}
              className={`flex flex-col justify-between rounded-xl border p-5 ${
                cred.certificatePdfUrl
                  ? 'border-cyan-500/35 bg-[#141E33]'
                  : 'border-slate-800 bg-[#141E33]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono text-xs tabular-nums text-slate-400 text-right">
                    {cred.yearOrDate}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-base font-semibold leading-snug text-white">
                  {cred.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-cyan-300">
                  {cred.issuer}
                </p>

                {cred.certificateId && (
                  <p className="mt-2 font-mono text-[11px] text-slate-400 break-all">
                    ID: {cred.certificateId}
                  </p>
                )}

                {cred.details && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {cred.details}
                  </p>
                )}
              </div>

              <div className="mt-4 space-y-3">
                {cred.clarification && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-950/30 px-3 py-2 text-xs text-amber-200">
                    <Info
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300"
                      aria-hidden="true"
                    />
                    <span>{cred.clarification}</span>
                  </div>
                )}

                {cred.certificatePdfUrl && (
                  <div className="border-t border-slate-800 pt-3">
                    <a
                      href={cred.certificatePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 whitespace-nowrap"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                      View Certificate PDF
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Separate Upcoming Exam Container */}
        <div className="mt-10 rounded-xl border border-cyan-500/30 bg-[#0A1120] p-6 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-300">
                <CalendarClock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                  <span className="font-semibold tracking-wide text-cyan-300">
                    Upcoming Certification Examination
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-300">
                    Scheduled {UPCOMING_EXAM.scheduledDate}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-slate-300">{UPCOMING_EXAM.provider}</span>
                </div>

                <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">
                  {UPCOMING_EXAM.title}
                </h3>

                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
                  {UPCOMING_EXAM.summary}
                </p>
              </div>
            </div>

            <div className="shrink-0 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-xs text-slate-200 lg:max-w-xs">
              <p className="font-semibold text-amber-300">Current Status</p>
              <p className="mt-1 leading-relaxed text-slate-300">
                {UPCOMING_EXAM.status}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
