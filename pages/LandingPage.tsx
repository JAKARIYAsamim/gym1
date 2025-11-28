
import React, { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Facilities from '../components/Facilities';
import Equipment from '../components/Equipment';
import Gallery from '../components/Gallery';
import VideoShowcase from '../components/VideoShowcase';
import Classes from '../components/Classes';
import Trainers from '../components/Trainers';
import Membership from '../components/Membership';
import Socials from '../components/Socials';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import AnimatedBackground from '../components/AnimatedBackground';
import Shop from '../components/Shop';
import Reviews from '../components/Reviews';
import { db } from '../lib/db';

const LandingPage: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [sections, setSections] = useState(db.config.get().sections);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    // Listen for visibility updates from dashboard
    const handleDbUpdate = () => {
        setSections(db.config.get().sections);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('db-update', handleDbUpdate);
    
    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('db-update', handleDbUpdate);
    };
  }, []);

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-black font-sans relative">
      <AnimatedBackground />
      <div className="relative z-10">
        <Navigation scrolled={scrolled} />
        <main>
          {sections.hero && <Hero />}
          {sections.about && <About />}
          {sections.facilities && <Facilities />}
          {sections.equipment && <Equipment />}
          {sections.shop && <Shop />}
          {sections.video && <VideoShowcase />}
          {sections.gallery && <Gallery />}
          {sections.classes && <Classes />}
          {sections.trainers && <Trainers />}
          {sections.reviews && <Reviews />}
          {sections.membership && <Membership />}
          {sections.socials && <Socials />}
          {sections.contact && <Contact />}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default LandingPage;
