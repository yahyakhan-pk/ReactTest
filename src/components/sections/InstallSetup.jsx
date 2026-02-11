import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stepsData = [
  { number: "01", title: "Download", desc: "Open Play Store or App Store" },
  { number: "02", title: "Install App", desc: "The app will install automatically." },
  { number: "03", title: "Ready to Use", desc: "Sign up or log in to start exploring!" },
];

const InstallSteps = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-[#F9FAFB] overflow-hidden">
      <div className="max-w-[1200px] mx-auto text-center">
        
        {/* Header Section */}
        <h2 className="text-[40px] md:text-[60px] font-[900] text-[#1A1A1A] mb-4 tracking-tight leading-none">
          How to Install Our App
        </h2>
        <p className="text-[16px] md:text-[18px] text-[#444] mb-20 font-bold max-w-[800px] mx-auto opacity-80">
          Getting started is quick and easy! Follow these simple steps to install and start using MyBindle today.
        </p>

        {/* Numbers & Connecting Lines */}
        <div className="hidden sm:flex items-center justify-between mb-12 px-10 relative max-w-[1000px] mx-auto">
          {stepsData.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="flex flex-col items-center">
                <span className={`text-[45px] md:text-[52px] font-[900] leading-none ${idx === 0 ? "text-[#FF4D4D]" : "text-[#1A1A1A]"}`}>
                  {step.number}
                </span>
              </div>
              {idx < stepsData.length - 1 && (
                <div className="flex-grow h-[2px] bg-gray-200 mx-8 translate-y-3"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stepsData.map((step, idx) => (
            <div
              key={idx}
              ref={(el) => (cardsRef.current[idx] = el)}
className="px-4 py-12 rounded-[20px] 
bg-[#FAFAFA] 
border border-[#EEEEEE]
shadow-[0_0_30px_rgba(0,0,0,0.08)]

flex flex-col justify-center items-center 
min-h-[160px]"


            >
              <h3 className="font-[900] text-[#1A1A1A] text-[24px] mb-2 tracking-tight whitespace-nowrap">
                {step.title}
              </h3>
              <p className="text-[#555] text-[15px] font-bold leading-none w-full px-2">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default InstallSteps;
