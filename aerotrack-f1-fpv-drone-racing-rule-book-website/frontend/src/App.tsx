import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EventOverview from './components/EventOverview';
import CompetitionCategories from './components/CompetitionCategories';
import ScoringSpecs from './components/ScoringSpecs';
import Instructions from './components/Instructions';
import Rules from './components/Rules';
import Prizes from './components/Prizes';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          entry.target.classList.add('fade-in');
          entry.target.classList.add('slide-in-from-bottom-8');
          entry.target.classList.add('duration-700');
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => {
      section.classList.add('opacity-0');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <EventOverview />
        <CompetitionCategories />
        <ScoringSpecs />
        <Instructions />
        <Rules />
        <Prizes />
        <Contact />
      </main>
      <Footer />
      {showBackToTop && <BackToTop />}
    </div>
  );
}

export default App;
