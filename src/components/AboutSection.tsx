import { BookOpen, Scale, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_PARAGRAPHS } from '../data/portfolioData';

const PILLARS = [
  {
    icon: Scale,
    title: 'Legal & Regulatory Literacy',
    description:
      'Academic grounding in Political Science (University of Delhi) and Law (LL.B., CCS University) supporting cyber law awareness, UK GDPR mapping, and audit-ready policy writing.',
  },
  {
    icon: BookOpen,
    title: 'Trust & Safety & Cyber Exposure',
    description:
      'Hands-on Trust & Safety and digital operations across Teleperformance and Accenture, complemented by a Cybersecurity Internship at Amroha Police and Tech Mahindra apprenticeship.',
  },
  {
    icon: Shield,
    title: 'ISO/IEC 27001:2022 Lead Implementation',
    description:
      'Trained at ICDFA (ACTD Accredited) with completed end-to-end ISMS deliverables covering scope statements, CIA risk assessments, Statements of Applicability, CAPA, and PDCA roadmaps.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Narrative Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-cyan-700">
              About Me
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Bridging legal reasoning, corporate operations, and information security governance
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Three Core Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="p-5 sm:p-6">
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-cyan-700">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
