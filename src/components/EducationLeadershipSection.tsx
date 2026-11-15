import { Compass, GraduationCap, Info } from 'lucide-react';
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
            className="lg:col-span-6"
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

          {/* Leadership & Professional Development Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-cyan-700" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wider text-cyan-700">
                Leadership &amp; Professional Development
              </p>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
              Structured Leadership &amp; Workplace Readiness
            </h2>

            <div className="mt-7 space-y-5">
              {LEADERSHIP_PROGRAMS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-cyan-800">
                      {item.organization} · {item.role}
                    </span>
                    <span className="font-mono tabular-nums">{item.year}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {item.program}
                  </h3>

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
                    <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                      <span className="font-semibold text-slate-800">
                        Applied Initiative:{' '}
                      </span>
                      {item.applicationNote}
                    </p>
                  )}

                  {item.id === 'mckinsey-forward' && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                      <Info
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                      <span>{item.statusNote}</span>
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
