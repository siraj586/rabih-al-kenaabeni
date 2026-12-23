import { SITE, SECTION_LINKS } from '../../data/site';
import { linkProps } from '../../lib/links';
import { useSectionNav } from '../../hooks/useSectionNav';
import { useLanguage } from '../../contexts/LanguageContext';
import wordmark from '../../assets/ttmm-wordmark.svg';

export default function Footer() {
  const { t } = useLanguage();
  const goToSection = useSectionNav();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <img className="footer-logo" src={wordmark} alt="TTMM, Trade To Make Money" width="681" height="80" />
          <nav className="footer-nav" aria-label={t('footer.navAria')}>
            {SECTION_LINKS.map((link) => (
              <a key={link.hash} href={`/${link.hash}`} onClick={(e) => goToSection(e, link.hash)}>
                {t(link.key)}
              </a>
            ))}
          </nav>
        </div>

        <p className="footer-risk">{t('common.riskWarning')}</p>

        <div className="footer-bottom">
          <span>{t('footer.rights', { year: new Date().getFullYear(), name: SITE.name })}</span>
          <span>
            {t('footer.devCredit')}{' '}
            <a className="footer-link" {...linkProps(SITE.footer.devInstagram)}>{t('footer.devName')}</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
