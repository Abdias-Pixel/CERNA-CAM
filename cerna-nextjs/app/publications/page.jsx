'use client';

import { PageHero } from '@/components/Bits';
import PublicationsList from '@/components/PublicationsList';
import { useLanguage } from '@/context/LanguageContext';

export default function PublicationsPage() {
  const { t } = useLanguage();
  const p = t.publications;

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} text={p.lede} />
      <section className="pubs" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <PublicationsList />
        </div>
      </section>
    </>
  );
}
