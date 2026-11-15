import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, ShieldAlert, Wifi, X } from 'lucide-react';
import { motion } from 'motion/react';
import projectSurakshaImg from '../assets/images/project_cyber_suraksha_1794730736160.jpg';
import projectWifiImg from '../assets/images/project_wifi_topology_1794730735114.jpg';
import { ProjectItem, PROJECTS } from '../data/portfolioData';

const PROJECT_IMAGES: Record<string, string> = {
  'wifi-packet-tracer': projectWifiImg,
  'cyber-suraksha': projectSurakshaImg,
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="projects" className="bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-cyan-700">
            Practical Projects &amp; Initiatives
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Applied networking labs and cybersecurity awareness design
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Hands-on technical simulation and leadership-driven awareness planning, clearly distinguishing completed lab work from proposed campaign activities.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const isBroken = brokenImages[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                {/* Project Visual Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-900">
                  {!isBroken ? (
                    <img
                      src={PROJECT_IMAGES[project.id] ?? project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className={`h-full w-full transition-transform duration-300 hover:scale-[1.02] ${
                        project.imagePositionClass ?? 'object-cover'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-900 p-6 text-center text-slate-200">
                      {project.id === 'wifi-packet-tracer' ? (
                        <Wifi className="h-8 w-8 text-cyan-400" aria-hidden="true" />
                      ) : (
                        <ShieldAlert className="h-8 w-8 text-cyan-400" aria-hidden="true" />
                      )}
                      <p className="mt-2 font-display text-sm font-semibold">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Project Body */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      <span className="font-medium text-cyan-800">{project.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>

                    <p className="mt-3 text-xs font-medium text-slate-500">
                      {project.toolsOrDomain.join(' · ')}
                    </p>

                    {/* Core Focus Areas */}
                    {project.focusAreas && project.focusAreas.length > 0 && (
                      <div className="mt-5 border-t border-slate-100 pt-4">
                        <h4 className="text-xs font-semibold tracking-wide text-slate-800">
                          {project.id === 'cyber-suraksha'
                            ? 'Key Focus Areas'
                            : 'Configuration Scope'}
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                          {project.focusAreas.map((area) => (
                            <li key={area} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-700"
                              />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Proposed Activities (Clearly Separated) */}
                    {project.proposedActivities && project.proposedActivities.length > 0 && (
                      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <h4 className="text-xs font-semibold tracking-wide text-slate-800">
                          Proposed Activities (Planned Roadmap — Not Yet Executed)
                        </h4>
                        <ul className="mt-2 grid grid-cols-1 gap-1.5 text-xs text-slate-600 sm:grid-cols-2">
                          {project.proposedActivities.map((activity) => (
                            <li key={activity} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                              />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
                    >
                      <Layers className="h-3.5 w-3.5 text-cyan-700" aria-hidden="true" />
                      View Project Scope
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A1120] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
                      >
                        View GitHub
                        <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-cyan-700">
                  {selectedProject.subtitle} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-900"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {selectedProject.summary}
            </p>

            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <span className="font-semibold text-slate-900">Status: </span>
              {selectedProject.statusNote}
            </div>

            {selectedProject.focusAreas && (
              <div className="mt-6">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  {selectedProject.id === 'cyber-suraksha'
                    ? 'Key Awareness Topics'
                    : 'Technical Implementation Areas'}
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                  {selectedProject.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-700"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedProject.proposedActivities && (
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  Proposed Activities (Planned, Not Yet Completed)
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                  {selectedProject.proposedActivities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0A1120] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Open GitHub Profile
                  <ArrowUpRight className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
