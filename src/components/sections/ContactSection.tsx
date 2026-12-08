import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profileConfig } from '@/data/profile';
import { SectionHeading } from '@/components/common/SectionHeading';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(3, 'Please enter a subject (at least 3 characters).'),
  message: z.string().trim().min(10, 'Please enter a message (at least 10 characters).'),
  // Honeypot field for basic spam protection
  companyWebsite: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [mailtoHref, setMailtoHref] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      companyWebsite: '',
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    if (data.companyWebsite && data.companyWebsite.length > 0) {
      setSubmitStatus('error');
      return;
    }

    const subjectEncoded = encodeURIComponent(`[Portfolio] ${data.subject}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    const mailto = `mailto:${profileConfig.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;

    setMailtoHref(mailto);
    setSubmitStatus('success');
    window.location.href = mailto;
    reset();
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-container">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          description="Open to backend engineering roles, remote opportunities, and relocation. Reach out directly via email or use the validated contact form."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="glass-card p-6 sm:p-8 lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {profileConfig.availability}
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${profileConfig.email}`}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-navy-950/70 dark:hover:border-indigo-500/40"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">
                    {profileConfig.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-navy-950/70">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-300">
                    {profileConfig.phone.isConfigured
                      ? profileConfig.phone.value
                      : profileConfig.phone.placeholderText}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-navy-950/70">
                <Linkedin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </p>
                  {profileConfig.linkedin.isConfigured ? (
                    <a
                      href={profileConfig.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
                    >
                      {profileConfig.linkedin.url}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                      {profileConfig.linkedin.placeholderText}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-navy-950/70">
                <Github className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    GitHub
                  </p>
                  {profileConfig.github.isConfigured ? (
                    <a
                      href={profileConfig.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-300"
                    >
                      {profileConfig.github.url}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                      {profileConfig.github.placeholderText}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-navy-950/70">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-purple-600 dark:text-purple-400" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-sm text-slate-700 dark:text-slate-200">
                    {profileConfig.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Mailto Fallback) */}
          <div className="glass-card p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
              Validated client-side with Zod. Submitting opens your default email client
              addressed to{' '}
              <span className="text-slate-900 dark:text-slate-200">
                {profileConfig.email}
              </span>
              .
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="companyWebsite">Company Website</label>
                <input
                  id="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('companyWebsite')}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    {...register('name')}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-white dark:placeholder-slate-500"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    {...register('email')}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-white dark:placeholder-slate-500"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Backend Engineering Opportunity"
                  aria-invalid={Boolean(errors.subject)}
                  {...register('subject')}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-white dark:placeholder-slate-500"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Share details about the role, project, or inquiry..."
                  aria-invalid={Boolean(errors.message)}
                  {...register('message')}
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700/80 dark:bg-navy-950/80 dark:text-white dark:placeholder-slate-500"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitStatus === 'success' && (
                <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="font-medium">Email draft prepared</p>
                    <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-200/80">
                      Your email client should open automatically. If it did not,{' '}
                      <a href={mailtoHref} className="underline hover:text-emerald-950 dark:hover:text-white">
                        click here to open your mail app
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-50 p-4 text-sm text-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  <p>Unable to prepare message. Please email {profileConfig.email} directly.</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Open Email Draft
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
