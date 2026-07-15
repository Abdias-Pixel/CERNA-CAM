'use client';

import { PageHero, Eyebrow } from '@/components/Bits';
import ContactForm from '@/components/ContactForm';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();
  const c = t.contact;

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} text={c.lede} />

      <section className="mission">
        <div className="wrap mission-grid">
          <div>
            <div className="mission-num">→</div>
            <Eyebrow>{c.coordsEyebrow}</Eyebrow>
            <ul className="mission-list" style={{ marginTop: 12 }}>
              <li>
                <span className="tag">{c.email}</span>
                <div><h4>contact@cerna-cameroun.org</h4></div>
              </li>
              <li>
                <span className="tag">{c.location}</span>
                <div><h4>{c.locationValue}</h4></div>
              </li>
              <li>
                <span className="tag">{c.network}</span>
                <div><h4>{c.networkValue}</h4></div>
              </li>
            </ul>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
