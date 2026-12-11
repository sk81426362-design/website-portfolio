import { useState } from 'react';
import { ArrowUpRight, Download, FileText, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import heroArchitectureImg from '../assets/images/hero_grc_architecture_1794730734442.jpg';
import { HERO_ANCHORS, PROFILE_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A1120] text-slate-100 border-b border-slate-800"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 lg:px-8 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-cyan-300">
                <span>{PROFILE_INFO.headline}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {PROFILE_INFO.location}
                </span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1] text-balance">
                {PROFILE_INFO.name}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {PROFILE_INFO.intro}
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE_INFO.resumePdfUrl}
                  download={PROFILE_INFO.resumeFileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-400 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-cyan-400/70 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Preview Resume
                </button>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Contact Me
                </a>
              </div>

              {/* Verified Profile Links */}
              <div className="mt-6 flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-300">
                <a
                  href={PROFILE_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-slate-700">
                  /
                </span>
                <a
                  href={PROFILE_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-slate-700">
                  /
                </span>
                <a
                  href={PROFILE_INFO.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  Credly
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Architectural Visual Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900 sm:h-80 lg:h-full lg:min-h-[340px]">
              {!imageError ? (
                <img
                  src={heroArchitectureImg}
                  alt="Minimalist deep navy and brushed steel architectural glass composition representing information security governance and digital trust"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0A1120] to-slate-950 p-8 text-center">
                  <ShieldCheck className="h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-semibold text-slate-200">
                    Information Security &amp; GRC
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Governance · Risk · Compliance
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1120]/70 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Anchor Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_ANCHORS.map((item) => (
            <div key={item.label} className="bg-[#0E172A] px-5 py-4">
              <p className="text-xs font-medium text-slate-400">{item.label}</p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
