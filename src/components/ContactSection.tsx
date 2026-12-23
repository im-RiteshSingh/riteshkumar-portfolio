import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/profile';

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to execCommand below for sandboxed iframes
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
  const [readyDraft, setReadyDraft] = useState<{
    subject: string;
    body: string;
    gmailUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const defaultGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`;

  const handleCopyEmail = async () => {
    const ok = await copyTextSafely(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } else {
      setStatus({
        type: 'ok',
        text: `Copy blocked by browser — please select and copy: ${PROFILE.email}`,
      });
    }
  };

  const handleCopyDraft = async () => {
    if (!readyDraft) return;
    const text = `To: ${PROFILE.email}\nSubject: ${readyDraft.subject}\n\n${readyDraft.body}`;
    const ok = await copyTextSafely(text);
    if (ok) {
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2400);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setReadyDraft(null);
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const subject = `Portfolio Enquiry from ${trimmedName}`;
    const body = `Hi Ritesh,\n\n${trimmedMessage}\n\n— ${trimmedName}\nReply to: ${trimmedEmail}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email,
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setReadyDraft({ subject, body, gmailUrl, mailtoUrl });
    setStatus({
      type: 'ok',
      text: 'Message ready! Choose Gmail, your Mail app, or copy the draft below.',
    });
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 px-5 sm:px-8 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 115%, rgba(15, 81, 50, 0.68) 0%, rgba(10, 46, 32, 0.45) 36%, rgba(7, 10, 9, 0.25) 76%)',
      }}
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-center font-mono text-[11px] tracking-[0.2em] text-emerald-300 mb-4">
          05 · CONTACT
        </p>

        <h2 className="text-center leading-[0.98]">
          <span className="poster-title block text-[clamp(2.5rem,6.6vw,5.4rem)] text-emerald-400">
            LET&apos;S{' '}
            <em className="font-script italic font-black text-[#F3EED9]">
              build
            </em>
          </span>
          <span className="poster-title block text-[clamp(2.5rem,6.6vw,5.4rem)] text-emerald-400">
            TOGETHER.
          </span>
        </h2>

        <p className="mt-5 text-center text-sm sm:text-base leading-relaxed text-[#E3DEC9]/90 max-w-xl mx-auto">
          Open to entry-level opportunities, business websites, and full-stack web projects. Write
          directly to{' '}
          <a
            href={defaultGmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-300 underline underline-offset-4 hover:text-[#F3EED9] transition-colors"
          >
            {PROFILE.email}
          </a>
          .
        </p>

        {/* Direct quick-action email row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={defaultGmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-400 px-4 font-display text-[11px] font-black tracking-[0.05em] text-[#06100B] btn-tactile whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
            OPEN IN GMAIL
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0d1411] border border-[#2b3a34] px-4 font-display text-[11px] font-bold tracking-[0.05em] text-[#F3EED9] hover:border-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            MAIL APP
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F3EED9] px-4 font-display text-[11px] font-black tracking-[0.05em] text-[#06100B] btn-tactile-light whitespace-nowrap"
          >
            {copiedEmail ? (
              <>
                <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                COPIED
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                COPY EMAIL
              </>
            )}
          </button>
        </div>

        {/* Tactile Cream-Ivory Poster Form */}
        <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="grid gap-2">
            <span className="font-display text-xs font-extrabold tracking-[0.08em] text-[#F3EED9]">
              NAME
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border-2 border-[#040806] bg-[#F3EED9] px-4 py-3.5 text-sm font-medium text-[#06100B] placeholder:text-[#5c665f] shadow-[4px_4px_0_#040806] focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </label>

          <label className="grid gap-2">
            <span className="font-display text-xs font-extrabold tracking-[0.08em] text-[#F3EED9]">
              EMAIL
            </span>
            <input
              type="email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border-2 border-[#040806] bg-[#F3EED9] px-4 py-3.5 text-sm font-medium text-[#06100B] placeholder:text-[#5c665f] shadow-[4px_4px_0_#040806] focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </label>

          <label className="grid gap-2 sm:col-span-2">
            <span className="font-display text-xs font-extrabold tracking-[0.08em] text-[#F3EED9]">
              MESSAGE
            </span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the project or role..."
              className="w-full rounded-xl border-2 border-[#040806] bg-[#F3EED9] px-4 py-3.5 text-sm font-medium text-[#06100B] placeholder:text-[#5c665f] shadow-[4px_4px_0_#040806] resize-y focus:outline-none focus:ring-2 focus:ring-emerald-400"
            />
          </label>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
            <button
              type="submit"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-emerald-400 px-6 font-display text-xs font-black tracking-[0.06em] text-[#06100B] btn-tactile whitespace-nowrap"
            >
              <Mail className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              PREPARE MESSAGE
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#F3EED9] underline underline-offset-4 hover:text-emerald-300 transition-colors"
            >
              GITHUB
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {status && (
            <div
              role="status"
              className={`sm:col-span-2 rounded-xl border p-4 text-sm ${
                status.type === 'ok'
                  ? 'border-emerald-400/35 bg-[#0b1914] text-emerald-200'
                  : 'border-amber-400/40 bg-[#1c160b] text-amber-200'
              }`}
            >
              <p className="font-semibold">{status.text}</p>

              {readyDraft && (
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={readyDraft.gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-emerald-400 px-4 font-display text-[11px] font-black tracking-[0.05em] text-[#06100B] btn-tactile whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                    SEND VIA GMAIL
                  </a>
                  <a
                    href={readyDraft.mailtoUrl}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0d1411] border border-[#2b3a34] px-4 font-display text-[11px] font-bold tracking-[0.05em] text-[#F3EED9] hover:border-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    OPEN MAIL APP
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F3EED9] px-4 font-display text-[11px] font-black tracking-[0.05em] text-[#06100B] btn-tactile-light whitespace-nowrap"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="h-3.5 w-3.5 stroke-[2.75]" aria-hidden="true" />
                        DRAFT COPIED
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                        COPY DRAFT
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
