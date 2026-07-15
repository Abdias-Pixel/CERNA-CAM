'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export function Eyebrow({ children, center = false }) {
  return <div className={`eyebrow${center ? ' center' : ''}`}>{children}</div>;
}

export function CtaBand({
  eyebrow,
  title,
  text,
  ctaLabel,
  ctaHref = '/adhesion',
}) {
  const { t } = useLanguage();
  return (
    <section className="cta">
      <div className="wrap">
        <Eyebrow center>{eyebrow || t.ctaBandDefault}</Eyebrow>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link href={ctaHref} className="btn btn-gold">
          {ctaLabel || t.home.ctaJoin}
        </Link>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
