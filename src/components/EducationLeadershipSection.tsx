import { ArrowUpRight, Compass, FileCheck2, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, LEADERSHIP_PROGRAMS } from '../data/portfolioData';

export function EducationLeadershipSection() {
  return (
    <section
      id="education"
      className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Education Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-cyan-700" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wider text-cyan-700">
                Academic Education
              </p>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              Legal, Political Science &amp; Technical Foundations
            </h2>

            <div className="mt-7 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium tabular-nums text-cyan-800">
                      {edu.period}
                    </span>
                    <span className="font-medium text-slate-700">
                      {edu.statusOrScore}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{edu.institution}</p>
                  {edu.affiliation && (
                    <p className="mt-0.5 text-xs text-slate-500">{edu.affiliation}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Internships, Apprenticeship & Leadership Programs Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-cyan-700" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wider text-cyan-700">
                Internships, Apprenticeship &amp; Leadership Programs
              </p>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              Completed Programs &amp; Verified Certificates
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-4">
              {LEADERSHIP_PROGRAMS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-cyan-800">
                      {item.organization} · {item.role}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {item.program}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-slate-600">
                    {item.statusNote}
                    {item.certificateId ? (
                      <span className="ml-2 font-mono text-slate-500">
                        · {item.certificateId}
                      </span>
                    ) : null}
                  </p>

                  {item.focusAreas && item.focusAreas.length > 0 && (
                    <ul className="mt-3.5 grid grid-cols-1 gap-1.5 text-sm text-slate-600 sm:grid-cols-2">
                      {item.focusAreas.map((focus) => (
                        <li key={focus} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-700"
                          />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.applicationNote && (
                    <p className="mt-3.5 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Applied Project:{' '}
                      </span>
                      {item.applicationNote}
                    </p>
                  )}

                  {item.certificatePdfUrl && (
                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <a
                        href={item.certificatePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-cyan-800 transition-colors hover:text-cyan-700 whitespace-nowrap"
                      >
                        <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                        View Certificate PDF
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
