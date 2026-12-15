import { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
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
      <About />
      <Services />
      <TTMM />
      <Ultima />
      <Contact />
    </>
  );
}