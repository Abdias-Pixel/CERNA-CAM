'use client';

import Link from 'next/link';
import { Eyebrow, CtaBand } from '@/components/Bits';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  const h = t.home;

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Eyebrow>{h.eyebrow}</Eyebrow>
            <h1>
              {h.titleA}<em>{h.titleEm}</em>{h.titleB}
            </h1>
            <p>{h.lede}</p>
            <div className="hero-ctas">
              <Link href="/adhesion" className="btn btn-gold">
                {h.ctaJoin}
              </Link>
              <Link href="/recherche" className="btn btn-outline">
                {h.ctaExplore}
              </Link>
            </div>
            <div className="hero-stats">
              {h.stats.map((s) => (
                <div key={s.lbl}>
                  <span className="num">{s.num}</span>
                  <span className="lbl">{s.lbl}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <svg viewBox="0 0 420 440" fill="none">
              <circle cx="210" cy="220" r="4" className="node" style={{ animationDelay: '.2s' }} fill="#F0A93A" />
              <circle cx="140" cy="150" r="4" className="node" style={{ animationDelay: '.4s' }} fill="#1E8449" />
              <circle cx="270" cy="120" r="4" className="node" style={{ animationDelay: '.6s' }} fill="#1E8449" />
              <circle cx="90" cy="260" r="4" className="node" style={{ animationDelay: '.8s' }} fill="#0B2545" />
              <circle cx="330" cy="300" r="4" className="node" style={{ animationDelay: '1s' }} fill="#0B2545" />
              <path
                d="M140,150 L210,220 L270,120 M210,220 L90,260 M210,220 L330,300"
                stroke="#0B2545"
                strokeOpacity="0.25"
                strokeWidth="1.4"
              />
              <path
                className="pulse-path"
                d="M20,340 L110,340 L130,300 L150,380 L170,320 L190,340 L400,340"
                stroke="#F0A93A"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g className="node" style={{ animationDelay: '1.4s' }}>
                <path
                  d="M330,360 C310,380 310,400 330,420 M330,360 C350,380 350,400 330,420"
                  stroke="#1E8449"
                  strokeWidth="2"
                  fill="none"
                />
                <line x1="316" y1="368" x2="344" y2="368" stroke="#1E8449" strokeWidth="1.4" />
                <line x1="313" y1="390" x2="347" y2="390" stroke="#1E8449" strokeWidth="1.4" />
                <line x1="316" y1="412" x2="344" y2="412" stroke="#1E8449" strokeWidth="1.4" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="strip-inner">
          {[...Array(2)].map((_, i) => (
            <span key={i} style={{ display: 'contents' }}>
              {h.strip.map((s) => (
                <span key={s}>{s} <span className="sep">·</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <section className="mission">
        <div className="wrap mission-grid">
          <div>
            <div className="mission-num">01</div>
            <Eyebrow>{h.missionEyebrow}</Eyebrow>
          </div>
          <div className="mission-text">
            <p className="lede">{h.missionQuote}</p>
            <ul className="mission-list">
              {h.missionList.map((m) => (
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
            <Eyebrow>{h.areasEyebrow}</Eyebrow>
            <h2>{h.areasTitle}</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="areas-grid">
            {h.areas.map((a) => (
              <div className="area-card" key={a.title}>
                <h4>{a.title}</h4>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/recherche" className="btn btn-outline">
              {h.areasMore}
            </Link>
          </div>
        </div>
      </section>

      <section className="pubs">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>{h.pubsEyebrow}</Eyebrow>
            <h2>{h.pubsTitle}</h2>
          </div>
          <div className="pub-list">
            <Link href="/publications" className="pub-row">
              <span className="yr">2026</span>
              <div>
                <h4>{h.pub1.title}</h4>
                <div className="meta">{h.pub1.meta}</div>
              </div>
              <span className="arrow">→</span>
            </Link>
            <Link href="/publications" className="pub-row">
              <span className="yr">2025</span>
              <div>
                <h4>{h.pub2.title}</h4>
                <div className="meta">{h.pub2.meta}</div>
              </div>
              <span className="arrow">→</span>
            </Link>
          </div>
          <div style={{ marginTop: 32 }}>
            <Link href="/publications" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
              {h.pubsMore}
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap partners-intro">
          <div className="section-head">
            <Eyebrow>{h.partnersEyebrow}</Eyebrow>
            <h2>{h.partnersTitle}</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="partners-row">
            {h.partners.map((p) => (
              <div className="partner-cell" key={p}>{p}</div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={h.ctaTitle} text={h.ctaText} />
    </>
  );
}
