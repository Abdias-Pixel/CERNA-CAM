'use client';

import { PageHero, Eyebrow, CtaBand } from '@/components/Bits';
import { useLanguage } from '@/context/LanguageContext';

export default function AProposPage() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} text={a.lede} />

      <section className="mission">
        <div className="wrap mission-grid">
          <div>
            <div className="mission-num">01</div>
            <Eyebrow>{a.missionEyebrow}</Eyebrow>
          </div>
          <div className="mission-text">
            <p className="lede">{a.missionQuote}</p>
            <ul className="mission-list">
              {a.missionList.map((m) => (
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
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>{a.orgEyebrow}</Eyebrow>
            <h2>{a.orgTitle}</h2>
            <p>{a.orgLede}</p>
          </div>
          <div className="team-grid">
            {a.team.map((tm) => (
              <div className="team-card" key={tm.name}>
                <div className="avatar" />
                <h4>{tm.name}</h4>
                <div className="role">{tm.role}</div>
                <p>{tm.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>{a.historyEyebrow}</Eyebrow>
            <h2>{a.historyTitle}</h2>
          </div>
          <ul className="mission-list" style={{ maxWidth: 720 }}>
            {a.history.map((hh) => (
              <li key={hh.tag}>
                <span className="tag">{hh.tag}</span>
                <div>
                  <h4>{hh.title}</h4>
                  <p>{hh.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={a.ctaTitle} text={a.ctaText} />
    </>
  );
}
