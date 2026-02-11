import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapContext } from "../../hooks/useGsapContext";

gsap.registerPlugin(ScrollTrigger);

const ConnectionShowcase = () => {
  const sectionRef = useRef(null);

  useGsapContext(() => {
    gsap.from(".cs-left", {
      x: -80,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    gsap.from(".cs-right", {
      x: 80,
      opacity: 0,
      duration: 1,
      delay: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });

    gsap.from(".cs-card", {
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      },
    });
  }, sectionRef);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 bg-[#F9F9F9] overflow-visible"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

        {/* LEFT IMAGE */}
        <div className="relative flex justify-center">
  <img
    src="/mgroup.png"
    alt=""
    className="w-[460px] sm:w-[600px] rounded-[28px] shadow-[0_25px_60px_rgba(0,0,0,0.2)]"
    style={{ background: 'transparent' }}
  />
  {/* Optional: red circle behind */}
  <div className="absolute w-[480px] h-[480px] bg-[#FF4D4D] rounded-full -z-10 top-1/2 -translate-y-1/2" />
</div>


        {/* RIGHT CONTENT */}
        <div className="cs-right">
          <h2 className="text-[40px] sm:text-[48px] font-extrabold text-black leading-tight mb-6">
            Where Every Click <br /> Sparks a Connection!
          </h2>

          <p className="text-[18px] text-black/70 max-w-xl mb-10">
            A small act of kindness today can create a lifetime of impact for someone in need.
            Give from the heart and change a life!
          </p>

          <div className="space-y-5">

            {/* CARD 1 */}
            <div className="cs-card bg-[#FAFAFA] p-6 rounded-2xl border border-[#EEEEEE]
              shadow-[0_12px_25px_-10px_rgba(0,0,0,0.15)]">
              <h4 className="font-bold text-black mb-1">🎬 Short Videos & Reels</h4>
              <p className="text-black/70 text-[15px]">
                Share engaging, bite-sized content that keeps everyone entertained.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="cs-card bg-[#FAFAFA] p-6 rounded-2xl border border-[#EEEEEE]
              shadow-[0_12px_25px_-10px_rgba(0,0,0,0.15)]">
              <h4 className="font-bold text-black mb-1">🔔 Smart Notifications</h4>
              <p className="text-black/70 text-[15px]">
                Stay updated on what matters without the noise.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="cs-card bg-[#FAFAFA] p-6 rounded-2xl border border-[#EEEEEE]
              shadow-[0_12px_25px_-10px_rgba(0,0,0,0.15)]">
              <h4 className="font-bold text-black mb-1">👥 Interest-Based Communities</h4>
              <p className="text-black/70 text-[15px]">
                Join groups and discussions that match your passion.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ConnectionShowcase;
