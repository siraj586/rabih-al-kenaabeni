import { SITE } from '../../data/site';
import { linkProps } from '../../lib/links';
import { useLanguage } from '../../contexts/LanguageContext';
import wordmark from '../../assets/ttmm-wordmark.svg';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <img className="footer-logo" src={wordmark} alt="TTMM, Trade To Make Money" width="681" height="80" />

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
