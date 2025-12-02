import React from 'react';
import Hero from './Hero';
import Stats from './Stats';
import Services from './Services';
import Pricing from './Pricing';
import Calculator from './Calculator';
import Process from './Process';
import Portfolio from './Portfolio';
import Testimonials from './Testimonials';
import FAQ from './FAQ';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <Calculator />
      <Process />
      <FAQ />
    </>
  );
};

export default Home;