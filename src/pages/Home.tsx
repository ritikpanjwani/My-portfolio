import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { Skills } from '../components/Skills';
import { Credentials } from '../components/Credentials';
import { Journey } from '../components/Journey';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export const Home: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = 'Ritik Panjwani | Full-Stack & AI Systems Developer';

    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <About />
        <ProjectShowcase />
        <Skills />
        <Credentials />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};
