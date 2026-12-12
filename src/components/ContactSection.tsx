import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback handled by direct mailto link
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedNote(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, organization, subject, message }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 501 && data.useNetlifyForms) {
          const encoded = new URLSearchParams({
            'form-name': 'portfolio-contact',
            name,
            email,
            organization,
            subject,
            message,
          }).toString();

          const netlifyRes = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: encoded,
          });

          if (netlifyRes.ok) {
            setSubmittedNote(
              'Your inquiry has been submitted via Netlify Forms. You may also email advocate.suraj.kumar.gupta01@gmail.com directly for urgent matters.'
            );
            setName('');
            setEmail('');
            setOrganization('');
            setSubject('');
            setMessage('');
            return;
          }
        }

        if (response.status === 404 || response.status === 405) {
          const directMailto = `mailto:${PROFILE_INFO.links.email}?subject=${encodeURIComponent(
            subject
          )}&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'Not specified'}\n\n${message}`
          )}`;
          window.location.href = directMailto;
          setSubmittedNote(
            'Opened your email app with your pre-filled message to advocate.suraj.kumar.gupta01@gmail.com (static hosting mode).'
          );
          return;
        }

        setErrorMsg(
          data.error ||
            'Could not send inquiry automatically. Please use "Open in Email Client" below.'
        );
        return;
      }

      setSubmittedNote(
        data.note ||
          'Inquiry recorded successfully. For direct inbox delivery, you can also send via your email client.'
      );
      setName('');
      setEmail('');
      setOrganization('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg(
        'Network error while submitting. Please contact advocate.suraj.kumar.gupta01@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE_INFO.links.email}?subject=${encodeURIComponent(
    subject || 'Opportunity Inquiry – GRC / Information Security'
  )}&body=${encodeURIComponent(
    message
      ? `Name: ${name}\nOrganization: ${organization}\n\n${message}`
      : 'Hello Suraj,\n\nI would like to connect regarding an Information Security / GRC opportunity.'
  )}`;

  return (
    <section
      id="contact"
      className="no-print bg-[#0A1120] py-16 sm:py-20 text-slate-100 border-b border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Direct Channels Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-cyan-300">
              Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
              Open to entry-level GRC, Information Security &amp; Compliance opportunities
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Available for hiring conversations, internships, analyst trainee roles, and cybersecurity awareness collaborations in New Delhi or remote settings.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-4">
                <p className="text-xs font-medium text-slate-400">Direct Email</p>
                <a
                  href={`mailto:${PROFILE_INFO.links.email}`}
                  className="mt-1 flex items-center gap-2 text-sm font-semibold text-white break-all transition-colors hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{PROFILE_INFO.links.email}</span>
                </a>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                        Copied Email
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE_INFO.links.email}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
                  >
                    Compose Email
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Phone, Location & Profiles */}
              <div className="rounded-xl border border-slate-800 bg-[#111A2E] p-4 space-y-3">
                <a
                  href={`tel:${PROFILE_INFO.links.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-200 transition-colors hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{PROFILE_INFO.links.phone}</span>
                </a>
                <div className="flex items-center gap-2.5 text-sm text-slate-200">
                  <MapPin className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{PROFILE_INFO.location}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-slate-800 pt-3 text-xs font-medium">
                  <a
                    href={PROFILE_INFO.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-cyan-300"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="text-slate-700">
                    ·
                  </span>
                  <a
                    href={PROFILE_INFO.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-cyan-300"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                  <span aria-hidden="true" className="text-slate-700">
                    ·
                  </span>
                  <a
                    href={PROFILE_INFO.links.credly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-cyan-300"
                  >
                    Credly
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Server-Backed Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              name="portfolio-contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="rounded-xl border border-slate-800 bg-[#111A2E] p-6 sm:p-8"
            >
              <input type="hidden" name="form-name" value="portfolio-contact" />
              <h3 className="font-display text-lg font-bold text-white">
                Send an Inquiry
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Submits directly via the portfolio contact endpoint or Netlify Forms, with an instant email client fallback.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Full Name <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0A1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="recruiter@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0A1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Organization / Team
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    maxLength={120}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Information Security / Talent Acquisition"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0A1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Entry-Level GRC Analyst Opportunity"
                    className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0A1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message <span className="text-cyan-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview availability, or questions about Suraj's GRC and compliance background..."
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#0A1120] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/40 px-3.5 py-2.5 text-xs text-rose-200"
                >
                  {errorMsg}
                </p>
              )}

              {submittedNote && (
                <div
                  role="status"
                  className="mt-4 rounded-lg border border-cyan-500/40 bg-cyan-950/40 px-3.5 py-3 text-xs text-cyan-100"
                >
                  <p className="font-semibold text-cyan-300">Inquiry Recorded</p>
                  <p className="mt-1 leading-relaxed">{submittedNote}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting ? 'Submitting...' : 'Submit Inquiry'}
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300"
                >
                  Open in Email Client instead
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
