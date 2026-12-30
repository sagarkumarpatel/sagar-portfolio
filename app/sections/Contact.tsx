'use client';

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiInstagram,
  FiUser,
  FiMessageSquare,
  FiArrowUpRight,
} from 'react-icons/fi';
import { personalInfo } from '@/app/lib/data';
import { EMAILJS_CONFIG } from '@/app/lib/emailjs';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');
    setErrorMessage('');

    if (!formData.user_name || !formData.user_email || !formData.message) {
      setFormStatus('error');
      setErrorMessage('Please fill in all required fields');
      setTimeout(() => setFormStatus('idle'), 3000);
      return;
    }

    if (!EMAILJS_CONFIG.SERVICE_ID || EMAILJS_CONFIG.SERVICE_ID === 'YOUR_SERVICE_ID') {
      setFormStatus('error');
      setErrorMessage(
        'Email service not configured. Please email me directly at ' + personalInfo.email
      );
      setTimeout(() => setFormStatus('idle'), 4000);
      return;
    }

    try {
      const result = await emailjs.sendForm(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        formRef.current!,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      if (result.text === 'OK') {
        setFormStatus('success');
        setFormData({ user_name: '', user_email: '', subject: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      setFormStatus('error');
      setErrorMessage(
        'Failed to send message. Please email me directly at ' + personalInfo.email
      );
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  const contactMethods = [
    { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FiGithub, label: 'GitHub', value: 'github.com/sagarkumarpatel', href: personalInfo.github },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/sagar-patel', href: personalInfo.linkedin },
    { icon: FiInstagram, label: 'Instagram', value: '@sagar1_xx', href: personalInfo.instagram },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <div className="space-y-2">
        <h2 id="contact-heading" className="font-display text-2xl text-[var(--ink)]">
          Contact
        </h2>
        <p className="max-w-[62ch] text-base text-[var(--ink-muted)]">
          Open to internships, full-time roles, and interesting engineering collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 xl:gap-4">
        {/* Left Inverse Editorial Card */}
        <div className="tile-inverse flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="space-y-4">
            <span className="inline-block rounded-full border border-[var(--inverse-muted)]/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
              Get in touch
            </span>
            <h3 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] text-[var(--inverse-ink)]">
              Let us build something solid.
            </h3>
            <p className="text-sm leading-relaxed text-[var(--inverse-muted)]">
              I&apos;m currently available for internships and full-time opportunities.
              Feel free to reach out if you&apos;d like to discuss a project or just say hi.
            </p>
          </div>

          <div className="space-y-2.5">
            {contactMethods.map((method) => (
              <a
                key={method.label}
                href={method.href}
                target={method.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={method.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="group flex items-center justify-between gap-3 rounded-[var(--radius-media)] border border-[var(--inverse-muted)]/30 p-3 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <method.icon className="shrink-0 text-[var(--accent)]" size={16} />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--inverse-muted)]">
                      {method.label}
                    </div>
                    <div className="truncate text-sm font-medium text-[var(--inverse-ink)]">
                      {method.value}
                    </div>
                  </div>
                </div>
                <FiArrowUpRight
                  className="shrink-0 text-[var(--inverse-muted)] group-hover:text-[var(--accent)]"
                  size={15}
                />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--inverse-muted)]/25 pt-4 font-mono text-xs text-[var(--inverse-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="text-[var(--accent)]" size={13} />
              {personalInfo.location}
            </span>
            <span>Replies within 24–48h</span>
          </div>
        </div>

        {/* Right Contact Form Card */}
        <form ref={formRef} onSubmit={sendEmail} className="tile flex flex-col gap-5 lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[var(--line-soft)] pb-3">
            <h3 className="font-mono text-sm font-medium text-[var(--ink)]">Send a message</h3>
            <span className="font-mono text-xs text-[var(--ink-muted)]">* required</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-xs text-[var(--ink-muted)]">
                Your Name *
              </label>
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" size={15} />
                <input
                  type="text"
                  name="user_name"
                  value={formData.user_name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] py-2.5 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-[var(--ink-muted)]">
                Email Address *
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" size={15} />
                <input
                  type="email"
                  name="user_email"
                  value={formData.user_email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] py-2.5 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-[var(--ink-muted)]">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project Inquiry / Job Opportunity"
              className="w-full rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
          </div>

          <div className="flex-1">
            <label className="mb-1.5 block font-mono text-xs text-[var(--ink-muted)]">
              Message *
            </label>
            <div className="relative">
              <FiMessageSquare className="absolute left-3 top-3 text-[var(--ink-muted)]" size={15} />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="w-full resize-none rounded-[var(--radius-media)] border-[1.5px] border-[var(--line)] bg-[var(--tile-sunk)] py-2.5 pl-9 pr-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={formStatus === 'loading'}
            className="btn-brutal btn-brutal-accent w-full py-3 font-mono text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {formStatus === 'loading' ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--on-accent)] border-t-transparent" />
                Sending…
              </>
            ) : formStatus === 'success' ? (
              <>
                <FiCheckCircle size={16} />
                Message Sent!
              </>
            ) : formStatus === 'error' ? (
              <>
                <FiAlertCircle size={16} />
                Failed to Send
              </>
            ) : (
              <>
                <FiSend size={15} />
                Send Message
              </>
            )}
          </button>

          {formStatus === 'success' && (
            <p className="text-center font-mono text-xs text-emerald-600 dark:text-emerald-400">
              Thanks for reaching out! I&apos;ll get back to you soon.
            </p>
          )}

          {formStatus === 'error' && errorMessage && (
            <p className="text-center font-mono text-xs text-rose-600 dark:text-rose-400">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
