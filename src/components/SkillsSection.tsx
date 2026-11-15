import { useState } from 'react';
import { Info } from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolioData';

type SkillFilter = 'all' | 'core' | 'tools-tech';

export function SkillsSection() {
  const [filter, setFilter] = useState<SkillFilter>('all');

  const filteredGroups = SKILL_GROUPS.filter((group) => {
    if (filter === 'all') return true;
    if (filter === 'core') {
      return ['grc', 'cybersecurity', 'networking', 'professional'].includes(group.id);
    }
    return group.id === 'technical';
  });

  return (
    <section id="skills" className="bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-cyan-700">
              Competencies &amp; Tooling
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              GRC frameworks, cybersecurity foundations, and technical literacy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Core governance, cybersecurity, networking, technical, and operational competencies across academic study and corporate work.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skill groups"
            className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Areas
            </button>
            <button
              type="button"
              onClick={() => setFilter('core')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'core'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              GRC &amp; Operations
            </button>
            <button
              type="button"
              onClick={() => setFilter('tools-tech')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'tools-tech'
                  ? 'bg-white text-slate-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tools &amp; Technical
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredGroups.map((group, idx) => (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`flex flex-col justify-between rounded-xl border p-6 ${
                group.isLearningLevel
                  ? 'border-amber-200 bg-amber-50/40'
                  : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div>
                <p
                  className={`text-xs font-medium ${
                    group.isLearningLevel ? 'text-amber-800' : 'text-cyan-800'
                  }`}
                >
                  {group.proficiencyLabel}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-slate-900">
                  {group.title}
                </h3>

                <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          group.isLearningLevel ? 'bg-amber-600' : 'bg-cyan-700'
                        }`}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {group.isLearningLevel && (
                <div className="mt-5 flex items-start gap-2 rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs text-amber-900">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                  <span>
                    Studied in coursework and lab environments; not presented as production enterprise work experience.
                  </span>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
