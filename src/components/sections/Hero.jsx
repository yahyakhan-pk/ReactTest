import { useRef } from 'react';
import gsap from 'gsap';
import { useGsapContext } from '../../hooks/useGsapContext';


export const Hero = () => {
  const scope = useRef();
  const phoneImg = useRef();

  useGsapContext(() => {
    // 1. Entrance Animation
    gsap.from(".animate-text, .badge-animate", {
      y: 80,
      opacity: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power4.out"
    });

    // 2. Floating Effect for the whole phone group
    gsap.to(".phone-group", {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, scope);

  return (
    <section ref={scope} className="relative bg-[#FF4D4D] min-h-screen pt-8 px-6 overflow-visible flex flex-col items-center">
      
      {/* Top Logo */}
      <div className="z-20 flex items-center gap-3 mb-12">
        <img src="/logo.png" alt="Logo" className="w-8 h-8 md:w-9 md:h-9" />
        <span className="text-white font-bold text-2xl md:text-2xl tracking-tight">MyBindle</span>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center w-full grow">
        
        {/* Left Content */}
        <div className="text-white lg:w-1/2 text-center lg:text-left z-10">
          <h1 className="animate-text text-5xl md:text-[60px] font-[600] leading-[1.1] tracking-tight">
            Stay Connected <br /> Stay Social <br /> Stay You!
          </h1>
          <p className="animate-text mt-8 text-lg opacity-90 max-w-lg mx-auto lg:mx-0 font-medium leading-relaxed">
            A place where friendships grow, communities thrive, and moments turn into unforgettable experiences.
          </p>
          <div className="animate-text mt-10">
            <button className="bg-white text-[#FF4D4D] px-10 py-4 rounded-xl font-bold shadow-xl hover:scale-105 transition-transform active:scale-95">
              Get Started
            </button>
          </div>
        </div>

        {/* Right Phone Mockup + Floating Badges */}
        <div className="lg:w-1/2 mt-20 lg:mt-0 relative flex justify-center self-end">
          <div className="phone-group relative lg:-mb-24 transition-all">
            
            {/* 1. Top Left Badge */}
            <div className="badge-animate absolute top-[15%] -left-12 z-20 bg-white/95 backdrop-blur-sm py-3 px-5 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20 whitespace-nowrap">
              <span className="text-lg">🔥</span>
              <span className="text-[#1A1A1A] font-bold text-sm">Seamless Connections</span>
            </div>

            {/* Phone Image */}
            <img 
              ref={phoneImg} 
              src="/hero.png" 
              className="w-full max-w-[460px] drop-shadow-[0_50px_50px_rgba(0,0,0,0.3)]" 
              alt="MyBindle App"
            />

            {/* 2. Bottom Right Badge */}
            <div className="badge-animate absolute bottom-[20%] -right-8 z-20 bg-white/95 backdrop-blur-sm py-3 px-5 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20 whitespace-nowrap">
              <span className="text-lg">🌍</span>
              <span className="text-[#1A1A1A] font-bold text-sm">Discover & Explore</span>
            </div>

          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;