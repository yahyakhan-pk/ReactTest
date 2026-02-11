// src/App.jsx
import { useEffect } from 'react';
import gsap from 'gsap';
// import { ScrollTrigger } from "gsap/all";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Lenis from '@studio-freight/lenis';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import ConnectionShowcase from './components/sections/ConnectionShowcase';
import InstallSteps from './components/sections/InstallSetup';
import DonationCTA from './components/sections/DonationCTA';
import Testimonials from './components/sections/Testimoinals';
import Footer from './components/layout/Footer';



// Register Plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="font-jakarta">
      {/* <Navbar /> */}
      <Hero />
      <Features />
      <ConnectionShowcase/>
      <InstallSteps/>
      <DonationCTA/>
      <Testimonials/>
      <Footer/>
      {/* Baaki sections yahan add karein */}
    </main>
  );
}

export default App;