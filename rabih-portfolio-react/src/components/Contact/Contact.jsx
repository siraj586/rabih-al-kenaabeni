import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ensureGsap } from '../../lib/gsapSetup';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SOCIAL } from '../../data/site';
import { useLanguage } from '../../contexts/LanguageContext';
import { linkProps } from '../../lib/links';
import SocialIcon from '../SocialIcon';

ensureGsap();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const scope = useRef(null);
  const prefersReduced = usePrefersReducedMotion();
  const { dir, t } = useLanguage();

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', key: '' });
  const [submitting, setSubmitting] = useState(false);

  useGSAP(() => {
    if (prefersReduced) return;
    const section = scope.current;

    gsap.from(section.querySelector('.contact-form-card'), {
      x: dir === 'rtl' ? 60 : -60, opacity: 0, duration: 0.9, ease: 'power3.out',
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
  }, { scope, dependencies: [prefersReduced, dir] });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim() || form.name.trim().length < 2) {
      return 'contact.errName';
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      return 'contact.errEmail';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      return 'contact.errMessage';
    }
    return null;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setStatus({ type: 'error', key: err });
      return;
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    if (!endpoint) {
      // Developer note: set VITE_FORM_ENDPOINT in .env to enable submissions.
      setStatus({ type: 'error', key: 'contact.notConfigured' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', key: '' });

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
      setStatus({ type: 'success', key: 'contact.success' });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ type: 'error', key: 'contact.failed' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section" ref={scope}>
      <div className="container">
        <h2 className="section-title">{t('contact.title')}</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          {t('contact.subtitle')}
        </p>

        <div className="contact-grid">
          <div className="contact-form-card">
            <form onSubmit={onSubmit} noValidate>
              <input
                type="text"
                name="name"
                placeholder={t('contact.name')}
                aria-label={t('contact.name')}
                value={form.name}
                onChange={onChange}
                autoComplete="name"
                maxLength={100}
                required
              />
              <input
                type="email"
                name="email"
                placeholder={t('contact.email')}
                aria-label={t('contact.email')}
                value={form.email}
                onChange={onChange}
                autoComplete="email"
                maxLength={200}
                required
              />
              <textarea
                name="message"
                rows={4}
                placeholder={t('contact.message')}
                aria-label={t('contact.messageAria')}
                value={form.message}
                onChange={onChange}
                maxLength={5000}
                required
              />
              {status.key && (
                <p className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {t(status.key)}
                </p>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? t('contact.sending') : t('contact.send')}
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
                <span className="social-name">{t(`social.${s.key}`)}</span>
                <span className="arrow" aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}