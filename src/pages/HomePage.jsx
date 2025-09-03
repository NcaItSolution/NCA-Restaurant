import React from 'react';
import HeroSection from '../components/HeroSection.jsx';
import FeaturedDishes from '../components/FeaturedDishes.jsx';
import AboutSection from '../components/AboutSection.jsx';
import TestimonialsSection from '../components/TestimonialsSection.jsx';
import Footer from '../components/Footer.jsx';

function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedDishes />
      <AboutSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default HomePage;