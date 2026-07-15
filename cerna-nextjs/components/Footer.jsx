'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="logo-mark">
              <span className="dot" />CERNA
            </div>
            <p>{t.footer.tagline}</p>
          </div>
          <div className="foot-col">
            <h5>{t.footer.network}</h5>
            <Link href="/a-propos">{t.nav.about}</Link>
            <Link href="/recherche">{t.nav.research}</Link>
            <Link href="/adhesion">{t.nav.membership}</Link>
          </div>
          <div className="foot-col">
            <h5>{t.footer.resources}</h5>
            <Link href="/publications">{t.nav.publications}</Link>
            <Link href="/partenaires">{t.nav.partners}</Link>
            <Link href="/contact">{t.footer.news}</Link>
          </div>
          <div className="foot-col">
            <h5>{t.footer.contact}</h5>
            <a href="mailto:contact@cerna-cameroun.org">contact@cerna-cameroun.org</a>
            <a href="#">LinkedIn</a>
            <span style={{ display: 'block', fontSize: 14, color: 'var(--slate)' }}>
              {t.footer.location}
            </span>
          </div>
        </div>
        <div className="foot-bottom">
          <span>{t.footer.rights}</span>
          <span>{t.footer.motto}</span>
        </div>
      </div>
    </footer>
  );
}
