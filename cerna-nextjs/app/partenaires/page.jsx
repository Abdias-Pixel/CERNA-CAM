'use client';

import { PageHero, Eyebrow, CtaBand } from '@/components/Bits';
import { useLanguage } from '@/context/LanguageContext';

export default function PartenairesPage() {
  const { t } = useLanguage();
  const p = t.partners;

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.lede} />

      <section>
        <div className="wrap">
          <div className="partners-row">
            {p.list.map((name) => (
              <div className="partner-cell" key={name}>{name}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>{p.typesEyebrow}</Eyebrow>
            <h2>{p.typesTitle}</h2>
          </div>
          <ul className="mission-list" style={{ maxWidth: 760 }}>
            {p.tiers.map((tier) => (
              <li key={tier.tag}>
                <span className="tag">{tier.tag}</span>
                <div>
                  <h4>{tier.title}</h4>
                  <p>{tier.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={p.ctaTitle} text={p.ctaText} ctaLabel={p.ctaLabel} ctaHref="/contact" />
    </>
  );
}
