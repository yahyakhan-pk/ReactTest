import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageGroupRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Text Animation
      gsap.from(textRef.current.children, {
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      });

      // Phone Animation
      gsap.from(imageGroupRef.current.children, {
        y: 150,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-transparent px-4 md:px-10 overflow-visible pt-20">
      <section 
        ref={sectionRef} 
        className="relative bg-[#FF5F53] w-full min-h-[600px] lg:h-[650px] flex items-center px-6 md:px-12 lg:px-20 pt-12 lg:pt-0 rounded-t-[2.5rem] md:rounded-t-[3.5rem] shadow-2xl"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden rounded-t-[3.5rem]">
          <div className="h-full w-full bg-[linear-gradient(90deg,transparent_95%,rgba(255,255,255,0.2)_95%)] bg-[length:40px_100%]"></div>
        </div>

        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10 h-full">
          
          {/* LEFT CONTENT */}
          <div ref={textRef} className="text-white space-y-6 md:space-y-8 z-30 py-8 lg:py-0 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                Join the Fun – Download <br className="hidden lg:block" /> MyBundle Now!
              </h2>
              <p className="text-sm md:text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 opacity-90 font-medium leading-relaxed">
                Your Social Network, Your Way. Download MyBundle Now and Be a Part of a Community That's Always Evolving!
              </p>
            </div>

            {/* Buttons Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 md:gap-5 pt-2">
              <a href="#" className="bg-white px-5 py-2.5 md:px-6 md:py-3 rounded-full flex items-center shadow-lg hover:scale-105 transition-all duration-300">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple" className="h-6 md:h-7 w-auto mr-3" />
                <div className="flex flex-col">
                  <span className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase leading-none">Download on the</span>
                  <span className="text-lg md:text-xl text-black font-bold leading-tight">App Store</span>
                </div>
              </a>

              <a href="#" className="bg-white px-5 py-2.5 md:px-6 md:py-3 rounded-full flex items-center shadow-lg hover:scale-105 transition-all duration-300">
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Play_Arrow_logo.svg" alt="Play Store" className="h-6 md:h-7 w-auto mr-3" />
                <div className="flex flex-col">
                  <span className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase leading-none">Get it on</span>
                  <span className="text-lg md:text-xl text-black font-bold leading-tight">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT CONTENT: Phones */}
          <div ref={imageGroupRef} className="relative flex items-end justify-center lg:justify-end h-[350px] md:h-[450px] lg:h-full self-end">
            
            {/* Small Phone (Left) */}
            <div 
              className="absolute left-[5%] md:left-[15%] lg:left-[5%] bottom-0 z-10 w-[160px] md:w-[240px] lg:w-[280px] bg-white shadow-2xl border-black"
              style={{ borderTopLeftRadius: '3rem', borderTopRightRadius: '3rem' }}
            >
              <img src="/Stroke Body (1).png" alt="App Screen 1" className="w-full h-auto block" />
            </div>

            {/* Large Phone (Right) - Overflowing on Large screens */}
            <div 
              className="relative z-20 w-[180px] md:w-[280px] lg:w-[320px] ml-auto lg:mr-[-120px] bg-white shadow-3xl  border-black"
              style={{ borderTopLeftRadius: '3rem', borderTopRightRadius: '2.5rem', bottom: '-2px' }}
            >
              <img src="/Stroke Body.png" alt="App Screen 2" className="w-full h-auto block" />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;