import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsapContext } from '../../hooks/useGsapContext';

gsap.registerPlugin(ScrollTrigger);

const featuresData = [
  { title: "Seamless Connections", desc: "Stay in touch with friends, family, and like-minded people with just a tap.", icon: "🔥" },
  { title: "Share Your Story", desc: "Upload photos, videos, and updates to let the world know what's happening in your life.", icon: "📸" },
  { title: "Real-Time Chat", desc: "Whether it's a DM or a group conversation, connect instantly with smooth, lightning-fast messaging.", icon: "💬" },
  { title: "Privacy First", desc: "Your data, your control. We prioritize your privacy with world-class security.", icon: "🔒" },
  { title: "Discover & Explore", desc: "Find trending content, join communities, and follow pages that match your interests.", icon: "🌍" },
  { title: "Grow Your Business", desc: "Use our platform to market your brand, connect with customers, and build meaningful relationships.", icon: "💼" },
];

const Features = () => {
  const containerRef = useRef(null);

  useGsapContext(() => {
    // 🔒 FORCE VISIBILITY (critical fix)
    gsap.set(".feature-card", { opacity: 1, y: 0 });

    // 🎬 Animation
    gsap.from(".feature-card", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        once: true, // animation sirf ek dafa
      }
    });
  }, containerRef);

  return (
    <section ref={containerRef} className="py-24 bg-[#F9F9F9] px-6">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[42px] sm:text-[48px] md:text-[64px] font-[800] text-black tracking-tight mb-4">
            Features That Keep You Hooked!
          </h2>
          <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black font-medium">
            Meet, Chat, Share – Anytime, Anywhere!
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className="feature-card 
              bg-[#FAFAFA]
              p-8 
              rounded-2xl
              border border-[#EEEEEE]
              shadow-[0_12px_25px_-10px_rgba(0,0,0,0.15)]
              flex flex-col 
              transition-all duration-300 ease-out
              hover:-translate-y-1
              hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-2xl">{feature.icon}</span>
                <h3 className="text-[22px] font-bold text-black text-center">
                  {feature.title}
                </h3>
              </div>

              <p className="text-black/80 text-[16px] leading-[1.6] text-center px-2">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;
