'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function Nav() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  const links = [
    { href: '/a-propos', label: t.nav.about },
    { href: '/recherche', label: t.nav.research },
    { href: '/publications', label: t.nav.publications },
    { href: '/adhesion', label: t.nav.membership },
    { href: '/partenaires', label: t.nav.partners },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <header>
      <div className="wrap">
        <nav>
          <Link href="/" className="logo-mark">
            <span className="dot" />CERNA
          </Link>

          <div className="navlinks">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? 'active' : ''}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-right">
            <div className="lang-toggle">
              <span
                className={lang === 'fr' ? 'active' : ''}
                onClick={() => setLang('fr')}
                role="button"
                tabIndex={0}
                aria-label="Passer en français"
              >
                FR
              </span>
              /
              <span
                className={lang === 'en' ? 'active' : ''}
                onClick={() => setLang('en')}
                role="button"
                tabIndex={0}
                aria-label="Switch to English"
              >
                EN
              </span>
            </div>
            <Link href="/adhesion" className="btn">
              {t.nav.cta}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
