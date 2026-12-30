import { SITE } from '../../data/site';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-bottom">
          <span>{t('footer.rights', { year: new Date().getFullYear(), name: SITE.name })}</span>
        </div>
        <p className="footer-risk">{t('common.riskWarning')}</p>
      </div>
    </footer>
  );
}
