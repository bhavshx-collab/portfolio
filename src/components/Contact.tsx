import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Copy, Check, Loader2, ArrowUpRight, Download } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';
import emailjs from '@emailjs/browser';
import { config } from '../data/config';
import './Contact.css';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (!data.subject.trim() || data.subject.trim().length < 3) errors.subject = 'Subject must be at least 3 characters.';
  if (!data.message.trim() || data.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validateForm({ ...formData, [name]: value });
      setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validateForm(formData);
    setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);
    const newErrors = validateForm(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setStatus('loading');

    const { serviceId, templateId, publicKey } = config.emailjs;
    const isEmailJSConfigured = serviceId && templateId && publicKey;

    if (isEmailJSConfigured) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: config.email,
          },
          publicKey
        );
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTouched({});
      } catch {
        setStatus('error');
      }
    } else {
      const mailto = `mailto:${config.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
        `From: ${formData.name} <${formData.email}>\n\n${formData.message}`
      )}`;
      window.open(mailto);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = config.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section section--bordered contact">
      <div className="container">
        <motion.div
          className="section-index"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease }}
        >
          <span className="section-index__num">06</span>
          <span className="section-index__rule" />
          <span>CONTACT</span>
        </motion.div>

        <motion.h2
          className="contact__headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease }}
        >
          Let's build something <span className="accent-text">meaningful.</span>
        </motion.h2>

        <div className="contact__grid">
          {/* Left: Verified Contact Directory */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease }}
          >
            <p className="contact__subtext">
              Open to thoughtful engineering collaborations, startup conversations, and internship
              opportunities. Reach out directly or send a message using the form.
            </p>

            <div className="contact__directory">
              <div className="contact__row">
                <span className="contact__row-label font-mono">NAME</span>
                <span className="contact__row-value">{config.name}</span>
              </div>

              <div className="contact__row">
                <span className="contact__row-label font-mono">EMAIL</span>
                <div className="contact__email-group">
                  <a href={`mailto:${config.email}`} className="editorial-link contact__email-link">
                    {config.emailDisplay}
                  </a>
                  <button
                    type="button"
                    className="contact__copy-btn font-mono"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="contact__row">
                <span className="contact__row-label font-mono">GITHUB</span>
                <a
                  href={config.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link contact__social-link"
                >
                  <GithubIcon size={14} />
                  <span>github.com/bhavshx-collab</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              <div className="contact__row">
                <span className="contact__row-label font-mono">LINKEDIN</span>
                <a
                  href={config.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link contact__social-link"
                >
                  <LinkedinIcon size={14} />
                  <span>linkedin.com/in/bhavesh-kumar-52b46a301</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Resume Direct Actions */}
            <div className="contact__resume-actions">
              <a
                href={config.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                View Resume
                <ArrowUpRight size={14} />
              </a>
              <a
                href={config.resumeUrl}
                download={config.resumeFileName}
                className="btn btn-primary"
              >
                <Download size={14} />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Right: Editorial Contact Form */}
          <motion.div
            className="contact__form-wrapper"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08, ease }}
          >
            {status === 'success' ? (
              <div className="contact__success">
                <div className="contact__success-icon">
                  <Check size={22} />
                </div>
                <h3>Message ready</h3>
                <p>Thank you for reaching out. I typically respond within 24–48 hours.</p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setStatus('idle')}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__label font-mono" htmlFor="contact-name">
                      NAME *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={`contact__input ${errors.name && touched.name ? 'contact__input--error' : ''}`}
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
                      aria-invalid={!!(errors.name && touched.name)}
                    />
                    {errors.name && touched.name && (
                      <span id="name-error" className="contact__error font-mono" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="contact__field">
                    <label className="contact__label font-mono" htmlFor="contact-email">
                      EMAIL *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`contact__input ${errors.email && touched.email ? 'contact__input--error' : ''}`}
                      placeholder="you@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
                      aria-invalid={!!(errors.email && touched.email)}
                    />
                    {errors.email && touched.email && (
                      <span id="email-error" className="contact__error font-mono" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="contact__field">
                  <label className="contact__label font-mono" htmlFor="contact-subject">
                    SUBJECT *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className={`contact__input ${errors.subject && touched.subject ? 'contact__input--error' : ''}`}
                    placeholder="Project, role, or conversation topic"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-describedby={errors.subject && touched.subject ? 'subject-error' : undefined}
                    aria-invalid={!!(errors.subject && touched.subject)}
                  />
                  {errors.subject && touched.subject && (
                    <span id="subject-error" className="contact__error font-mono" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label className="contact__label font-mono" htmlFor="contact-message">
                    MESSAGE *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    className={`contact__input contact__textarea ${
                      errors.message && touched.message ? 'contact__input--error' : ''
                    }`}
                    placeholder="Tell me about what you're building or looking to collaborate on..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
                    aria-invalid={!!(errors.message && touched.message)}
                  />
                  {errors.message && touched.message && (
                    <span id="message-error" className="contact__error font-mono" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                {status === 'error' && (
                  <div className="contact__form-error" role="alert">
                    Something went wrong. Please email me directly at{' '}
                    <a href={`mailto:${config.email}`}>{config.email}</a>.
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={15} className="contact__spinner" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
