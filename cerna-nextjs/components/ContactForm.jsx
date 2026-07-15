'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactForm() {
  const { t } = useLanguage();
  const f = t.contactForm;

  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' });

  function update(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur');
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || f.errorGeneric);
    }
  }

  if (status === 'sent') {
    return (
      <div className="join-card">
        <h3>{f.successTitle}</h3>
        <p>{f.successText(values.email)}</p>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="c-name">{f.name}</label>
          <input id="c-name" required value={values.name} onChange={update('name')} placeholder={f.namePlaceholder} />
        </div>
        <div className="form-row">
          <label htmlFor="c-email">{f.email}</label>
          <input id="c-email" type="email" required value={values.email} onChange={update('email')} placeholder="vous@exemple.com" />
        </div>
      </div>
      <div className="form-row">
        <label htmlFor="c-subject">{f.subject}</label>
        <input id="c-subject" value={values.subject} onChange={update('subject')} placeholder={f.subjectPlaceholder} />
      </div>
      <div className="form-row">
        <label htmlFor="c-message">{f.message}</label>
        <textarea id="c-message" rows={5} required value={values.message} onChange={update('message')} placeholder={f.messagePlaceholder} />
      </div>

      {status === 'error' && (
        <p style={{ color: '#B3261E', fontSize: 13 }}>{errorMsg}</p>
      )}

      <button type="submit" className="btn btn-gold btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? f.sending : f.submit}
      </button>
    </form>
  );
}
