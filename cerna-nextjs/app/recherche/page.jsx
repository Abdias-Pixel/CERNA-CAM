'use client';

import { PageHero, Eyebrow, CtaBand } from '@/components/Bits';
import { useLanguage } from '@/context/LanguageContext';

export default function RecherchePage() {
  const { t } = useLanguage();
  const r = t.research;

  return (
    <>
      <PageHero eyebrow={r.eyebrow} title={r.title} text={r.lede} />

      <section>
        <div className="wrap">
          <div className="areas-grid">
            {r.areas.map((a) => (
              <div className="area-card" key={a.title}>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>{r.methodEyebrow}</Eyebrow>
            <h2>{r.methodTitle}</h2>
          </div>
          <ul className="mission-list" style={{ maxWidth: 760 }}>
            {r.methods.map((m) => (
              <li key={m.tag}>
                <span className="tag">{m.tag}</span>
                <div>
                  <h4>{m.title}</h4>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={r.ctaTitle} text={r.ctaText} ctaLabel={r.ctaLabel} ctaHref="/contact" />
    </>
  );
}
