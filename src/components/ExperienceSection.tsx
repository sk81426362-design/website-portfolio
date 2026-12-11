import { Building2, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-cyan-700">
            Professional Experience
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Cybersecurity internship, Trust &amp; Safety, and corporate operations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Practical exposure to cybercrime prevention with Amroha Police paired with process-driven Trust &amp; Safety and digital content roles at Teleperformance and Accenture.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-mono font-medium tabular-nums text-cyan-800">
                    {exp.period}
                  </span>
                  <span>
                    {exp.type} · {exp.location}
                  </span>
                </div>

                <div className="mt-3.5 flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                    {exp.type === 'Internship' ? (
                      <ShieldCheck className="h-5 w-5 text-cyan-700" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-700">
                      {exp.company}
                      {exp.subOrganization ? (
                        <span className="block text-xs font-normal text-slate-500">
                          {exp.subOrganization}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-cyan-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {exp.contextNote && (
                <div className="mt-6 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>{exp.contextNote}</span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
