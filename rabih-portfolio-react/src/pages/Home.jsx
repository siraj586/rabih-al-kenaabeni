import { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import FeaturedVideos from '../components/FeaturedVideos/FeaturedVideos';
import Results from '../components/Results/Results';
import TTMM from '../components/TTMM/TTMM';
import Ultima from '../components/Ultima/Ultima';
import Contact from '../components/Contact/Contact';
import { SITE } from '../data/site';
import { useLanguage } from '../contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = t('meta.title');
  }, [t]);

  return (
    <>
      <Hero />
      <About />
      {SITE.videosEnabled && <FeaturedVideos />}
      <Results />
      <TTMM />
      <Ultima />
      <Contact />
    </>
  );
}