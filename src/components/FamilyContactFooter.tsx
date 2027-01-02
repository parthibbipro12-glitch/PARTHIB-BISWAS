import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Facebook,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ZoomIn,
} from 'lucide-react';
import { CONTACT_INFO, FAMILY, SOCIAL_LINKS } from '../data/portfolioData';
import type { DetailPageId } from './DetailPageView';
import type { LightboxItem } from './LightboxModal';
import { Reveal } from './Reveal';
import { SeeDetailsButton } from './SeeDetailsButton';

interface FamilyContactFooterProps {
  onSelectPhotos: (items: LightboxItem[], index: number) => void;
  onOpenDetail?: (id: DetailPageId) => void;
}

export const FamilyContactFooter: React.FC<FamilyContactFooterProps> = ({
  onSelectPhotos,
  onOpenDetail,
}) => {
  const [copied, setCopied] = useState(false);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
    mailtoHref: string;
    plainText: string;
  } | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [dhakaTime, setDhakaTime] = useState<string>('');
  const mailtoRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const formatDhaka = () => {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dhaka',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        return '';
      }
    };
    setDhakaTime(formatDhaka());
    const id = window.setInterval(() => setDhakaTime(formatDhaka()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const featuredParents = FAMILY.filter((member) => member.photo);
  const otherMembers = FAMILY.filter((member) => !member.photo);

  const parentLightboxItems: LightboxItem[] = featuredParents.map((p) => ({
    id: `family-${p.id}`,
    src: p.photo!,
    alt: p.photoAlt ?? p.name,
    title: `${p.name} (${p.role})`,
    subtitle: p.photoCaption ?? 'Family Portrait',
    meta: 'My Family · Rajbari, Bangladesh',
  }));

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setCopiedMsg(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim() || `Portfolio inquiry from ${trimmedName || 'a visitor'}`;
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setFormError('Please write a short message.');
      return;
    }

    setFormError(null);

    const bodyText = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const plainText = `To: ${CONTACT_INFO.email}\nSubject: ${trimmedSubject}\n${bodyText}`;
    const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      mailtoHref,
      plainText,
    });

    // Also attempt copying silently so webmail users can paste right away
    navigator.clipboard?.writeText(plainText).catch(() => {});

    // Trigger default mail app on next frame without blocking or popping alerts
    window.requestAnimationFrame(() => {
      mailtoRef.current?.click();
    });
  };

  const handleResetForm = () => {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setFormError(null);
    setCopiedMsg(false);
  };

  return (
    <>
      {/* Family Section with Studio Portraits of Baba & Ma */}
      <section id="family" className="border-b border-[#1c202c] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#fb923c] uppercase">
                  Gratitude &amp; Support
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-4xl lg:text-[2.75rem]">
                  My{' '}
                  <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                    Family
                  </span>
                </h2>
              </div>
              <div className="flex flex-col items-start gap-3 sm:items-end">
                <p className="inline-flex items-center gap-1.5 text-sm text-[#a6abb9]">
                  <Heart className="h-4 w-4 text-[#fb923c]" />
                  The foundation behind every milestone
                </p>
                {onOpenDetail && (
                  <SeeDetailsButton
                    label="See Family Details"
                    onClick={() => onOpenDetail('family')}
                  />
                )}
              </div>
            </div>
          </Reveal>

          {/* Featured Studio Portraits: Baba & Ma */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredParents.map((member, index) => (
              <Reveal key={member.id} delayMs={index * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#4a3220]/80 bg-gradient-to-b from-[#17120e] via-[#11131a] to-[#0d0f15] p-3 shadow-[0_22px_60px_-24px_rgba(249,115,22,0.3)] transition-all duration-250 hover:border-[#f97316]/80">
                  <button
                    type="button"
                    onClick={() => onSelectPhotos(parentLightboxItems, index)}
                    aria-label={`Enlarge photo with ${member.name}`}
                    className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#d9823c]/35 bg-[#0c0e13] p-1.5 text-left focus:ring-2 focus:ring-[#f97316] focus:outline-none"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0c0e13]">
                      {!broken[member.id] ? (
                        <img
                          src={member.photo}
                          alt={member.photoAlt ?? member.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBroken((prev) => ({ ...prev, [member.id]: true }))
                          }
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[#a6abb9]">
                          {member.name}
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0b0e]/70 via-transparent to-transparent"
                      />

                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-[#d9823c]/45 bg-[#0a0b0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f4f1ec] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:border-[#f97316] group-hover:text-[#fb923c] group-hover:opacity-100">
                        <ZoomIn className="h-3 w-3" />
                        Zoom
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between px-3 pt-5 pb-3">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
                        {member.role}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[#f4f1ec]">
                        {member.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#c2c7d4]">
                        {member.message}
                      </p>
                    </div>
                    {member.photoCaption && (
                      <p className="mt-4 border-t border-[#261f1a] pt-3 text-xs font-medium text-[#d9a87e]">
                        {member.photoCaption}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Other Family Member */}
          {otherMembers.length > 0 && (
            <div className="mt-6 grid gap-6">
              {otherMembers.map((member) => (
                <Reveal key={member.id} delayMs={140}>
                  <article className="flex flex-col gap-2 rounded-2xl border border-[#2f2620] bg-[#101218] px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#fb923c] uppercase">
                        {member.role}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#f4f1ec]">
                        {member.name}
                      </h3>
                    </div>
                    <p className="max-w-lg text-sm leading-relaxed text-[#a6abb9]">
                      {member.message}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#3a2a1e]/90 bg-gradient-to-br from-[#161210] via-[#101218] to-[#0c0e13] px-6 py-10 shadow-[0_26px_70px_-28px_rgba(249,115,22,0.28)] sm:px-10 sm:py-14 lg:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#d9823c]/10 blur-[100px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#f97316]/12 blur-[100px]"
              />

              {/* Subtle top bronze hairline accent */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#f97316]/75 to-transparent"
              />

              <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                {/* Left Column: Intro, Direct Channels & Social Links */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#fb923c] uppercase sm:text-xs">
                      Rajbari, Bangladesh · @the_maestro_pk
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-extrabold text-[#f4f1ec] sm:text-5xl">
                      Let’s{' '}
                      <span className="bg-gradient-to-r from-[#fb923c] to-[#d9823c] bg-clip-text text-transparent">
                        connect
                      </span>
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#a6abb9] sm:text-base">
                      Reach out for robotics collaborations, workshops, cultural events,
                      competitions, or simply to say hello. Send a direct message using the
                      form or connect on social media.
                    </p>

                    <div className="mt-7 space-y-3.5">
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="group flex items-center gap-3 text-sm font-semibold text-[#f4f1ec] transition-colors duration-150 hover:text-[#fb923c]"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#4a3220] bg-[#1a140f] text-[#fb923c] transition-colors group-hover:border-[#f97316]">
                          <Mail className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-medium tracking-wider text-[#9ca2b2] uppercase">
                            Email
                          </span>
                          <span className="block break-all">{CONTACT_INFO.email}</span>
                        </span>
                      </a>

                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="group flex items-center gap-3 text-sm font-semibold text-[#f4f1ec] transition-colors duration-150 hover:text-[#fb923c]"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#4a3220] bg-[#1a140f] text-[#fb923c] transition-colors group-hover:border-[#f97316]">
                          <Phone className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[11px] font-medium tracking-wider text-[#9ca2b2] uppercase">
                            Phone
                          </span>
                          <span className="tabular-nums block">{CONTACT_INFO.phone}</span>
                        </span>
                      </a>
                    </div>
                  </div>

                  {/* Social Profile Links */}
                  <div className="mt-8 border-t border-[#261f1a] pt-6">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#d9a87e] uppercase">
                      Social Profiles
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      {SOCIAL_LINKS.map((link) => (
                        <a
                          key={link.name}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#3a2c22] bg-[#131215] px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-[#f4f1ec] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#1a140f] hover:text-[#fb923c]"
                        >
                          {link.name}
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#fb923c]" />
                        </a>
                      ))}

                      <button
                        type="button"
                        onClick={handleCopyUrl}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#2a2f3d] bg-[#0f1116] px-4 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap text-[#b4b9c7] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d9823c]/70 hover:text-[#f4f1ec]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#fb923c]" />
                            Link Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Link
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive Message Form */}
                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl border border-[#38291d] bg-[#0b0d12]/90 p-5 sm:p-7">
                    <a
                      ref={mailtoRef}
                      href={submittedData?.mailtoHref ?? `mailto:${CONTACT_INFO.email}`}
                      className="sr-only"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      Open mail client
                    </a>

                    {!submittedData ? (
                      <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <h3 className="font-display text-lg font-bold text-[#f4f1ec] sm:text-xl">
                            Send a Message
                          </h3>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#d9a87e]">
                            <Send className="h-3 w-3 text-[#fb923c]" />
                            Direct to inbox
                          </span>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="mb-1.5 block text-xs font-medium text-[#c2c7d4]"
                            >
                              Your Name
                            </label>
                            <input
                              id="contact-name"
                              name="name"
                              type="text"
                              autoComplete="name"
                              required
                              value={name}
                              onChange={(e) => {
                                setName(e.target.value);
                                if (formError) setFormError(null);
                              }}
                              placeholder="Your name"
                              className="w-full rounded-xl border border-[#2d251f] bg-[#12141b] px-4 py-3 text-sm text-[#f4f1ec] placeholder-[#6b7280] transition-colors outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/25"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="mb-1.5 block text-xs font-medium text-[#c2c7d4]"
                            >
                              Email
                            </label>
                            <input
                              id="contact-email"
                              name="email"
                              type="email"
                              autoComplete="email"
                              required
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (formError) setFormError(null);
                              }}
                              placeholder="you@example.com"
                              className="w-full rounded-xl border border-[#2d251f] bg-[#12141b] px-4 py-3 text-sm text-[#f4f1ec] placeholder-[#6b7280] transition-colors outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/25"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="mb-1.5 block text-xs font-medium text-[#c2c7d4]"
                          >
                            Subject
                          </label>
                          <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Collaboration, competition, event, or hello"
                            className="w-full rounded-xl border border-[#2d251f] bg-[#12141b] px-4 py-3 text-sm text-[#f4f1ec] placeholder-[#6b7280] transition-colors outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/25"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-message"
                            className="mb-1.5 block text-xs font-medium text-[#c2c7d4]"
                          >
                            Message
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={4}
                            required
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              if (formError) setFormError(null);
                            }}
                            placeholder="Write your message here..."
                            className="w-full resize-y rounded-xl border border-[#2d251f] bg-[#12141b] px-4 py-3 text-sm leading-relaxed text-[#f4f1ec] placeholder-[#6b7280] transition-colors outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/25"
                          />
                        </div>

                        {formError && (
                          <p
                            role="alert"
                            className="rounded-lg border border-[#f97316]/40 bg-[#f97316]/10 px-3.5 py-2 text-xs font-medium text-[#fdba74]"
                          >
                            {formError}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <button
                            type="submit"
                            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#f97316] px-7 py-3 text-sm font-bold text-[#140b05] shadow-[0_10px_28px_-10px_rgba(249,115,22,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fb923c]"
                          >
                            Send Message
                            <ArrowRight className="h-4 w-4" />
                          </button>

                          <span className="text-[11px] text-[#8d94a6]">
                            Opens your email app with message ready
                          </span>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-5 py-2">
                        <div className="flex items-start gap-3">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#f97316]/45 bg-[#f97316]/15 text-[#fb923c]">
                            <CheckCircle2 className="h-5 w-5" />
                          </span>
                          <div>
                            <h3 className="font-display text-xl font-bold text-[#f4f1ec]">
                              Message ready to send
                            </h3>
                            <p className="mt-1 text-sm text-[#a6abb9]">
                              Thanks,{' '}
                              <span className="font-semibold text-[#f4f1ec]">
                                {submittedData.name}
                              </span>
                              . Your draft is prepared for{' '}
                              <span className="font-medium text-[#fb923c]">
                                {CONTACT_INFO.email}
                              </span>
                              .
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl border border-[#2d251f] bg-[#12141b] p-4 text-xs leading-relaxed text-[#c2c7d4]">
                          <p className="font-semibold text-[#f4f1ec]">
                            Subject: {submittedData.subject}
                          </p>
                          <p className="mt-1 text-[#9ca2b2]">From: {submittedData.email}</p>
                          <p className="mt-2.5 whitespace-pre-line border-t border-[#261f1a] pt-2.5 text-[#c9cedb]">
                            {submittedData.message}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <a
                            href={submittedData.mailtoHref}
                            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f97316] px-6 py-2.5 text-sm font-bold text-[#140b05] shadow-[0_10px_28px_-10px_rgba(249,115,22,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#fb923c]"
                          >
                            <Mail className="h-4 w-4" />
                            Open Email App
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopyMessage(submittedData.plainText)}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#3a2c22] bg-[#13151d] px-5 py-2.5 text-sm font-semibold text-[#f4f1ec] transition-colors hover:border-[#f97316] hover:text-[#fb923c]"
                          >
                            {copiedMsg ? (
                              <>
                                <Check className="h-4 w-4 text-[#fb923c]" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" />
                                Copy Message
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={handleResetForm}
                            className="cursor-pointer px-2 py-1 text-xs font-semibold text-[#d9a87e] underline-offset-4 transition-colors hover:text-[#fb923c] hover:underline"
                          >
                            Send another
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1c202c] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-8">
            {/* Top block: Name, tagline, and circular icon buttons */}
            <div>
              <a
                href="#home"
                className="font-display inline-flex items-baseline text-2xl font-extrabold tracking-tight text-[#f4f1ec] transition-opacity hover:opacity-85 sm:text-3xl"
              >
                Parthib<span className="text-[#f97316]">.</span>
              </a>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#a6abb9]">
                Robotics · Music · Writing · Debate
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {[
                  {
                    label: 'Email Parthib Biswas',
                    href: `mailto:${CONTACT_INFO.email}`,
                    external: false,
                    icon: Mail,
                  },
                  {
                    label: 'Call Parthib Biswas',
                    href: `tel:${CONTACT_INFO.phone}`,
                    external: false,
                    icon: Phone,
                  },
                  {
                    label: 'Send a message',
                    href: '#contact',
                    external: false,
                    icon: MessageCircle,
                  },
                  ...SOCIAL_LINKS.map((link) => ({
                    label: link.name,
                    href: link.href,
                    external: true,
                    icon:
                      link.name === 'LinkedIn'
                        ? Linkedin
                        : link.name === 'Facebook'
                          ? Facebook
                          : Instagram,
                  })),
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2f2620] bg-[#121114] text-[#f4f1ec] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#f97316] hover:text-[#fb923c]"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Middle block: Live Bangladesh time & tech note */}
            <div className="flex flex-col gap-3 border-y border-dashed border-[#2c2520] py-6 text-xs text-[#9ca2b2] sm:flex-row sm:items-center sm:justify-between sm:text-sm">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-2 font-medium text-[#d4d8e3]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_rgba(34,197,94,0.85)]"
                  />
                  <span className="tabular-nums font-mono tracking-tight">
                    Dhaka {dhakaTime || '--:--:--'} GMT+6
                  </span>
                </p>
                <p className="text-xs text-[#8d94a6]">
                  Built with React · TypeScript · Tailwind CSS · Vite
                </p>
              </div>
              <p className="text-xs text-[#8d94a6] sm:text-right">
                Updated January 2027 · Rajbari, Bangladesh
              </p>
            </div>

            {/* Bottom block: Copyright & credit */}
            <div className="flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between sm:text-sm">
              <p className="tabular-nums text-[#a6abb9]">© 2027 Parthib Biswas. All rights reserved.</p>
              <a
                href={SOCIAL_LINKS[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#fb923c] transition-colors hover:text-[#fdba74]"
              >
                Designed &amp; developed by Parthib Biswas
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
