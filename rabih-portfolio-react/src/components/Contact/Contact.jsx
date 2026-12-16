import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE, SOCIAL } from '../../data/site';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';

ensureGsap();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useGSAP(() => {
    if (prefersReduced) return;
    const section = scope.current;

    gsap.from(section.querySelector('.contact-form-card'), {
      x: -60, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: {
        trigger: section, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });

    gsap.from(section.querySelectorAll('.social-link'), {
      y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: {
        trigger: section, start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    });
  }, { scope, dependencies: [prefersReduced] });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim() || form.name.trim().length < 2) {
      return 'Please enter your name.';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      return 'Please enter a message (at least 10 characters).';
    }
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus({ type: 'error', message: err });
      return;
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    if (!endpoint) {
      setStatus({
        type: 'error',
        message: 'Contact form is not configured. Set VITE_FORM_ENDPOINT in your environment to enable submissions.'
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim().slice(0, 100),
          email: form.email.trim().slice(0, 200),
          message: form.message.trim().slice(0, 5000)
        })
      });

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus({ type: 'success', message: 'Thanks! Your message has been sent.' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again in a moment.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section" ref={scope}>
      <div className="container">
        <h2 className="section-title">Contact us</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          Follow us or send us an email
        </p>

        <div className="contact-grid">
          <div className="contact-form-card">
            <form onSubmit={onSubmit} noValidate>
              <input
                type="text"
                name="name"
                placeholder="Name"
                aria-label="Name"
                value={form.name}
                onChange={onChange}
                autoComplete="name"
                maxLength={100}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                aria-label="Email"
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                maxLength={200}
                required
              />
              <textarea
                name="message"
                rows={4}
                placeholder="Your message"
                aria-label="Message"
                value={form.message}
                onChange={onChange}
                maxLength={5000}
                required
              />
              {status.message && (
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.message}
                </p>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Sending…' : 'Send'}
              </button>
            </form>
          </div>

          <div className="social-list">
            {SOCIAL.map((s) => (
              <a
                key={s.key}
                className="social-link"
                {...linkProps(s.href)}
              >
                <span className="social-icon-box" aria-hidden="true">
                  <SocialIcon name={s.key} />
                </span>
                <span className="social-name">{s.label}</span>
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}