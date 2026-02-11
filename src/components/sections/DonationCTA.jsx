import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DonationCTA = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageGroupRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content Animation
      gsap.from(textRef.current.children, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      // Images Group Animation
      gsap.from(imageGroupRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative bg-[#FF5F53] w-full min-h-[600px] overflow-hidden flex items-center px-6 md:px-16 py-12 lg:py-0"
    >
      {/* Background Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-full w-full bg-[linear-gradient(90deg,transparent_95%,rgba(255,255,255,0.2)_95%)] bg-[length:35px_100%]"></div>
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 items-center relative z-10">
        
        {/* Left Content - Adjusted size and alignment */}
        <div ref={textRef} className="text-white space-y-4 lg:-mt-24 flex flex-col items-start">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]">
            Be the Reason <br /> Someone Smiles Today!
          </h1>
          <p className="text-sm md:text-base max-w-md opacity-90 leading-relaxed">
            Your generosity can change lives every donation brings hope, support, and a brighter future. Give today and make a difference!
          </p>
          <button className="bg-white text-[#FF5F53] text-sm font-bold px-10 py-3 rounded-xl shadow-md hover:bg-gray-100 transition-all duration-300 mt-2">
            Donate Now
          </button>
        </div>

        <div ref={imageGroupRef} className="relative flex items-end justify-start lg:justify-center h-[500px] lg:h-[600px]">
          
          <div className="absolute left-0 bottom-0 z-10 w-[200px] md:w-[260px] transform translate-y-6 shadow-2xl rounded-[2.5rem] overflow-hidden border border-gray-600 bg-white">
             <img 
               src="/iPhone 14 Pro (1).png" 
               alt="Payment Methods" 
               className="w-full h-auto object-cover"
             />
          </div>

         <div className="relative z-20 w-[240px] md:w-[300px] ml-32 md:ml-48 transform translate-y-[10%] shadow-xl rounded-[3rem] overflow-hidden bg-white ring-4 ring-black ring-inset outline-none">
   <div className="w-full h-full flex items-end">
      <img 
        src="/iPhone 14 Pro.png" 
        alt="Thank You" 
        className="w-full h-auto block align-bottom" 
      />
   </div>
</div>
        </div>

      </div>
    </section>
  );
};

export default DonationCTA;