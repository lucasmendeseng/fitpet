import React from 'react';
import { Helmet } from 'react-helmet';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Reviews from '@/components/Reviews';

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>FitPet - Centro de Reabilitação e Longevidade Animal</title>
        <meta name="description" content="FitPet oferece serviços especializados em reabilitação e longevidade animal com fisioterapia, acupuntura, nutrição e academia pet. Cuide da saúde do seu melhor amigo." />
      </Helmet>
      <Hero />
      <About />
      <Services />
      <Reviews />
    </>
  );
};

export default HomePage;