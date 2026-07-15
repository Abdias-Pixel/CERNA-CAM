'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function MembershipForm() {
  const { t } = useLanguage();
  const f = t.membershipForm;

  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');
  const [values, setValues] = useState({
    name: '',
    email: '',
    affiliation: '',
    status: f.statuses[0],
    interest: '',
  });

  function update(field) {
    return (e) => setValues((v) => ({ ...v, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/adhesion', {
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
      <div className="join-card" style={{ marginTop: 24 }}>
        <h3>{f.successTitle}</h3>
        <p>{f.successText(values.name, values.email)}</p>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit} style={{ marginTop: 24 }}>
      <div className="form-two">
        <div className="form-row">
          <label htmlFor="name">{f.name}</label>
          <input id="name" required value={values.name} onChange={update('name')} placeholder={f.namePlaceholder} />
        </div>
        <div className="form-row">
          <label htmlFor="email">{f.email}</label>
          <input id="email" type="email" required value={values.email} onChange={update('email')} placeholder="vous@exemple.com" />
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="affiliation">{f.affiliation}</label>
        <input id="affiliation" value={values.affiliation} onChange={update('affiliation')} placeholder={f.affiliationPlaceholder} />
      </div>

      <div className="form-row">
        <label htmlFor="status">{f.status}</label>
        <select id="status" value={values.status} onChange={update('status')}>
          {f.statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="interest">{f.interest}</label>
        <textarea id="interest" rows={4} value={values.interest} onChange={update('interest')} placeholder={f.interestPlaceholder} />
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
