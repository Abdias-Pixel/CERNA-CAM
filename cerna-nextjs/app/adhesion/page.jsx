'use client';

import { PageHero, Eyebrow } from '@/components/Bits';
import MembershipForm from '@/components/MembershipForm';
import { useLanguage } from '@/context/LanguageContext';

export default function AdhesionPage() {
  const { t } = useLanguage();
  const m = t.membership;

  return (
    <>
      <PageHero eyebrow={m.eyebrow} title={m.title} text={m.lede} />

      <section>
        <div className="wrap join-grid">
          <div>
            <Eyebrow>{m.whyEyebrow}</Eyebrow>
            <div className="benefits" style={{ marginTop: 24 }}>
              {m.benefits.map((b, i) => (
                <div className="benefit" key={b.title}>
                  <span className="idx">{i + 1}</span>
                  <div>
                    <h4>{b.title}</h4>
                    <p>{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="join-card">
            <h3>{m.tiersTitle}</h3>
            <div className="join-tiers">
              {m.tiers.map((tier) => (
                <div className="join-tier" key={tier.name}>
                  <span>{tier.name}</span>
                  <b>{tier.price}</b>
                </div>
              ))}
            </div>
            <p>{m.tiersNote}</p>
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="wrap" style={{ maxWidth: 640 }}>
          <div className="section-head">
            <Eyebrow>{m.formEyebrow}</Eyebrow>
            <h2>{m.formTitle}</h2>
          </div>
          <MembershipForm />
        </div>
      </section>
    </>
  );
}
