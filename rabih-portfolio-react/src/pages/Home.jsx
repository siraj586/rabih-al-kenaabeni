import { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import FeaturedVideos from '../components/FeaturedVideos/FeaturedVideos';
import TTMM from '../components/TTMM/TTMM';
import Ultima from '../components/Ultima/Ultima';
import Contact from '../components/Contact/Contact';

export default function Home() {
  useEffect(() => {
    document.title = 'Rabih Al Kenaabeni — Trading Education';
  }, []);

  return (
    <>
      <Hero />
      <Services />
      <FeaturedVideos />
      <TTMM />
      <Ultima />
      <Contact />
    </>
  );
}