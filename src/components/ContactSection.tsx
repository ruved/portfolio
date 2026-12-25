import { useState, type FormEvent } from 'react';
import { Check, Copy, FileText, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactSectionProps {
  onOpenResume: () => void;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'local-preview' | 'error';

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [roleType, setRoleType] = useState('Senior / Lead Backend Engineer');
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.links.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (botField.trim().length > 0) return;

    const isLocalHost =
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';

    if (isLocalHost) {
      setSubmitState('local-preview');
      return;
    }

    setSubmitState('submitting');
    try {
      const payload = new URLSearchParams({
        'form-name': 'contact',
        name,
        email,
        company,
        roleType,
        message,
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!response.ok) {
        setSubmitState('error');
        return;
      }

      setSubmitState('sent');
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 pb-14 pt-6 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-zinc-200/80 bg-white/70 p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#0B0D12]/90">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                Open To High-Impact Roles
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 sm:text-[1.75rem] dark:text-white">
                Let’s build critical systems together.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
                {PROFILE.targetRoles}. Direct email or LinkedIn works fastest.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.links.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2.5 font-mono text-xs text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2.5 text-xs font-medium text-zinc-700 hover:border-zinc-400 dark:border-white/15 dark:text-zinc-300 dark:hover:border-white/30"
              >
                <FileText className="h-3.5 w-3.5 text-emerald-500" />
                <span>Resume PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-xs text-emerald-600 hover:underline dark:text-emerald-400"
              >
                <span>{showForm ? 'Hide message form' : 'Send quick note →'}</span>
              </button>
            </div>
          </div>

          {showForm && (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="mt-8 border-t border-zinc-200/80 pt-8 dark:border-white/[0.08]"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Leave empty:
                  <input
                    name="bot-field"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </label>
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  aria-label="Your name"
                  className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work email *"
                  aria-label="Work email"
                  className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company / Team"
                  aria-label="Company or team"
                  className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/40 dark:text-white"
                />
                <select
                  id="contact-role"
                  name="roleType"
                  value={roleType}
                  onChange={(e) => setRoleType(e.target.value)}
                  aria-label="Inquiry type"
                  className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/40 dark:text-white"
                >
                  <option value="Senior / Lead Backend Engineer">
                    Senior / Lead Backend
                  </option>
                  <option value="Applied AI / LLM Platform Engineer">
                    Applied AI / LLM Platform
                  </option>
                  <option value="Distributed Systems Architecture">
                    Distributed Systems
                  </option>
                </select>
              </div>

              <textarea
                id="contact-message"
                name="message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role scope, stack, or interview timeline *"
                aria-label="Message"
                className="mt-4 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/10 dark:bg-black/40 dark:text-white"
              />

              <div className="mt-4 flex flex-col items-start gap-2.5">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-emerald-500 px-5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                {submitState === 'sent' && (
                  <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    Delivered via Netlify Forms. Thank you!
                  </p>
                )}
                {submitState === 'local-preview' && (
                  <p className="font-mono text-xs text-amber-600 dark:text-amber-400">
                    Local preview mode: Netlify Forms activates on deploy. Use email
                    above or{' '}
                    <a
                      href={`mailto:${PROFILE.links.email}?subject=${encodeURIComponent(
                        `[${roleType}] ${company || 'Portfolio Inquiry'}`
                      )}&body=${encodeURIComponent(message)}`}
                      className="underline"
                    >
                      open mail client
                    </a>
                    .
                  </p>
                )}
                {submitState === 'error' && (
                  <p className="font-mono text-xs text-rose-600 dark:text-rose-400">
                    Submission failed. Please email {PROFILE.links.email} directly.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
